// Pure-JS seeded downhill mountain-pass generator.
// s = distance along the road (m), heading h = radians (forward = [sin h, cos h] in xz).
// Curvature k = dh/ds (positive = left-hand bend). Grade is always positive: the road always descends as s grows.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const ROAD_DEFAULTS = {
  ds: 0.5,
  leadIn: 46,          // straight lead-in before the first bend (start line sits on it)
  headingLimit: 0.98,  // keep the pass heading generally downhill (+Z) so switchbacks never intersect
  // A proper mountain descent: 7.5-15.5 % grade (avg ~11 %), so the road visibly falls away under
  // the car and every straight feeds speed into the next bend.
  minGrade: 0.075,
  maxGrade: 0.155,
};

export class RoadPath {
  constructor(seed = 19860708, opts = {}) {
    this.seed = seed >>> 0;
    this.opt = Object.assign({}, ROAD_DEFAULTS, opts);
    this.ds = this.opt.ds;
    this.rng = mulberry32(this.seed);
    // sample arrays, index = s / ds
    this.x = [0]; this.z = [0]; this.y = [0];
    this.h = [0]; this.k = [0]; this.g = [0];
    this._h = 0; this._x = 0; this._z = 0; this._y = 0;
    this._s = 0; this._k = 0; this._grade = 0.095;
    this._segLeft = 0;
    this._prevGrade = 0.095;
    this._segGrade = 0.095;
    this._segGradeT = 0;
    this._count = 0;
    this._firstTurnDone = false;
    // Lead-in straight so the start line is calmer; then seeded random descent.
    this._startSegment(0, this.opt.leadIn, 0.095);
    this.ensure(260);
  }

  get length() { return this._s; }

  ensure(sMax) {
    while (this._s < sMax) {
      if (this._segLeft <= 0) this._chooseSegment();
      this._advance();
    }
  }

  _startSegment(k, len, grade) {
    this._k = k; this._segLeft = len; this._segGrade = grade; this._prevGrade = grade; this._segGradeT = 0;
    this._segDur = len;
  }

  _chooseSegment() {
    const rng = this.rng, lim = this.opt.headingLimit;
    const h = this._h, ah = Math.abs(h);
    const t = this._s; // distance travelled so far
    let k = 0, len = 0;
    const r = rng();
    if (ah > 0.58) {
      // Leaning hard: must bend back toward the fall line. Close to the bound this
      // becomes a proper hairpin (R 11-16 m) that swings across to the other side.
      const dir = -Math.sign(h);
      if (ah > 0.88 || r < 0.42) {
        const R = 11.2 + rng() * 4.8;
        k = dir / R;
        const endH = -dir * (0.16 + rng() * 0.36);
        len = Math.abs(endH - h) / Math.abs(k);
      } else {
        const R = 24 + rng() * 22;
        k = dir / R;
        const endH = -dir * (0.05 + rng() * 0.45);
        len = Math.abs(endH - h) * R;
        if (rng() < 0.35) { k = 0; len = 22 + rng() * 30; }
      }
    } else if (r < 0.21 && t > 96) {
      // Tight drift bend / switchback approach.
      const R = 12.5 + rng() * 6.5;
      let dir = rng() < 0.5 ? 1 : -1;
      if (ah > 0.34 && Math.sign(h) === dir) dir = -dir;
      k = dir / R;
      let sweep = (68 + rng() * 52) * Math.PI / 180;
      if (h * dir + sweep > lim) sweep = Math.max(0.3, lim - h * dir);
      len = sweep * R;
    } else if (r < 0.56) {
      // Flowing bend.
      let dir = rng() < 0.5 ? 1 : -1;
      if (ah > 0.3 && Math.sign(h) === dir) dir = -dir;
      const R = 26 + rng() * 34;
      k = dir / R;
      let sweep = (24 + rng() * 44) * Math.PI / 180;
      if (h * dir + sweep > lim) sweep = Math.max(0.12, lim - h * dir);
      len = sweep * R;
    } else if (r < 0.82) {
      // Straight in the trees.
      k = 0;
      len = 28 + rng() * 44;
    } else if (r < 0.93) {
      // Long lazy sweeper.
      let dir = rng() < 0.5 ? 1 : -1;
      if (ah > 0.42 && Math.sign(h) === dir) dir = -dir;
      const R = 70 + rng() * 60;
      k = dir / R;
      let sweep = (20 + rng() * 26) * Math.PI / 180;
      if (h * dir + sweep > lim) sweep = Math.max(0.1, lim - h * dir);
      len = sweep * R;
    } else {
      // Short chicane kink followed by straight.
      const dir = rng() < 0.5 ? 1 : -1;
      const R = 20 + rng() * 12;
      k = (ah > 0.4 && Math.sign(h) === dir) ? -dir / R : dir / R;
      len = 14 + rng() * 14;
    }
    if (k !== 0) {
      // Hard guarantee: generated sweeps never push the heading past the bound.
      const kmax = lim - k > 0 ? 1e9 : 1e9;
      const endH = h + k * len;
      if (Math.abs(endH) > lim) {
        const lenLim = (Math.sign(k) * lim - h) / k;
        if (lenLim < 2.5 || !(lenLim > 0)) { k = 0; len = 24 + rng() * 26; }
        else len = Math.min(len, lenLim);
      }
    }
    if (len > 240) len = 240;
    if (!(len > 2.5)) { k = 0; len = 24; }
    // Grade: 7.5-15.5 %, eased into over ~16 m so the pitch change stays comfortable.
    const grade = this.opt.minGrade + rng() * (this.opt.maxGrade - this.opt.minGrade);
    this._prevGrade = this._grade;
    this._segGrade = grade;
    this._segDur = Math.min(len, 16);
    this._segGradeT = 0;
    this._k = k;
    this._segLeft = len;
  }

  _advance() {
    const ds = this.ds;
    let remaining = ds;
    const y0 = this._y;
    while (remaining > 1e-9) {
      if (this._segLeft <= 1e-9) this._chooseSegment();
      const step = Math.min(remaining, this._segLeft);
      const k = this._k;
      const hm = this._h + k * step * 0.5;
      this._x += Math.sin(hm) * step;
      this._z += Math.cos(hm) * step;
      let grade = this._segGrade;
      if (this._segGradeT < this._segDur) {
        const t = Math.min(1, (this._segGradeT + step) / this._segDur);
        grade = this._prevGrade + (this._segGrade - this._prevGrade) * (t * t * (3 - 2 * t));
        this._segGradeT += step;
        if (t >= 1) grade = this._segGrade;
      }
      this._grade = grade;
      this._y -= grade * step;
      this._h += k * step;
      this._s += step;
      this._segLeft -= step;
      remaining -= step;
    }
    this._count++;
    this.x.push(this._x); this.z.push(this._z); this.y.push(this._y);
    this.h.push(this._h); this.k.push(this._k); this.g.push(this._grade);
  }

  // Interpolated frame at distance s. out is reused object.
  frameAt(s, out = {}) {
    const ds = this.ds;
    if (s < 0) {
      // extrapolate the lead-in straight backwards (heading h0)
      const h0 = this.h[0], g0 = this.g[0];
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
}
