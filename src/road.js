// Pure-JS seeded downhill mountain-pass generator: a real mountain road, not a ladder.
//
// Layout: a straight lead-in, a sweeping approach bend, then a long opening traverse. After that the
// planner draws a varied, seeded sequence of straights (short chutes, medium runs, occasional long
// pulls) and turns: fast sweepers, medium bends, clipped kinks, linked S-bends and - only now and
// then, once enough road has passed - a proper hairpin that swings back across the fall line.
// Heading is bounded (|h| <= maxHeading) so the road always keeps a downhill component (+Z) and
// never doubles back up the mountain; it also means z is strictly increasing along s, so the road
// can never touch or cross itself. Every segment descends in y (grade 8..14 %).
//
// s = distance along the road (m), heading h = radians (forward = [sin h, cos h] in xz).
// Curvature k = dh/ds (positive = left-hand bend).
//
// Terrain: world.js samples a world-space heightfield: a natural mountain face (falls with +Z,
// rises toward +X, with broad spurs and gullies) into which the road is benched by a nearest-road
// lateral profile (flat roadbed, then a graded cut bank on the uphill side / embankment on the
// downhill side that meets the natural slope). See naturalHeight() / terrainAt().
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DEG = Math.PI / 180;
const clamp = (v, a, b) => (v < a ? a : (v > b ? b : v));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export const ROAD_DEFAULTS = {
  ds: 0.5,
  leadIn: 46,             // straight lead-in before the first bend (start line sits on it)
  startGrade: 0.10,
  minGrade: 0.08,
  maxGrade: 0.14,
  firstLeg: 132,          // long opening traverse: feeds speed into the first hairpin
  maxHeading: 1.38,       // rad (~79 deg): keeps every segment pointing downhill and z monotone
  sweepRMin: 34, sweepRMax: 82, sweepAMin: 0.28, sweepAMax: 0.92,
  bendRMin: 15, bendRMax: 36, bendAMin: 0.10, bendAMax: 0.50,
  sRMin: 18, sRMax: 42, sAMin: 0.22, sAMax: 0.58,
  hairpinRMin: 9.6, hairpinRMax: 14.2,
  legDeltaMin: 24 * DEG, legDeltaMax: 32 * DEG,
  approachRMin: 28, approachRMax: 34,
  // graded cut / fill envelope for the road bench (rise per metre of lateral offset past the shoulder)
  cutSlope: 0.68, fillSlope: 0.76,
  // natural mountainside reference plane the road is benched into
  slope: 0.15,            // falls with +Z (fall line)
  tilt: 0.018,            // rises gently toward +X (valley falls away to the left)
};

const KIND = { lead: 0, approach: 1, leg: 2, hairpin: 3, sweeper: 4, bend: 5, s: 6 };
const CELL = 30;          // terrain nearest-road hash cell (m); 3x3 cells guarantee a 30 m radius
const GRID_STRIDE = 2;    // store every 2nd sample (1 m spacing) in the hash
export const ROADBED_HALF = 5.2;   // flat roadbed half width (road + gravel shoulder)
export const ROADBED_DROP = 0.08;  // roadbed sits this far below the road centreline surface
const _near = {};
const _sf = {};
// scratch for the terrain envelope query (see _boundsAt / terrainAt)
const _bd = { lo: 0, hi: 0 };
const _nearLeg = {};
const ENV_R = ROADBED_HALF + 24.4;                 // a road sample constrains the ground up to this distance
const ENV_R2 = ENV_R * ENV_R;

export class RoadPath {
  constructor(seed = 19860708, opts = {}) {
    this.seed = seed >>> 0;
    this.opt = Object.assign({}, ROAD_DEFAULTS, opts);
    this.ds = this.opt.ds;
    this.rng = mulberry32(this.seed);
    // noise offsets so every pass seed gets its own mountain face
    this._nx = this.rng() * 200 - 100; this._nz = this.rng() * 200 - 100;

    // sample arrays, index = s / ds
    this.x = [0]; this.z = [0]; this.y = [0];
    this.h = [0]; this.k = [0]; this.g = [this.opt.startGrade]; this.kind = [KIND.lead];
    // smoothed "which side is the valley" (+1 = driver's right, -1 = driver's left)
    this.vscore = [0]; this.vside = [1]; this._vs = 1;
    this._h = 0; this._x = 0; this._z = 0; this._y = 0;
    this._s = 0; this._k = 0; this._count = 0;

    // generator state
    this._plan = [];
    this._planH = 0;
    this._deltaCur = 28 * DEG;
    this._planned = false;
    this._sinceHairpin = 0;    // planned metres since the last hairpin
    this._afterHairpin = false;
    this._needStraight = false; // opening leg already ends in a straight
    this._firstTurn = true;
    this._planLog = [];        // { kind, s0, s1, h0, h1, R } for tooling / tests
    this._target = this.opt.startGrade;
    this._segFrom = this.opt.startGrade;
    this._easeT = 0; this._easeLen = 1;
    this._segLeft = 0;
    this._curKind = 0;

    // spatial hash of road samples for terrain queries
    this._grid = new Map();
    this._parts = new Map(); // run id -> { first, last, lo, hi } heading range of that stretch of road
    this._gridAdd(0);

    this._planInitial();
    this._beginNext();
    this.ensure(260);
  }

  get length() { return this._s; }

  // ------------------------------------------------------------------ planning
  _pushPiece(kind, k, len, h0, h1) {
    const o = this.opt;
    let dxds, dzds;
    if (Math.abs(k) < 1e-9) { dxds = Math.sin(h0); dzds = Math.cos(h0); }
    else {
      dxds = (Math.cos(h0) - Math.cos(h1)) / (k * len);
      dzds = (Math.sin(h1) - Math.sin(h0)) / (k * len);
    }
    // descent that follows the natural mountainside along this piece, plus a small seeded bias
    const rate = clamp(o.slope * dzds - o.tilt * dxds, 0.03, 0.22);
    let bias;
    if (kind === 'lead') bias = -0.022;
    else if (kind === 'approach') bias = -0.012;
    else if (kind === 'hairpin') bias = (this.rng() - 0.55) * 0.03;
    else if (kind === 'sweeper') bias = (this.rng() - 0.5) * 0.022 + 0.006;
    else if (kind === 'bend' || kind === 's') bias = (this.rng() - 0.5) * 0.028 + 0.007;
    else bias = (this.rng() - 0.5) * 0.034 + 0.004;
    const grade = clamp(rate + bias, o.minGrade, o.maxGrade);
    const s0 = this._plannedS || 0;
    this._plan.push({ kind: KIND[kind], k, len, grade });
    this._plannedS = s0 + len;
    this._planLog.push({ kind, s0, s1: s0 + len, h0, h1, R: Math.abs(k) > 1e-9 ? 1 / Math.abs(k) : 0 });
    this._planH = h1;
  }

  _planInitial() {
    const o = this.opt, rng = this.rng;
    this._pushPiece('lead', 0, o.leadIn, 0, 0);
    this._deltaCur = o.legDeltaMin + rng() * (o.legDeltaMax - o.legDeltaMin);
    const hL = Math.PI / 2 - this._deltaCur;
    const R0 = o.approachRMin + rng() * (o.approachRMax - o.approachRMin);
    // sweeping right-hand approach that rolls into the first traverse
    this._pushPiece('approach', -1 / R0, hL * R0, 0, -hL);
    this._pushPiece('leg', 0, o.firstLeg, -hL, -hL);
    this._planned = true;
    this._sinceHairpin = 0;
    this._needStraight = false;
  }

  // Draw the next straight + turn. Randomised but structured: the heading swings back and forth
  // across the fall line, straights come in short / medium / long pulls, and hairpins only appear
  // when the heading leaves room to swing across the fall line and enough road has passed since the
  // last one (the weighting climbs with distance so the rhythm never stalls).
  _planNext() {
    const o = this.opt, rng = this.rng, HMAX = o.maxHeading;
    const curH = this._planH;
    const absH = Math.abs(curH);
    const roomLeft = HMAX - curH;        // radians still available turning left (+k)
    const roomRight = HMAX + curH;       // radians still available turning right (-k)
    const towardZero = curH > 1e-6 ? -1 : (curH < -1e-6 ? 1 : (rng() < 0.5 ? 1 : -1));

    // ---- straight run leading into the turn
    if (this._needStraight) {
      let L;
      if (this._afterHairpin) {
        L = 26 + rng() * 42;             // short chute out of the hairpin before the road opens up
        this._afterHairpin = false;
      } else {
        const r = rng();
        L = r < 0.20 ? 5 + rng() * 14 : (r < 0.62 ? 24 + rng() * 36 : 64 + rng() * 48);
      }
      this._pushPiece('leg', 0, L, curH, curH);
      this._sinceHairpin += L;
    }
    this._needStraight = true;

    // ---- hairpin feasibility: needs a heading far enough across the slope and somewhere to land
    const maxLanding = Math.min(HMAX, Math.PI - 0.85 - absH);   // largest |h1| after swinging across
    const canHairpin = absH >= 0.62 && maxLanding >= 0.85 && (towardZero > 0 ? roomLeft : roomRight) >= 0.62 + 0.85;
    const hairpinBias = 0.26 * clamp(0.26 + this._sinceHairpin / 62, 0.26, 1.75);
    const forceHairpin = this._firstTurn ? canHairpin : (canHairpin && this._sinceHairpin > 165);
    this._firstTurn = false;

    const planHairpin = () => {
      const d = towardZero;
      const h1m = 0.85 + rng() * Math.min(0.30, maxLanding - 0.85);
      const sweep = absH + h1m;
      const R = o.hairpinRMin + rng() * (o.hairpinRMax - o.hairpinRMin);
      const h1 = curH + d * sweep;
      this._pushPiece('hairpin', d / R, sweep * R, curH, h1);
      this._sinceHairpin = 0;
      this._afterHairpin = true;
    };

    // ---- choose the kind of turn when no hairpin is forced
    if (forceHairpin) { planHairpin(); return; }

    let wHair = canHairpin ? hairpinBias : 0;
    let wSweep = 0.25, wBend = 0.23, wS = 0.25;
    // less room on either side -> prefer bends that stay inside the corridor
    if (Math.max(roomLeft, roomRight) < 0.62) { wSweep *= 0.5; wBend *= 1.25; wS *= 0.8; }
    const total = wHair + wSweep + wBend + wS;
    let r = rng() * total;
    if (r < wHair) { planHairpin(); return; }
    r -= wHair;

    // preferred turn direction: swing back across the fall line most of the time, sometimes carry on
    const prefer = rng() < 0.74 ? towardZero : -towardZero;
    const pickDir = (need) => {
      if (prefer > 0 && roomLeft >= need) return 1;
      if (prefer < 0 && roomRight >= need) return -1;
      if (-prefer > 0 && roomLeft >= need) return 1;
      if (-prefer < 0 && roomRight >= need) return -1;
      return 0;
    };

    if (r < wSweep) {
      const d = pickDir(0.20);
      if (!d) { this._planNextFallback(curH); return; }
      const room = d > 0 ? roomLeft : roomRight;
      const ang = Math.min(room - 0.04, o.sweepAMin + rng() * (o.sweepAMax - o.sweepAMin));
      if (ang < 0.16) { this._planNextFallback(curH); return; }
      // long radius for a big angle, tighter for a short one: keeps sweepers flowing
      const R = clamp(ang * 78 + rng() * 14, o.sweepRMin, o.sweepRMax);
      this._pushPiece('sweeper', d / R, ang * R, curH, curH + d * ang);
      this._sinceHairpin += ang * R;
      return;
    }
    r -= wSweep;

    if (r < wBend) {
      const d = pickDir(0.07);
      if (!d) { this._planNextFallback(curH); return; }
      const room = d > 0 ? roomLeft : roomRight;
      // clipped kink (short, fairly tight) or a medium bend
      const kink = rng() < 0.34;
      let R, ang;
      if (kink) { R = 24 + rng() * 20; ang = 0.07 + rng() * 0.10; }
      else { R = o.bendRMin + rng() * (o.bendRMax - o.bendRMin); ang = o.bendAMin + Math.pow(rng(), 1.3) * (o.bendAMax - o.bendAMin); }
      ang = Math.min(room - 0.03, ang);
      if (ang < 0.05) { this._planNextFallback(curH); return; }
      this._pushPiece('bend', d / R, ang * R, curH, curH + d * ang);
      this._sinceHairpin += ang * R;
      return;
    }

    // ---- linked S-bend: two opposing arcs with no straight between them
    let d = pickDir(0.20);
    if (!d) { this._planNextFallback(curH); return; }
    const room1 = d > 0 ? roomLeft : roomRight;
    const a1 = Math.min(room1 - 0.05, o.sAMin + rng() * (o.sAMax - o.sAMin));
    if (a1 < 0.14) { this._planNextFallback(curH); return; }
    const R1 = o.sRMin + rng() * (o.sRMax - o.sRMin);
    const hMid = curH + d * a1;
    this._pushPiece('s', d / R1, a1 * R1, curH, hMid);
    // the opposite arc: always possible because it turns back toward / past the centre line
    const room2 = d > 0 ? HMAX + hMid : HMAX - hMid;
    const a2 = Math.min(room2 - 0.04, 0.24 + rng() * 0.36);
    const R2 = o.sRMin + rng() * (o.sRMax - o.sRMin);
    this._pushPiece('s', -d / R2, a2 * R2, hMid, hMid - d * a2);
    this._sinceHairpin += (a1 * R1 + a2 * R2);
    // a short breath after an S, sometimes a real straight
    if (rng() < 0.45) this._pushPiece('leg', 0, 8 + rng() * 20, hMid - d * a2, hMid - d * a2);
  }

  // Heading is pinned against the corridor wall on the side we wanted to turn into: relax with a
  // short straight and a gentle bend back toward the fall line so the next draw has room again.
  _planNextFallback(curH) {
    const rng = this.rng;
    const L = 18 + rng() * 26;
    this._pushPiece('leg', 0, L, curH, curH);
    this._sinceHairpin += L;
    const roomLeft = this.opt.maxHeading - curH, roomRight = this.opt.maxHeading + curH;
    const d = roomLeft > roomRight ? 1 : -1;
    const room = Math.max(roomLeft, roomRight);
    const ang = Math.min(room - 0.04, 0.30 + rng() * 0.34);
    const R = 22 + rng() * 16;
    if (ang > 0.06) {
      this._pushPiece('bend', d / R, ang * R, curH, curH + d * ang);
      this._sinceHairpin += ang * R;
    }
  }

  _beginNext() {
    if (!this._plan.length) this._planNext();
    const p = this._plan.shift();
    this._k = p.k;
    this._segLeft = p.len;
    this._curKind = p.kind;
    this._segFrom = this._target;
    this._target = p.grade;
    this._easeT = 0;
    this._easeLen = Math.min(14, p.len * 0.5);
    if (p.kind === KIND.lead) this.g[0] = this._segFrom;
  }

  // ------------------------------------------------------------------ stepping
  ensure(sMax) {
    while (this._s < sMax) {
      if (this._segLeft <= 1e-9) this._beginNext();
      this._advance();
    }
  }

  _advance() {
    const ds = this.ds;
    let remaining = ds;
    while (remaining > 1e-9) {
      if (this._segLeft <= 1e-9) this._beginNext();
      const step = Math.min(remaining, this._segLeft);
      const k = this._k;
      const hm = this._h + k * step * 0.5;
      this._x += Math.sin(hm) * step;
      this._z += Math.cos(hm) * step;
      let grade = this._target;
      if (this._easeT < this._easeLen) {
        const t = Math.min(1, (this._easeT + step) / this._easeLen);
        grade = this._segFrom + (this._target - this._segFrom) * (t * t * (3 - 2 * t));
        this._easeT += step;
        if (t >= 1) grade = this._target;
      }
      this._y -= grade * step;
      this._h += k * step;
      this._s += step;
      this._segLeft -= step;
      remaining -= step;
    }
    this._count++;
    this.x.push(this._x); this.z.push(this._z); this.y.push(this._y);
    this.h.push(this._h); this.k.push(this._k); this.g.push(this._target);
    this.kind.push(this._curKind);
    // valley side: compare the natural mountainside 9 m to the driver's right vs left, low-pass
    // filtered along s with hysteresis so the guardrail never zigzags across the road.
    const i = this._count;
    const rx = -Math.cos(this._h), rz = Math.sin(this._h);
    const raw = this.naturalHeight(this._x + rx * 9, this._z + rz * 9) - this.naturalHeight(this._x - rx * 9, this._z - rz * 9);
    const sc = this.vscore[i - 1] + 0.07 * (raw - this.vscore[i - 1]);
    if (sc > 1.1) this._vs = -1; else if (sc < -1.1) this._vs = 1;
    this.vscore.push(sc); this.vside.push(this._vs);
    if (i % GRID_STRIDE === 0) this._gridAdd(i);
  }

  // +1 when the driver's right is the valley (ground falls away), -1 when the left is.
  valleySide(s) {
    this.ensure(s + 1);
    let i = Math.round(s / this.ds);
    if (i < 0) i = 0; else if (i >= this.vside.length) i = this.vside.length - 1;
    return this.vside[i];
  }

  _gridAdd(i) {
    const key = this._cellKey(Math.floor(this.x[i] / CELL), Math.floor(this.z[i] / CELL));
    let arr = this._grid.get(key);
    if (!arr) { arr = []; this._grid.set(key, arr); }
    arr.push(i);
  }

  _cellKey(cx, cz) { return (cx + 4096) * 16384 + (cz + 4096); }

  // ------------------------------------------------------------------ frames
  // Interpolated frame at distance s. out is reused object.
  frameAt(s, out = {}) {
    const ds = this.ds;
    if (s < 0) {
      // extrapolate the lead-in straight backwards (heading h0)
      const h0 = 0, g0 = this.g[0];
      const tx = Math.sin(h0), tz = Math.cos(h0);
      out.x = this.x[0] + tx * s; out.z = this.z[0] + tz * s; out.y = this.y[0] - g0 * s;
      out.h = h0; out.k = 0; out.grade = g0;
    } else {
      this.ensure(s + ds * 2);
      let f = s / ds;
      let i = Math.floor(f);
      if (i >= this.x.length - 1) i = this.x.length - 2;
      const t = (s - i * ds) / ds;
      out.x = this.x[i] + (this.x[i + 1] - this.x[i]) * t;
      out.z = this.z[i] + (this.z[i + 1] - this.z[i]) * t;
      out.y = this.y[i] + (this.y[i + 1] - this.y[i]) * t;
      out.h = this.h[i] + (this.h[i + 1] - this.h[i]) * t;
      out.k = this.k[i] + (this.k[i + 1] - this.k[i]) * t;
      out.grade = this.g[i] + (this.g[i + 1] - this.g[i]) * t;
    }
    const ch = Math.cos(out.h), sh = Math.sin(out.h);
    // unit tangent including slope
    const inv = 1 / Math.hypot(1, out.grade);
    out.tx = sh * inv; out.ty = -out.grade * inv; out.tz = ch * inv;
    // driver's right in xz (facing +Z -> right is -X)
    out.rx = -ch; out.rz = sh;
    out.yaw = out.h;
    return out;
  }

  // Project a world point (x,z) onto the road near hintS. Returns {s, d, frame}.
  locate(x, z, hintS = 0, out = {}) {
    let s = hintS;
    const f = out.frame || (out.frame = {});
    for (let it = 0; it < 4; it++) {
      this.frameAt(s, f);
      const dx = x - f.x, dz = z - f.z;
      const along = dx * Math.sin(f.h) + dz * Math.cos(f.h);
      if (Math.abs(along) < 0.02) break;
      s += Math.max(-14, Math.min(14, along));
      if (s < 0) { s = 0; break; }
    }
    this.frameAt(s, f);
    out.s = s;
    out.d = (x - f.x) * f.rx + (z - f.z) * f.rz;
    out.x = f.x; out.z = f.z; out.y = f.y; out.h = f.h;
    return out;
  }

  // ------------------------------------------------------------------ terrain heightfield
  _vn2(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = x - xi, fy = y - yi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const h = (a, b) => {
      let n = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(this.seed | 1, 1442695041);
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    };
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }

  // Natural mountain face (world y) before the road is benched into it.
  naturalHeight(x, z) {
    const o = this.opt;
    const nx = x + this._nx, nz = z + this._nz;
    let h = -o.slope * z + o.tilt * x;
    // broad spurs & gullies (wavelength ~ 90 m), then medium rolls and fine lumps
    h += (this._vn2(nx * 0.011 + 11.3, nz * 0.011 + 4.7) - 0.5) * 13;
    h += (this._vn2(nx * 0.031 + 3.3, nz * 0.031 + 8.1) - 0.5) * 4.2;
    h += (this._vn2(nx * 0.09 + 1.7, nz * 0.09 + 2.2) - 0.5) * 0.85;
    return h;
  }

  // Nearest road sample within a 16 m radius (spatial hash, 3x3 cells). Returns null if none.
  nearest(x, z, out = _near) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    let best = -1, bd2 = 1e9;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const arr = this._grid.get(this._cellKey(cx + dx, cz + dz));
        if (!arr) continue;
        for (let n = 0; n < arr.length; n++) {
          const i = arr[n];
          const ddx = this.x[i] - x, ddz = this.z[i] - z;
          const d2 = ddx * ddx + ddz * ddz;
          if (d2 < bd2) { bd2 = d2; best = i; }
        }
      }
    }
    if (best < 0) return null;
    const s = best * this.ds;
    const h = this.h[best], ch = Math.cos(h), sh = Math.sin(h);
    const d = (x - this.x[best]) * (-ch) + (z - this.z[best]) * sh;
    // continue the road surface along the local tangent so the benched roadbed is smooth between samples
    const along = (x - this.x[best]) * sh + (z - this.z[best]) * ch;
    out.s = s; out.x = this.x[best]; out.z = this.z[best]; out.y = this.y[best] - this.g[best] * along;
    out.h = h; out.k = this.k[best]; out.d = d; out.dist = Math.abs(d);
    return out;
  }

  // Road surface info for one stored sample, relative to the world point (x, z). The road height
  // is continued along the sample's local tangent so the bench is smooth between samples.
  _locateAt(i, x, z, out) {
    const h = this.h[i], sh = Math.sin(h), ch = Math.cos(h);
    const dx = x - this.x[i], dz = z - this.z[i];
    const along = dx * sh + dz * ch;
    out.s = i * this.ds; out.x = this.x[i]; out.z = this.z[i];
    out.y = this.y[i] - this.g[i] * along;
    out.h = h; out.k = this.k[i];
    out.d = dx * (-ch) + dz * sh; out.dist = Math.sqrt(dx * dx + dz * dz);
    return out;
  }

  // Cut / fill limits one road sample imposes on the ground at (x, z): the ground may not rise
  // above the sample's cut-bank ceiling nor fall below its embankment floor, and the constraint
  // eases back to the natural face between t = 12.4 and 24.4 m past the shoulder (so a sample has
  // no effect beyond 29.6 m - inside the 30 m radius the 3x3 hash cells guarantee). Under the
  // asphalt and gravel shoulder (e <= ROADBED_HALF) the ceiling and floor meet at the bench.
  _boundsAt(i, x, z, hn, out) {
    const h = this.h[i], sh = Math.sin(h), ch = Math.cos(h);
    const dx = x - this.x[i], dz = z - this.z[i];
    const e = Math.sqrt(dx * dx + dz * dz);
    const bench = (this.y[i] - this.g[i] * (dx * sh + dz * ch)) - ROADBED_DROP;
    if (e <= ROADBED_HALF) { out.lo = bench; out.hi = bench; return; }
    const t = e - ROADBED_HALF;
    const o = this.opt;
    // A sample only cuts where the natural ground is above its roadbed, and only fills where the
    // natural ground is below it (the other limit is simply the natural ground, i.e. no limit).
    // Cut ceiling and fill floor. Rounded toe: exponential for the first few metres, then the
    // straight cut/fill slope. A sample never raises its ceiling above the natural face nor
    // lowers its floor below it (so an inactive side just equals hn and fails to bind anything
    // on the other side - the terrainAt clause only uses hi when hi < hn and lo when lo > hn).
    // The constraint then eases into the natural face over t = 12.4 .. 24.4 m (e = 17.6 .. 29.6 m):
    // a sample has no effect past 29.6 m, inside the 30 m radius the 3x3 hash cells always cover.
    const rise = o.cutSlope * (t - 1.15 + (t < 6 ? 1.15 * Math.exp(-t / 1.15) : 0));
    const fall = o.fillSlope * (t - 1.25 + (t < 6 ? 1.25 * Math.exp(-t / 1.25) : 0));
    const top = bench + rise, bot = bench - fall;
    const hiS = top < hn ? top : hn, loS = bot > hn ? bot : hn;
    const w = smoothstep(12.4, 24.4, t);
    out.hi = hiS + (hn - hiS) * w;
    out.lo = loS + (hn - loS) * w;
  }

  // World terrain height at (x, z): a natural mountain face benched into the roadbed wherever
  // the road runs. Every road sample within reach constrains the ground (see _boundsAt): the
  // ground is clamped between the highest embankment floor and the lowest cut-bank ceiling. When
  // two switchback legs both bench the same hillside this intersection is a continuous function
  // of position - the ground pinned under the upper leg's bank slopes smoothly down to the lower
  // leg's bench, with no seam where the nearest-sample label flips. If the two limits cross (the
  // strip between a road and the one above it is too narrow for both toes to fit), the cut
  // ceiling wins so the roadbed itself is never pushed up.
  // `out.legs` = samples that constrained the ground, `out.seam` = 1 when another sample changed
  // the height the nearest sample alone would have given, `out.dy` = natural height minus the
  // nearest road surface height.
  terrainAt(x, z, out = {}) {
    const hn = this.naturalHeight(x, z);
    out.hn = hn;
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    let best = -1, bd2 = 1e18, lo = -1e9, hi = 1e9, legs = 0;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const arr = this._grid.get(this._cellKey(cx + dx, cz + dz));
        if (!arr) continue;
        for (let n = 0; n < arr.length; n++) {
          const i = arr[n];
          const ddx = this.x[i] - x, ddz = this.z[i] - z;
          const d2 = ddx * ddx + ddz * ddz;
          if (d2 < bd2) { bd2 = d2; best = i; }
          if (d2 > ENV_R2) continue;
          this._boundsAt(i, x, z, hn, _bd);
          if (_bd.lo > lo) lo = _bd.lo;
          if (_bd.hi < hi) hi = _bd.hi;
          legs++;
        }
      }
    }
    if (legs === 0) {
      out.y = hn; out.near = false; out.s = -1; out.d = 1e6; out.dist = 1e6;
      out.roadY = hn; out.dy = 0; out.k = 0; out.h = 0; out.legs = 0; out.seam = 0;
      return out;
    }
    const near = this._locateAt(best, x, z, _nearLeg);
    out.near = true; out.s = near.s; out.d = near.d; out.dist = near.dist;
    out.roadY = near.y; out.dy = hn - near.y; out.k = near.k; out.h = near.h;
    // hi <= hn <= lo by construction (an inactive side equals hn): cut wins when both bind
    const y = hi < hn ? hi : (lo > hn ? lo : hn);
    this._boundsAt(best, x, z, hn, _bd);
    out.seam = Math.abs(y - (_bd.hi < hn ? _bd.hi : (_bd.lo > hn ? _bd.lo : hn))) > 0.05 ? 1 : 0;
    out.legs = legs;
    out.y = y;
    return out;
  }
}
