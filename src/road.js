// Pure-JS seeded downhill mountain-pass generator: a real switchback road.
//
// Layout: a straight lead-in, a sweeping approach bend, then a long opening traverse followed by
// alternating hairpins and traverse legs. Each traverse leg runs across the fall line at
// +/-(90deg - delta) from +Z (delta = 24..32deg), so it always has a downhill component; each hairpin
// swings through the fall line (apex pointing downhill) and lands on the opposite traverse heading.
// The road therefore always advances downhill (+Z) and always descends in y: grade is strictly
// positive on every segment (8..14 %).
//
// s = distance along the road (m), heading h = radians (forward = [sin h, cos h] in xz).
// Curvature k = dh/ds (positive = left-hand bend).
//
// Terrain: the old per-frame "right = cut bank / left = valley" profile cannot survive hairpins
// (the uphill side flips with every leg), so world.js now samples a world-space heightfield instead:
// a natural mountain face (falls with +Z, rises toward +X, with broad spurs and gullies) into which
// the road is benched via nearest-road lateral profile blending (cut bank on the uphill side, fill /
// drop on the downhill side). See naturalHeight() / terrainAt().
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
  legMin: 56, legMax: 102,
  legDeltaMin: 24 * DEG, legDeltaMax: 32 * DEG,
  hairpinRMin: 10.0, hairpinRMax: 13.5,
  approachRMin: 28, approachRMax: 34,
  // natural mountainside reference plane the road is benched into
  slope: 0.15,            // falls with +Z (fall line)
  tilt: 0.018,            // rises gently toward +X (valley falls away to the left)
};

const KIND = { lead: 0, approach: 1, leg: 2, hairpin: 3 };
const CELL = 24;          // terrain nearest-road hash cell (m); 3x3 cells guarantee a 24 m radius
const GRID_STRIDE = 2;    // store every 2nd sample (1 m spacing) in the hash
export const ROADBED_HALF = 5.2;   // flat roadbed half width (road + gravel shoulder)
export const ROADBED_DROP = 0.08;  // roadbed sits this far below the road centreline surface
const _near = {};
const _sf = {};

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
    this._target = this.opt.startGrade;
    this._segFrom = this.opt.startGrade;
    this._easeT = 0; this._easeLen = 1;
    this._segLeft = 0;
    this._curKind = 0;

    // spatial hash of road samples for terrain queries
    this._grid = new Map();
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
    else bias = (this.rng() - 0.5) * 0.034 + 0.004;
    const grade = clamp(rate + bias, o.minGrade, o.maxGrade);
    this._plan.push({ kind: KIND[kind], k, len, grade });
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
  }

  _planNext() {
    const o = this.opt, rng = this.rng;
    const curH = this._planH;
    const turnDir = -Math.sign(curH) || 1;            // left hairpin after a left-down leg, right after right-down
    const deltaNext = o.legDeltaMin + rng() * (o.legDeltaMax - o.legDeltaMin);
    const sweep = Math.PI - this._deltaCur - deltaNext;
    const R = o.hairpinRMin + rng() * (o.hairpinRMax - o.hairpinRMin);
    const h1 = curH + turnDir * sweep;
    this._pushPiece('hairpin', turnDir / R, sweep * R, curH, h1);
    const L = o.legMin + rng() * (o.legMax - o.legMin);
    this._pushPiece('leg', 0, L, h1, h1);
    this._deltaCur = deltaNext;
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

  // World terrain height at (x, z): road shoulder profile near the pass, natural mountain face
  // elsewhere. out = { y, near, s, d, roadY, k, h }.
  terrainAt(x, z, out = {}) {
    const hn = this.naturalHeight(x, z);
    const n = this.nearest(x, z, _near);
    out.hn = hn;
    if (!n) {
      out.y = hn; out.near = false; out.s = -1; out.d = 1e6; out.dist = 1e6;
      out.roadY = hn; out.dy = 0; out.k = 0; out.h = 0;
      return out;
    }
    const e = n.dist;
    const dy = hn - n.y;
    out.near = true; out.s = n.s; out.d = n.d; out.dist = e; out.roadY = n.y; out.dy = dy; out.k = n.k; out.h = n.h;
    // flat roadbed under the asphalt and gravel shoulder
    if (e <= ROADBED_HALF) { out.y = n.y - ROADBED_DROP; return out; }
    const t = e - ROADBED_HALF;
    let edge;
    if (dy >= 0) edge = n.y - ROADBED_DROP + Math.min(dy + ROADBED_DROP, 3.4 * (1 - Math.exp(-t / 2.0)));
    else edge = n.y - ROADBED_DROP - Math.min(-dy - ROADBED_DROP, 4.4 * (1 - Math.exp(-t / 2.3)));
    // ease the cut / fill bank into the natural slope; fully natural beyond e ~ 13.8 m
    const w = smoothstep(1.2, 8.6, t);
    out.y = edge + (hn - edge) * w;
    return out;
  }
}
