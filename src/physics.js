const G = 9.81;
const clamp = (v, a, b) => (v < a ? a : (v > b ? b : v));
const lerp = (a, b, t) => a + (b - a) * t;

const TQ_AE86 = [[900, 84], [1500, 98], [2500, 114], [3800, 132], [4800, 149], [5600, 154], [6400, 142], [7200, 120], [7800, 92], [8200, 58]];
const TQ_R34 = [[900, 210], [1800, 300], [2600, 372], [3200, 404], [4400, 410], [5600, 398], [6500, 360], [7200, 300], [7800, 215], [8000, 140]];

export const PROFILES = {
  ae86: {
    id: 'ae86', name: 'AE86', mass: 940, A: 1.17, B: 1.23, hcg: 0.50, Izz: 1480, wheelR: 0.29,
    gears: [3.587, 2.022, 1.384, 1.0, 0.861], final: 4.30, eff: 0.88, torque: TQ_AE86,
    idle: 950, redline: 8200, launchRpm: 4700, upRpmLow: 5900, upRpm: 7450, downRpm: 3050,
    shiftUp: 0.155, shiftDown: 0.085,
    maxSteer: 0.62, steerGain: 1.22, ayRef: 10.2, steerRate: 5.4, steerReturn: 7.6, counterRate: 8.8,
    muF: 1.14, muR: 1.05, BF: 7.9, CF: 1.46, EF: 0.40, BR: 7.2, CR: 1.40, ER: 0.52,
    relaxF: 0.52, relaxR: 0.44, longGrip: 0.90,
    awdBase: 0.0, awdMax: 0.0, awdRate: 0,
    brakeBias: 0.64, brakeForce: 12400, handForce: 0.98, handGrip: 0.93,
    CdA: 0.68, Crr: 0.014, engBrake: 620, rearSteer: 0.0, yawDamp: 0.35,
    relief: 1.0,
  },
  r34: {
    id: 'r34', name: 'R34', mass: 1570, A: 1.40, B: 1.265, hcg: 0.49, Izz: 2520, wheelR: 0.325,
    gears: [3.827, 2.360, 1.685, 1.312, 1.000, 0.793], final: 3.545, eff: 0.86, torque: TQ_R34,
    idle: 900, redline: 8000, launchRpm: 4300, upRpmLow: 5600, upRpm: 7500, downRpm: 2900,
    shiftUp: 0.125, shiftDown: 0.075,
    maxSteer: 0.56, steerGain: 1.20, ayRef: 11.2, steerRate: 5.1, steerReturn: 7.8, counterRate: 8.8,
    muF: 1.24, muR: 1.20, BF: 8.4, CF: 1.44, EF: 0.36, BR: 8.2, CR: 1.42, ER: 0.40,
    relaxF: 0.48, relaxR: 0.40, longGrip: 0.94,
    awdBase: 0.16, awdMax: 0.50, awdRate: 9.0,
    brakeBias: 0.62, brakeForce: 19500, handForce: 0.92, handGrip: 0.86,
    CdA: 0.72, Crr: 0.013, engBrake: 900, rearSteer: 0.028, yawDamp: 0.45,
    relief: 0.86,
  },
};

function torqueAt(curve, rpm) {
  if (rpm <= curve[0][0]) return curve[0][1];
  for (let i = 1; i < curve.length; i++) {
    if (rpm <= curve[i][0]) {
      const t = (rpm - curve[i - 1][0]) / (curve[i][0] - curve[i - 1][0]);
      return lerp(curve[i - 1][1], curve[i][1], t);
    }
  }
  return curve[curve.length - 1][1] * 0.6;
}

function magic(a, B, C, E) {
  const x = B * a;
  return Math.sin(C * Math.atan(x - E * (x - Math.atan(x))));
}

function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export const COLLISION = { wallLeft: -4.03, wallRight: 4.30 };
export const SUBSTEPS = 4;

export class CarPhysics {
  constructor(profileId = 'ae86') {
    this.profile = PROFILES[profileId] || PROFILES.ae86;
    this.events = [];
    this.telemetry = {};
    this.assist = 1.0;
    this._loc = { frame: {} };
    this._loc2 = { frame: {} };
    this.resetOnRoad({ x: 0, y: 0, z: 0, h: 0, grade: 0 }, 0);
  }

  setProfile(id) {
    const p = PROFILES[id];
    if (!p || p === this.profile) return;
    this.profile = p;
    this.gear = Math.min(this.gear, p.gears.length);
    this.shiftTimer = 0;
    this.alphaFLag = 0; this.alphaRLag = 0; this.axFilt = 0; this.ayFilt = 0;
    this.crashCooldown = 0;
  }

  resetOnRoad(frame, d = 0) {
    const rx = -Math.cos(frame.h), rz = Math.sin(frame.h);
    this.x = frame.x + rx * d; this.z = frame.z + rz * d;
    this.yaw = frame.h; this.vx = 0; this.vz = 0; this.omega = 0;
    this.steer = 0; this.steerIn = 0; this.steerTarget = 0; this.steerLimit = this.profile.maxSteer;
    this.gear = 1; this.rpm = this.profile.idle; this.shiftTimer = 0; this.reverse = false; this.reverseHold = 0;
    this.s = 0; this.d = d; this.roadY = frame.y; this.roadHeading = frame.h; this.grade = frame.grade || 0;
    this.vLong = 0; this.vLat = 0; this.speed = 0;
    this.beta = 0; this.alphaF = 0; this.alphaR = 0;
    this.alphaFLag = 0; this.alphaRLag = 0; this.axFilt = 0; this.ayFilt = 0;
    this.wheelSpin = 0; this.ax = 0; this.ay = 0; this.driveF = 0; this.Dr = 0; this.Df = 0;
    this.fx = frame; this.crashCooldown = 0; this.lastCollision = 0; this.scrape = 0;
    this.contactX = this.x; this.contactZ = this.z; this.contactSide = -1;
    this.shifting = 0; this.revCut = 0; this.awd = this.profile.awdBase;
    this.susp = { heave: 0, heaveV: 0, heaveT: 0, pitch: 0, pitchV: 0, roll: 0, rollV: 0 };
    this.heave = 0; this.pitch = 0; this.roll = 0; this.bump = 0;
    this._dbg = { omegaCmd: null, bT: 0, into: 0, Fy: 0, FyF: 0, FyR: 0, Dr: 0, Df: 0, sliding: 0 };
  }

  step(dt, input, road, hintS = this.s) {
    this.events.length = 0;
    const h = Math.min(Math.max(dt, 1e-4), 0.05) / SUBSTEPS;
    for (let k = 0; k < SUBSTEPS; k++) this._sub(h, input, road, hintS);
  }

  _relief(s, d) {
    return 0.0052 * Math.sin(1.13 * s + 0.29 * d + 1.6 * Math.sin(0.28 * s))
      + 0.0034 * Math.cos(1.97 * s + 0.93 * d + 0.86 * Math.sin(0.72 * d))
      + 0.0042 * Math.sin(0.64 * s - 0.81 * d) * Math.sin(0.19 * s + 1.13 * d)
      + 0.0016 * Math.sin(4.31 * s + 1.7 * d);
  }

  _sub(dt, input, road, hintS) {
    const P = this.profile;
    const MASS = P.mass, L = P.A + P.B, WR = P.wheelR;
    const yaw = this.yaw;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    const rxv = -Math.cos(yaw), rzv = Math.sin(yaw);
    const vLong = this.vx * fx + this.vz * fz;
    const vLat = this.vx * rxv + this.vz * rzv;
    const speed = Math.hypot(this.vx, this.vz);
    const dirS = clamp(vLong / 2.2, -1, 1);
    const betaPrev = Math.abs(vLong) > 1.2 ? Math.atan2(vLat, Math.abs(vLong)) : 0;
    const slidingPrev = clamp((Math.abs(betaPrev) - 0.05) / 0.22, 0, 1);
    const fast = smooth(1.0, 4.2, speed);

    const inSteer = clamp(input.steer || 0, -1, 1);
    const absSpeed = Math.abs(vLong);
    const lockGrip = (P.steerGain * P.ayRef * L) / (absSpeed * absSpeed + 1.2);
    let lock = 1 / Math.sqrt(1 / (P.maxSteer * P.maxSteer) + 1 / (lockGrip * lockGrip));

    const slipN = clamp((Math.abs(betaPrev) - 0.05) / 0.2, 0, 1);
    const opp = Math.max(0, Math.sign(inSteer) * Math.sign(betaPrev)) * slipN * clamp(speed / 6, 0, 1);
    lock = Math.min(P.maxSteer, lock * (1 + 1.9 * opp) + 0.02 * opp);
    let sRate = inSteer === 0 ? P.steerReturn
      : (inSteer * this.steerIn < 0 ? P.counterRate : (Math.abs(inSteer) > Math.abs(this.steerIn) ? P.steerRate : P.steerRate * 1.3));
    sRate *= lerp(1.0, 0.78, clamp(speed / 38, 0, 1));
    const dsIn = inSteer - this.steerIn;
    const maxDs = sRate * dt;
    this.steerIn += clamp(dsIn, -maxDs, maxDs);
    this.steerLimit = lock;
    const delta = lock * this.steerIn;
    this.steer = delta; this.steerTarget = inSteer * lock;

    const thr = clamp(input.throttle || 0, 0, 1);
    const brk = clamp(input.brake || 0, 0, 1);
    const hand = clamp(input.hand || 0, 0, 1);
    const wheelRps = Math.abs(vLong) / (2 * Math.PI * WR);
    const gearCount = P.gears.length;
    if (this.shiftTimer > 0) this.shiftTimer = Math.max(0, this.shiftTimer - dt);

    if (this.reverse) {
      if (thr > 0.05 && vLong > -1.4) { this.reverse = false; this.reverseHold = 0; }
    } else if (brk > 0.1 && thr < 0.05 && vLong <= 0.45 && speed < 1.2) {
      this.reverseHold += dt;
      if (this.reverseHold > 0.22) { this.reverse = true; this.gear = 1; this.shiftTimer = 0; }
    } else this.reverseHold = 0;

    if (!this.reverse && this.shiftTimer <= 0) {
      const ratio = P.gears[this.gear - 1] * P.final;
      const rpmRaw = wheelRps * 60 * ratio;
      if (rpmRaw > 7600 && this.gear < gearCount && thr > 0.2 && slidingPrev < 0.75) {
        this.gear++; this.shiftTimer = P.shiftUp;
      } else {
        const upAt = lerp(P.upRpmLow, P.upRpm, Math.pow(thr, 0.8));
        if (rpmRaw > upAt && this.gear < gearCount && slidingPrev < 0.6) {
          this.gear++; this.shiftTimer = P.shiftUp;
        } else if (this.gear > 1 && (rpmRaw < P.downRpm || (thr > 0.82 && rpmRaw < 3350))) {
          const lower = wheelRps * 60 * P.gears[this.gear - 2] * P.final;
          if (lower < P.redline - 900) { this.gear--; this.shiftTimer = P.shiftDown; }
        }
      }
    }

    const ratio = P.gears[this.gear - 1] * P.final;
    let rpmRaw = wheelRps * 60 * ratio;
    let rpmTarget;
    const shifting = this.shiftTimer > 0;
    const launch = !this.reverse && this.gear === 1 && thr > 0.05 && rpmRaw < P.launchRpm * (0.55 + 0.45 * thr);
    const cut = shifting && this.shiftTimer > P.shiftUp * 0.45;
    if (this.reverse) {
      rpmTarget = P.idle + 260 + Math.min(2200, Math.abs(vLong) * 240) + thr * 600;
    } else if (launch) {
      rpmTarget = P.idle + (P.launchRpm - P.idle) * (0.55 + 0.45 * thr);

      rpmTarget = Math.max(rpmTarget, rpmRaw + 500 * thr);
    } else {
      rpmTarget = rpmRaw;
      if (shifting) rpmTarget = Math.min(rpmRaw, P.redline);
    }
    rpmTarget = clamp(rpmTarget, P.idle, P.redline + 60);
    this.rpm += (rpmTarget - this.rpm) * Math.min(1, dt * (shifting ? 20 : 16));

    if (!this.reverse && rpmRaw >= P.redline) {
      this._limT = (this._limT || 0) + dt;
      this.rpm = P.redline - 130 + 80 * Math.sin(this._limT * 62);
    }
    this.shifting = shifting ? 1 : 0;
    let engineF = 0;
    if (!this.reverse && !cut) {
      const tq = torqueAt(P.torque, Math.min(P.redline, this.rpm));
      let cutF = 1;
      if (rpmRaw >= P.redline) cutF = 0.12;
      else if (rpmRaw > P.redline - 180) cutF = lerp(1, 0.35, (rpmRaw - (P.redline - 180)) / 180);
      if (shifting) cutF *= 0.06;
      engineF = thr * tq * ratio * P.eff / WR * cutF;
      if (launch) engineF = Math.min(engineF, tq * ratio * P.eff / WR * cutF);
    }

    let driveF = 0, brakeDemand = 0;
    if (this.reverse) {
      if (brk > 0.04) driveF = -brk * 0.55 * (P.mass * 4.2);
      if (thr > 0.04 && vLong < -0.05) brakeDemand += thr * P.brakeForce;
    } else {
      if (thr > 0.02) driveF = engineF;
      if (brk > 0.02 && vLong > -0.2) brakeDemand += brk * P.brakeForce;

      if (thr < 0.05 && vLong > 0.8) {
        const eb = P.engBrake * (0.35 + 0.65 * clamp(this.rpm / P.redline, 0, 1)) * P.gears[this.gear - 1];
        driveF -= eb;
      }
    }
    const handOn = hand > 0.05 && Math.abs(vLong) > 1.2;
    const handAmt = handOn ? clamp((hand - 0.05) / 0.95, 0, 1) : 0;

    const axEst = clamp(driveF / MASS, -12, 12);
    const dFzT = clamp(MASS * this.axFilt * P.hcg / L, -0.30 * MASS * G, 0.30 * MASS * G);
    const FzF = Math.max(500, MASS * G * (P.B / L) - dFzT);
    const FzR = Math.max(500, MASS * G * (P.A / L) + dFzT);

    const loadRef = MASS * G * 0.5;
    const senF = clamp(1.04 - 0.15 * (FzF / loadRef - 1), 0.82, 1.14);
    const senR = clamp(1.04 - 0.15 * (FzR / loadRef - 1), 0.82, 1.14);
    const Df = P.muF * senF * FzF;
    let Dr = P.muR * senR * FzR;

    const vRef = Math.max(Math.abs(vLong), 2.6);
    const vLatF = vLat - this.omega * P.A;
    const vLatR = vLat + this.omega * P.B;
    const alphaFraw = Math.atan2(vLatF, vRef) - delta * dirS;
    const alphaRraw = Math.atan2(vLatR, vRef);
    const kF = 1 - Math.exp(-dt * (Math.abs(vLong) / P.relaxF + 3.0));
    const kR = 1 - Math.exp(-dt * (Math.abs(vLong) / P.relaxR + 3.0));
    this.alphaFLag += (alphaFraw - this.alphaFLag) * kF;
    this.alphaRLag += (alphaRraw - this.alphaRLag) * kR;
    const alphaF = lerp(alphaFraw, this.alphaFLag, 0.78);
    const alphaR = lerp(alphaRraw, this.alphaRLag, 0.78);

    const rearDriveEst = Math.max(0, driveF) * (1 - this.awd);
    const rearExcess = clamp((rearDriveEst - Dr * 0.86) / Math.max(Dr * 0.3, 1), 0, 1);
    const awdNeed = Math.max(slidingPrev * 0.75, Math.max(0, -alphaRraw) * 1.1, rearExcess);
    const awdTarget = this.reverse ? 0 : clamp(P.awdBase + P.awdMax * clamp(awdNeed, 0, 1), 0, P.awdMax);
    this.awd += (awdTarget - this.awd) * (1 - Math.exp(-dt * P.awdRate));
    const frontDriveDemand = Math.max(0, driveF) * this.awd;
    const rearDriveDemand = driveF - frontDriveDemand;
    const dirV = vLong >= 0 ? 1 : -1;

    const stopCap = (Math.abs(vLong) * MASS) / Math.max(dt, 1e-4);
    const bFront = Math.min(brakeDemand * P.brakeBias, stopCap * P.brakeBias * 0.96);
    const bRear = Math.min(brakeDemand * (1 - P.brakeBias), stopCap * (1 - P.brakeBias) * 0.96);

    let FxR;
    const rearCap = Dr;
    if (handAmt > 0) {
      const lockF = handAmt * P.handForce * rearCap;
      FxR = -dirV * Math.min(lockF + bRear, stopCap * 0.92);
      if (rearDriveDemand > 0 && handAmt < 0.5) FxR += Math.min(rearDriveDemand, rearCap * 0.35);
    } else {
      FxR = clamp(rearDriveDemand - dirV * bRear, -rearCap, rearCap);
    }

    const frontCap = Df;
    const FxF = clamp(frontDriveDemand - dirV * bFront, -frontCap, frontCap);

    const useR = clamp(Math.abs(FxR) / Math.max(rearCap, 1), 0, 1);
    const useF = clamp(Math.abs(FxF) / Math.max(frontCap, 1), 0, 1);
    let latR = Math.sqrt(Math.max(0.015, 1 - P.longGrip * useR * useR));
    latR *= 1 - P.handGrip * handAmt;
    const brakeDrift = clamp((brk - 0.06) / 0.74, 0, 1) * smooth(0.25, 0.9, Math.abs(inSteer)) * clamp((Math.abs(vLong) - 5.5) / 5.0, 0, 1);
    latR *= 1 - 0.26 * brakeDrift;
    const latF = Math.sqrt(Math.max(0.02, 1 - 0.86 * useF * useF));

    const rearSteer = P.rearSteer ? -clamp(this.omega * Math.abs(vLong) * 0.0022, -1, 1) * P.rearSteer * dirS : 0;
    const FyF = -magic(alphaF, P.BF, P.CF, P.EF) * Df * latF;
    const FyR = -magic(alphaR + rearSteer, P.BR, P.CR, P.ER) * Dr * latR;

    const cD = Math.cos(delta), sD = Math.sin(delta);
    let Fx = FxR + FxF * cD - FyF * sD;
    let Fy = FyR + FxF * sD + FyF * cD;

    Fx -= 0.5 * 1.2 * P.CdA * Math.abs(vLong) * vLong;
    Fx -= dirV * (Math.abs(vLong) > 0.05 ? P.Crr * MASS * G : 0);

    Fy -= vLat * (3.0 + Math.abs(vLat) * 2.2);

    const loc = road.locate(this.x, this.z, hintS, this._loc);
    const f = loc.frame;
    hintS = loc.s;
    this.s = loc.s; this.d = loc.d; this.roadY = f.y; this.roadHeading = f.h; this.grade = f.grade;
    const grade = f.grade || 0;
    const inv2 = 1 / (1 + grade * grade);
    const dh = this.yaw - f.h;

    const gF = G * grade * inv2 * Math.cos(dh);
    const gR = G * grade * inv2 * Math.sin(dh) * -1;
    let axF = Fx / MASS + gF;
    let ayR = Fy / MASS + gR;
    let axW = axF * fx + ayR * rxv;
    let azW = axF * fz + ayR * rzv;

    if (speed < 1.4) {
      const latW = this.vx * rxv + this.vz * rzv;
      const damp = Math.exp(-dt * 10 * (1.4 - speed));
      axW -= rxv * latW * (1 - damp) / dt;
      azW -= rzv * latW * (1 - damp) / dt;
    }

    const Mz = -P.A * FyF * cD + P.B * FyR;
    let omegaDot = Mz / P.Izz;
    omegaDot -= this.omega * (P.yawDamp + slidingPrev * 0.95 + (1 - fast) * 1.8);
    const omegaKin = -vLong * Math.tan(delta) / L;
    let omega = lerp(omegaKin, this.omega + omegaDot * dt, fast);
    let dbgOmegaCmd = null, dbgBT = 0, dbgInto = 0;

    const canAssist = this.assist > 0 && !this.reverse && Math.abs(vLong) > 4.0 && speed > 5.0 && (Math.abs(betaPrev) > 0.075 || brakeDrift > 0.2);
    if (canAssist) {
      const dir = Math.abs(betaPrev) > 0.02 ? Math.sign(betaPrev) : -Math.sign(inSteer);
      const into = -inSteer * dir;
      const power = clamp((thr - 0.12) / 0.55, 0, 1);
      const throttled = power > 0.02;
      let tgt;
      if (throttled) {
        if (into >= 0) tgt = (0.16 + 0.26 * into) * (0.5 + 0.5 * power);
        else tgt = Math.max(0.015, 0.16 * (1 - Math.abs(into)) * (0.4 + 0.6 * power));
        if (brakeDrift > 0.02 && into > 0) tgt += 0.12 * brakeDrift * into;
      } else if (brakeDrift > 0.02 && into > 0) {
        tgt = 0.07 + 0.28 * brakeDrift * (0.45 + 0.55 * into);
      } else if (into >= 0) tgt = 0.07 + 0.05 * into;
      else tgt = 0.03;
      if (handAmt > 0.05) tgt += 0.12 * handAmt * (into >= 0 ? 1 : -0.6);
      tgt = Math.max(0, tgt);
      const bT = dir * tgt;
      const err = betaPrev - bT;
      const omegaCmd = clamp(-(Fy / MASS) / Math.max(vLong, 4) - err * (5.0 + 1.8 * brakeDrift), -2.4, 2.4);
      const gain = this.assist * (throttled ? 1.0 : 0.72) * (into < 0 ? 1.55 : 1.0) * (1 + 0.3 * brakeDrift);
      const seed = brakeDrift > 0 ? clamp((brakeDrift - 0.2) / 0.25, 0, 1) * clamp((Math.abs(betaPrev) - 0.004) / 0.03, 0, 1) * clamp(into, 0, 1) : 0;
      const engage = Math.max(clamp((Math.abs(betaPrev) - 0.075) / 0.07, 0, 1), seed);
      const resp = (1 - Math.exp(-dt * (4.4 + 3.2 * slidingPrev) * gain)) * engage;
      omega += (omegaCmd - omega) * resp;
      dbgOmegaCmd = omegaCmd; dbgBT = bT; dbgInto = into;
    }
    this.omega = clamp(omega, -4.6, 4.6);
    this.yaw += this.omega * dt;

    this.vx += axW * dt; this.vz += azW * dt;

    if (!this.reverse && thr < 0.04 && brk < 0.04 && Math.abs(vLong) < 0.95 && speed < 1.3) {
      const k = Math.exp(-dt * 18);
      this.vx *= k; this.vz *= k;
      if (Math.hypot(this.vx, this.vz) < 0.32) { this.vx = 0; this.vz = 0; }
    }
    this.x += this.vx * dt; this.z += this.vz * dt;

    const loc2 = road.locate(this.x, this.z, loc.s, this._loc2);
    this.s = loc2.s; this.d = loc2.d; this.roadY = loc2.frame.y;
    const fr = loc2.frame;
    const wallL = road.wallLeft !== undefined ? road.wallLeft : COLLISION.wallLeft;
    const wallR = road.wallRight !== undefined ? road.wallRight : COLLISION.wallRight;
    if (this.crashCooldown > 0) this.crashCooldown -= dt;
    this.scrape = Math.max(0, this.scrape - dt * 3.2);
    {
      const tHx = Math.sin(fr.h), tHz = Math.cos(fr.h);
      const rHx = -tHz, rHz = tHx;
      let vt = this.vx * tHx + this.vz * tHz;
      let vd = this.vx * rHx + this.vz * rHz;
      let hitClosing = 0, hitSide = 0, hitX = 0, hitZ = 0, touched = false;
      const HL = 2.06, HW = 0.86;
      for (let pass = 0; pass < 2; pass++) {
        const dhC = this.yaw - fr.h, ch = Math.cos(dhC), sh = Math.sin(dhC);
        let any = false;
        for (let ci = 0; ci < 4; ci++) {
          const along = ci < 2 ? HL : -HL;
          const side = (ci & 1) ? -HW : HW;

          const a = along * ch + side * sh;
          const b = -along * sh + side * ch;
          const dc = this.d + b;
          let sn = 0, pen = 0;
          if (dc < wallL) { sn = 1; pen = wallL - dc; }
          else if (dc > wallR) { sn = -1; pen = dc - wallR; }
          if (!sn) continue;
          any = true; touched = true;

          this.x += rHx * sn * pen; this.z += rHz * sn * pen; this.d += sn * pen;
          const vdp = vd - this.omega * a;
          const closing = -sn * vdp;

          const cxp = this.x + Math.sin(this.yaw) * along - Math.cos(this.yaw) * side;
          const czp = this.z + Math.cos(this.yaw) * along + Math.sin(this.yaw) * side;
          this.contactSide = sn > 0 ? -1 : 1;
          this.contactX = cxp; this.contactZ = czp;
          if (closing > 0.02) {
            const rail = sn > 0;
            const e = (rail ? 0.26 : 0.10) * smooth(0.5, 5.0, closing);
            const mu = rail ? 0.18 : 0.32;

            const iEff = P.Izz * (rail ? 2.6 : 3.0);
            const jn = (1 + e) * closing / (1 / MASS + (a * a) / iEff);
            vd += sn * jn / MASS;
            this.omega -= a * sn * jn / iEff;

            const vtp = vt + this.omega * b;
            const jt = clamp(-vtp / (1 / MASS + (b * b) / iEff), -mu * jn, mu * jn);
            vt += jt / MASS;
            this.omega += b * jt / iEff;
            if (closing > hitClosing) { hitClosing = closing; hitSide = sn > 0 ? -1 : 1; hitX = cxp; hitZ = czp; }
          }
          if (!hitSide) { hitSide = sn > 0 ? -1 : 1; hitX = cxp; hitZ = czp; }
        }
        if (!any) break;
      }

      this.vx = tHx * vt + rHx * vd;
      this.vz = tHz * vt + rHz * vd;
      this.omega = clamp(this.omega, -4.6, 4.6);
      if (touched) {
        this.scrape = Math.max(this.scrape, clamp(0.34 + hitClosing * 0.16, 0.34, 1));
        this.contactX = hitX; this.contactZ = hitZ;
      }
      if (hitSide && hitClosing > 0.8 && this.crashCooldown <= 0) {
        this.events.push({ type: 'impact', strength: hitClosing, side: hitSide, x: hitX, z: hitZ });
        this.lastCollision = hitClosing;
        this.crashCooldown = 0.22;
      }
    }

    const yaw2 = this.yaw;
    const f2x = Math.sin(yaw2), f2z = Math.cos(yaw2), r2x = -Math.cos(yaw2), r2z = Math.sin(yaw2);
    const nLong = this.vx * f2x + this.vz * f2z;
    const nLat = this.vx * r2x + this.vz * r2z;

    const axInst = axF;
    const ayInst = ayR;
    this.axFilt += (clamp(axInst, -14, 14) - this.axFilt) * Math.min(1, dt * 11);
    this.ayFilt += (clamp(ayInst, -16, 16) - this.ayFilt) * Math.min(1, dt * 9);

    const S = this.susp;
    const pitchT = clamp(-this.axFilt * 0.0048, -0.046, 0.040);
    const rollT = clamp(-this.ayFilt * 0.0048, -0.072, 0.072);

    const sC = this.s, dC = this.d, ch = Math.cos(yaw2 - fr.h), sh = Math.sin(yaw2 - fr.h);
    const Lh = P.A + P.B, tr = 0.80;
    const rel = (along, out) => this._relief(sC + along * ch - out * sh, dC + along * sh + out * ch);
    const rHeave = (rel(P.A * 0.9, -tr) + rel(P.A * 0.9, tr) + rel(-P.B * 0.9, -tr) + rel(-P.B * 0.9, tr)) * 0.25 * this.profile.relief;
    const rRake = ((rel(P.A * 0.9, -tr) + rel(P.A * 0.9, tr)) - (rel(-P.B * 0.9, -tr) + rel(-P.B * 0.9, tr))) / (2 * Lh) * this.profile.relief;
    const spdFade = clamp(speed / 16, 0, 1);
    S.heaveT = rHeave * spdFade;
    const kSprH = 168, cSprH = 20;
    const kSprP = 190, cSprP = 21;
    const kSprR = 205, cSprR = 22;
    S.heaveV += (kSprH * (S.heaveT - S.heave) - cSprH * S.heaveV) * dt;
    S.heave += S.heaveV * dt;
    S.pitchV += (kSprP * (pitchT - S.pitch) - cSprP * S.pitchV) * dt;
    S.pitch += S.pitchV * dt;
    S.rollV += (kSprR * (rollT - S.roll) - cSprR * S.rollV) * dt;
    S.roll += S.rollV * dt;
    this.heave = S.heave; this.pitch = clamp(S.pitch, -0.09, 0.09); this.roll = clamp(S.roll, -0.11, 0.11);
    this.bump = clamp((rRake * spdFade * 60 + S.heaveV * 0.35), -1, 1);

    this.vLong = nLong; this.vLat = nLat;
    this.speed = Math.hypot(this.vx, this.vz);
    this.beta = Math.abs(nLong) > 1.5 ? Math.atan2(nLat, Math.abs(nLong)) : 0;
    this.alphaF = alphaF; this.alphaR = alphaR;
    const spinDemand = Math.max(0, rearDriveDemand - rearCap) / (rearCap + 1);
    this.wheelSpin = clamp(spinDemand * 2.2 + (launch ? thr * 0.55 * (1 - this.awd) : 0) + (Math.abs(nLong) < 2.5 && thr > 0.6 ? thr * 0.35 * (1 - this.awd) : 0), -1, 3);
    this.ax = clamp(axInst, -14, 14);
    this.ay = clamp(ayInst, -16, 16);
    this.driveF = driveF; this.Dr = rearCap; this.Df = Df;
    this.fx = fr;
    const relSpd = Math.abs(vLatR);
    this.telemetry = {
      speed: this.speed, vLong: this.vLong, vLat: this.vLat, beta: this.beta,
      alphaR, alphaF, steer: this.steer, wheelAngle: delta, steerInput: this.steerIn, steerLimit: lock, rpm: this.rpm, gear: this.gear,
      reverse: this.reverse, throttle: thr, brake: brk, hand,
      rearSlipSpeed: relSpd, wheelSpin: this.wheelSpin, shifting,
      drifting: this.speed > 6.5 && Math.abs(this.beta) > 0.16 && !this.reverse,
      sliding: relSpd > 2.2 || Math.abs(this.beta) > 0.14,
      omegaCmd: dbgOmegaCmd, bT: dbgBT, into: dbgInto, Fy: Fy, Dr: rearCap, Df: Df,
      frontLoad: FzF, rearLoad: FzR, awd: this.awd, scrape: this.scrape,
      heave: this.heave, pitch: this.pitch, roll: this.roll, brakeDrift,
    };
  }
}
