// Deterministic arcade-simulation drift physics (bicycle model + combined-slip rear tyres).
// Coordinates: forward f = (sin yaw, cos yaw), right r = (-cos yaw, sin yaw) in XZ.
import { clamp, lerp } from './glb.js';

const G = 9.81;
const MASS = 980;
const A = 1.18;          // CG -> front axle
const B = 1.23;          // CG -> rear axle
const L = A + B;
const IZZ = 1600;
const WHEEL_R = 0.29;
const HALF_W = 0.84;
const HALF_L = 2.06;
const FINAL = 4.3;
const GEARS = [3.587, 2.022, 1.384, 1.0, 0.861];
const EFF = 0.88;
// engine torque (Nm) vs rpm (4A-GE-ish)
const TQ_RPM = [900, 1500, 2500, 3800, 4800, 5600, 6400, 7200, 7800, 8200];
const TQ_VAL = [82, 96, 112, 130, 147, 152, 141, 120, 92, 60];
function engineTorque(rpm) {
  if (rpm <= TQ_RPM[0]) return TQ_VAL[0];
  for (let i = 1; i < TQ_RPM.length; i++) {
    if (rpm <= TQ_RPM[i]) {
      const t = (rpm - TQ_RPM[i - 1]) / (TQ_RPM[i] - TQ_RPM[i - 1]);
      return lerp(TQ_VAL[i - 1], TQ_VAL[i], t);
    }
  }
  return 40;
}

// tyre lateral force: Pacejka-ish saturating curve
function tireFy(alpha, D, Bc, Cc) {
  return -D * Math.sin(Cc * Math.atan(Bc * alpha));
}

export const COLLISION = { wallLeft: -4.03, wallRight: 4.30 };

export class CarPhysics {
  constructor() {
    this.resetOnRoad({ x: 0, y: 0, z: 0, h: 0 }, 0);
    this.events = [];
    this.telemetry = {};
    this.assist = 1.0;
  }

  resetOnRoad(frame, d = 0) {
    const rx = -Math.cos(frame.h), rz = Math.sin(frame.h);
    this.x = frame.x + rx * d; this.z = frame.z + rz * d;
    this.yaw = frame.h; this.vx = 0; this.vz = 0; this.omega = 0;
    this.steer = 0; this.steerTarget = 0;
    this.gear = 1; this.rpm = 950; this.shiftTimer = 0; this.reverse = false;
    this.s = 0; this.d = d; this.roadY = frame.y;
    this.vLong = 0; this.vLat = 0; this.speed = 0;
    this.beta = 0; this.alphaF = 0; this.alphaR = 0;
    this.wheelSpin = 0; this.ax = 0; this.ay = 0;
    this.fx = frame; this.crashCooldown = 0;
    this.lastCollision = 0;
  }

  // input: {throttle 0..1, brake 0..1, hand 0..1, steer -1..1 (+1 = right)}
  step(dt, input, road, hintS = this.s) {
    // fixed sub-steps for stability
    this.events.length = 0;
    const SUB = 4;
    const h = Math.min(dt, 0.05) / SUB;
    for (let k = 0; k < SUB; k++) this._sub(h, input, road, hintS);
  }

  _sub(dt, input, road, hintS) {
    const yaw = this.yaw;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);     // forward
    const rxv = -Math.cos(yaw), rzv = Math.sin(yaw);  // right
    let vLong = this.vx * fx + this.vz * fz;
    let vLat = this.vx * rxv + this.vz * rzv;
    const speed = Math.hypot(this.vx, this.vz);

    // ---------------- steering
    const maxSteer = lerp(0.62, 0.36, clamp((Math.abs(vLong) - 4) / 32, 0, 1));
    let target = clamp(input.steer, -1, 1) * maxSteer;
    const beta = Math.abs(vLong) > 2 ? Math.atan2(vLat, Math.abs(vLong)) : 0;
    const rate = (Math.sign(target - this.steer) === Math.sign(input.steer) && Math.abs(input.steer) > 0.05) ? 4.6 : 6.5;
    const ds = target - this.steer;
    const maxDs = rate * dt;
    this.steer += clamp(ds, -maxDs, maxDs);
    const delta = this.steer; // + = right

    // ---------------- drivetrain
    const thr = clamp(input.throttle, 0, 1);
    const brk = clamp(input.brake, 0, 1);
    const hand = clamp(input.hand, 0, 1);
    const movingFwd = vLong > 0.4;
    const wheelRps = Math.abs(vLong) / (2 * Math.PI * WHEEL_R);
    let rpmTarget, gearTorque = 0;
    if (this.reverse) {
      rpmTarget = 1000 + Math.min(2600, Math.abs(vLong) * 190);
      if (brk < 0.1 && vLong > -1.2) this.reverse = false;
    } else {
      const ratio = GEARS[this.gear - 1] * FINAL;
      rpmTarget = Math.max(900, wheelRps * 60 * ratio);
      // clutch slip / wheelspin keeps the engine singing when the rears are lit
      if (thr > 0.2 && wheelRps * 60 * ratio < 5200) rpmTarget += thr * (5200 - rpmTarget) * 0.55;
      if (hand > 0.1 && thr > 0.2 && speed < 14) rpmTarget = Math.max(rpmTarget, 3600 + thr * 2600);
      if (this.shiftTimer > 0) rpmTarget *= 0.86;
    }
    rpmTarget = clamp(rpmTarget, 900, 8200);
    this.rpm += (rpmTarget - this.rpm) * Math.min(1, dt * 14);

    // auto gearbox
    if (this.shiftTimer > 0) this.shiftTimer -= dt;
    if (this.reverse) {
      this.gear = 1;
    } else if (this.shiftTimer <= 0) {
      const ratio = GEARS[this.gear - 1] * FINAL;
      const rpmRaw = wheelRps * 60 * ratio;
      if (rpmRaw > 7250 && this.gear < GEARS.length && thr > 0.25) {
        this.gear++; this.shiftTimer = 0.16; gearTorque = 0;
      } else if (rpmRaw < 3050 && this.gear > 1) {
        const lower = wheelRps * 60 * GEARS[this.gear - 2] * FINAL;
        if (lower < 6500) { this.gear--; this.shiftTimer = 0.08; }
      }
    }
    {
      const ratio = GEARS[this.gear - 1] * FINAL;
      const tq = engineTorque(Math.min(8100, this.rpm));
      gearTorque = tq * ratio * EFF / WHEEL_R; // N at rear wheels at full throttle
      if (this.shiftTimer > 0.02) gearTorque *= 0.15;
    }

    // pedals: W drives forward (or brakes if rolling back), S brakes / reverses
    let driveF = 0, brakeF = 0;
    if (this.reverse) {
      if (brk > 0.05) driveF = -Math.min(0.62, brk) * 3000;            // reverse crawl
      if (thr > 0.05) brakeF += thr * 9000;
      if (vLong < -10) driveF = 0;
    } else {
      if (thr > 0.02) driveF = thr * gearTorque;
      if (brk > 0.02) {
        if (vLong > 0.6) brakeF += brk * 11500;
        else if (vLong <= 0.6 && thr < 0.05) { this.reverse = true; this.reverseTimer = 0; }
      }
      // hill-hold: with both pedals released the car settles and stays put on the grade
      if (thr < 0.04 && brk < 0.04 && speed < 3.0) brakeF += 8600 * (1 - speed / 3.0) + 2200;
    }
    if (hand > 0.05) brakeF += hand * 5200; // rear hydraulic lock via handbrake (below)

    // brake force opposes motion, not more than stops it this step
    let Fbrake = Math.min(brakeF, Math.abs(vLong) * MASS / Math.max(dt, 1e-4));
    Fbrake *= vLong >= 0 ? 1 : -1;

    // ---------------- loads
    const axEst = clamp((driveF - Fbrake) / MASS, -9, 9);
    const dFz = clamp(MASS * axEst * 0.42 / L, -0.32 * MASS * G, 0.32 * MASS * G);
    const FzF = Math.max(600, MASS * G * (B / L) - dFz);
    const FzR = Math.max(600, MASS * G * (A / L) + dFz);

    // ---------------- tyre forces
    const vRef = Math.max(Math.abs(vLong), 2.4);
    const vLatF = vLat - this.omega * A;
    const vLatR = vLat + this.omega * B;
    const alphaF = Math.atan2(vLatF, vRef) - delta;
    const alphaR = Math.atan2(vLatR, vRef);

    const muF = 1.14, muR = 1.02;
    const DRaw = muR * FzR;
    // rear friction ellipse: drive torque eats lateral grip -> power oversteer
    let Dr = DRaw;
    const handEffect = hand * (Math.abs(vLong) > 1.5 ? 1 : 0);
    if (handEffect > 0.02) Dr *= lerp(1, 0.30, handEffect);
    else {
      const use = clamp(Math.abs(driveF) / (DRaw + 1e-3), 0, 1.0);
      Dr *= Math.sqrt(1 - 0.8 * use * use);
    }
    if (vLong < -1) Dr *= 0.85;
    const Df = muF * FzF;

    const FyF = tireFy(alphaF, Df, 7.6, 1.62);
    const FyR = tireFy(alphaR, Dr, 7.0, 1.52);

    // car-frame force totals
    const cD = Math.cos(delta), sD = Math.sin(delta);
    let Fx = driveF + FyF * sD * -1 // front lateral force adds scrub along -f
      + (-Fbrake);
    let Fy = FyR + FyF * cD;

    // handbrake: locked rears drag strongly along the road
    if (handEffect > 0.02) Fx -= Math.sign(vLong) * handEffect * DRaw * 0.5;

    // rolling resistance + aero drag
    const dragK = 0.40;
    Fx -= Math.sign(vLong) * (Math.abs(vLong) * 0.4 + dragK * vLong * vLong + 70);
    // extra scrub when sliding sideways (tyre contact patch drag)
    Fy -= vLat * (4 + Math.abs(vLat) * 2.5) * 1.0;

    // ---------------- road frame & gravity
    const loc = road.locate(this.x, this.z, hintS, this._loc || (this._loc = { frame: {} }));
    const f = loc.frame;
    hintS = loc.s;
    this.s = loc.s; this.d = loc.d; this.roadY = f.y; this.roadHeading = f.h; this.grade = f.grade;
    const gh = Math.sin(f.h), gz = Math.cos(f.h);
    const gravAcc = G * f.grade / (1 + f.grade * f.grade);
    // world acceleration
    let axW = (Fx * fx + Fy * rxv) / MASS + gh * gravAcc;
    let azW = (Fx * fz + Fy * rzv) / MASS + gz * gravAcc;
    // low-speed lateral kill (prevents creeping sideways while parking)
    if (speed < 1.2) {
      const latW = this.vx * (-Math.cos(this.yaw)) + this.vz * Math.sin(this.yaw);
      const damp = Math.exp(-dt * (9 * (1.2 - speed)));
      axW -= (-Math.cos(this.yaw)) * latW * (1 - damp) / dt;
      azW -= Math.sin(this.yaw) * latW * (1 - damp) / dt;
    }

    // yaw dynamics
    const Mz = -A * FyF * cD + B * FyR - FyF * sD * 0.0;
    let omegaDot = Mz / IZZ;
    // slight self-aligning damping near zero slip for calm straight-line cruising
    const sliding = clamp((Math.abs(beta) - 0.05) / 0.22, 0, 1);
    omegaDot -= this.omega * clamp(0.55 + sliding * 1.1, 0, 2.2);
    // keyboard drift assist: slip-angle stabiliser. While on throttle and sliding it
    // shepherds the yaw rate so beta tracks a controllable angle: steering into the
    // bend deepens the drift, counter-steering straightens it, neutral holds a gentle
    // slide, and the tail can never run away into a spin.
    const canAssist = this.assist > 0 && !this.reverse && thr > 0.08 && Math.abs(vLong) > 5 && speed > 6;
    let omega = this.omega + omegaDot * dt;
    let dbgOmegaCmd = null, dbgBT = 0, dbgInto = 0;
    if (canAssist && sliding > 0.001 && Math.abs(beta) > 0.05) {
      const dir = Math.sign(beta);
      const into = -clamp(input.steer, -1, 1) * dir; // +1 steering into the slide, -1 countersteer
      const mag = into >= 0 ? 0.22 + 0.34 * into : 0.22 - 0.22 * Math.abs(into);
      const bT = dir * mag;
      const err = beta - bT;
      // in a steady slide lateral accel balances the yaw rate, so tracking beta
      // simply means steering omega toward (-ay/v) with a restoring term.
      const omegaCmd = clamp(-(Fy / MASS) / Math.max(vLong, 4) - err * 5.2, -2.6, 2.6);
      const resp = 1 - Math.exp(-dt * (5.5 + 4 * sliding) * this.assist);
      omega += (omegaCmd - omega) * resp;
      dbgOmegaCmd = omegaCmd; dbgBT = bT; dbgInto = into;
    }
    // power-on drift thrust: driven rears keep pushing along the car's nose while lit
    if (thr > 0.2 && sliding > 0.05 && vLong > 3) {
      const push = thr * 760 * sliding;
      axW += fx * push / MASS; azW += fz * push / MASS;
    }
    this._dbg = { omegaCmd: dbgOmegaCmd, bT: dbgBT, into: dbgInto, Fy, FyF, FyR, Dr, Df, sliding };
    this.omega = clamp(omega, -4.5, 4.5);
    this.yaw += this.omega * dt;

    this.vx += axW * dt; this.vz += azW * dt;
    this.x += this.vx * dt; this.z += this.vz * dt;

    // ---------------- barrier collision (guardrail left, rock bank right)
    const loc2 = road.locate(this.x, this.z, loc.s, this._loc2 || (this._loc2 = { frame: {} }));
    this.s = loc2.s; this.d = loc2.d; this.roadY = loc2.frame.y;
    const fr = loc2.frame;
    const dh = this.yaw - fr.h;
    const ext = Math.abs(Math.cos(dh)) * HALF_W + Math.abs(Math.sin(dh)) * HALF_L;
    const dMin = COLLISION.wallLeft + ext;
    const dMax = COLLISION.wallRight - ext;
    if (this.crashCooldown > 0) this.crashCooldown -= dt;
    if (loc2.d < dMin || loc2.d > dMax) {
      const isLeft = loc2.d < dMin;
      const target = isLeft ? dMin : dMax;
      const pen = target - loc2.d;
      // road lateral unit vector (right +)
      const nrx = -Math.cos(fr.h), nrz = Math.sin(fr.h);
      const tx = Math.sin(fr.h), tz = Math.cos(fr.h);
      // move back onto the road
      this.x += nrx * pen; this.z += nrz * pen;
      let vd = this.vx * nrx + this.vz * nrz;       // lateral velocity (right +)
      const vt = this.vx * tx + this.vz * tz;
      const into = isLeft ? vd < 0 : vd > 0;
      if (into) {
        const impact = Math.abs(vd);
        const e = 0.26;
        // reflect lateral velocity with restitution & lose some tangential speed to wall friction
        const newVd = -vd * e;
        const dv = newVd - vd;
        const frictionLoss = clamp(impact * 0.055, 0, 0.42);
        const newVt = vt * (1 - frictionLoss);
        this.vx = nrx * newVd + tx * newVt;
        this.vz = nrz * newVd + tz * newVt;
        // yaw kick so glancing blows glance off instead of stopping dead
        const kick = -0.115 * dv * (0.55 + 0.6 * Math.abs(Math.sin(dh)));
        this.yaw += clamp(kick, -1.6, 1.6);
        if (impact > 0.8 && this.crashCooldown <= 0) {
          this.events.push({ type: 'impact', strength: impact, side: isLeft ? -1 : 1, x: this.x + nrx * (isLeft ? -ext : ext), z: this.z + nrz * (isLeft ? -ext : ext) });
          this.lastCollision = impact;
          this.crashCooldown = 0.22;
        }
      }
    }
    if (this.s < 3 && loc2.d < 0) { /* unreachable in normal play */ }

    // ---------------- telemetry
    const yaw2 = this.yaw;
    const f2x = Math.sin(yaw2), f2z = Math.cos(yaw2), r2x = -Math.cos(yaw2), r2z = Math.sin(yaw2);
    this.vLong = this.vx * f2x + this.vz * f2z;
    this.vLat = this.vx * r2x + this.vz * r2z;
    this.speed = Math.hypot(this.vx, this.vz);
    this.beta = Math.abs(this.vLong) > 1.5 ? Math.atan2(this.vLat, Math.abs(this.vLong)) : 0;
    this.alphaF = alphaF; this.alphaR = alphaR;
    this.wheelSpin = clamp((Math.abs(driveF) - DRaw * 0.92) / (DRaw + 1), -1, 3);
    this.ax = axEst;
    this.ay = Fy / MASS;
    this.fx = f;
    const relSpd = Math.abs(this.vLatR);
    this.telemetry = {
      speed: this.speed, vLong: this.vLong, vLat: this.vLat, beta: this.beta,
      alphaR, alphaF, steer: this.steer, rpm: this.rpm, gear: this.gear,
      reverse: this.reverse, throttle: thr, brake: brk, hand,
      rearSlipSpeed: relSpd, wheelSpin: this.wheelSpin,
      drifting: this.speed > 6.5 && Math.abs(this.beta) > 0.16 && !this.reverse,
      sliding: relSpd > 2.2 || Math.abs(this.beta) > 0.14,
      omegaCmd: this._dbg.omegaCmd, bT: this._dbg.bT, into: this._dbg.into, Fy: this._dbg.Fy, Dr: this._dbg.Dr, Df: this._dbg.Df,
    };
  }
}
