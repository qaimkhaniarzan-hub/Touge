// Headless physics / handling test harness.  Run with:
//   node test/physics.test.mjs
// Exercises the deterministic vehicle model on a flat synthetic road and on the
// real seeded Sekiyado Pass generator, printing metric tables and asserting the
// handling envelope (stability, drift control, braking, launch, collisions).
import assert from 'node:assert/strict';
import { CarPhysics, PROFILES, COLLISION } from '../src/physics.js';
import { RoadPath } from '../src/road.js';

const DT = 1 / 60;

class FlatRoad {
  constructor() { this.wallLeft = -400; this.wallRight = 400; } // open test pad: no barriers
  frameAt(s, out = {}) {
    out.x = 0; out.y = 0; out.z = s; out.h = 0; out.k = 0; out.grade = 0;
    out.tx = 0; out.ty = 0; out.tz = 1; out.rx = -1; out.rz = 0; out.yaw = 0;
    return out;
  }
  locate(x, z, hintS = 0, out = {}) {
    const f = out.frame || (out.frame = {});
    this.frameAt(z, f);
    out.s = z; out.d = -x; out.x = 0; out.z = z; out.y = 0; out.h = 0;
    return out;
  }
}

function makeCar(id, road, s = 20, d = 0, speed = 0) {
  const car = new CarPhysics(id);
  car.setProfile(id);
  const f = road.frameAt(s, {});
  car.resetOnRoad(f, d);
  car.vx = Math.sin(car.yaw) * speed; car.vz = Math.cos(car.yaw) * speed;
  car.step(DT, { throttle: 0, brake: 0, hand: 0, steer: 0 }, road, s);
  return car;
}

function run(car, road, seconds, inputFn, each) {
  const n = Math.round(seconds / DT);
  let t = 0;
  for (let i = 0; i < n; i++) {
    const inp = typeof inputFn === 'function' ? inputFn(t, car) : inputFn;
    car.step(DT, inp, road, car.s);
    t += DT;
    if (each) each(t, car);
  }
  return car;
}

const results = [];
function report(name, metrics, ok, note = '') {
  results.push({ name, ok, note, metrics });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${note ? '  — ' + note : ''}`);
  for (const [k, v] of Object.entries(metrics)) {
    console.log(`        ${k}: ${typeof v === 'number' ? v.toFixed(3) : v}`);
  }
}

const flat = new FlatRoad();
const road = new RoadPath(42);
road.ensure(900);

// ---------------------------------------------------------------- 1. straight-line acceleration & gearbox (flat)
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 0);
  let t100 = null, t60 = null, maxRpm = 0, minRpm = 1e9, shifts = 0, lastGear = car.gear, prevGearT = 0, minGearHold = 1e9;
  run(car, flat, 45, { throttle: 1, brake: 0, hand: 0, steer: 0 }, (t, c) => {
    const kmh = c.vLong * 3.6;
    if (t60 === null && kmh >= 60) t60 = t;
    if (t100 === null && kmh >= 100) t100 = t;
    maxRpm = Math.max(maxRpm, c.rpm); minRpm = Math.min(minRpm, c.rpm);
    if (c.gear !== lastGear) { shifts++; minGearHold = Math.min(minGearHold, t - prevGearT); prevGearT = t; lastGear = c.gear; }
  });
  const kmh = car.vLong * 3.6;
  const ok = t60 < 4.6 && (id === 'r34' ? t100 < 7.5 : t100 < 11.5) && kmh > 150 && maxRpm <= PROFILES[id].redline + 70 && minRpm >= PROFILES[id].idle - 5 && minGearHold > 0.45;
  report(`${id} acceleration + gearbox`, { '0-60 km/h s': t60, '0-100 km/h s': t100, '45s speed km/h': kmh, topGear: car.gear, shifts, 'min gear hold s': minGearHold, 'rpm range': `${Math.round(minRpm)}..${Math.round(maxRpm)}` }, ok);
}

// ---------------------------------------------------------------- 2. R34 AWD launch should spin less than AE86 and pull harder
{
  const a = makeCar('ae86', flat, 20, 0, 0), r = makeCar('r34', flat, 20, 0, 0);
  let aSpin = 0, rSpin = 0;
  for (let i = 0; i < 60; i++) { a.step(DT, { throttle: 1, steer: 0, brake: 0, hand: 0 }, flat, a.s); r.step(DT, { throttle: 1, steer: 0, brake: 0, hand: 0 }, flat, r.s); aSpin = Math.max(aSpin, a.wheelSpin); rSpin = Math.max(rSpin, r.wheelSpin); }
  report('launch traction (R34 ATTESA vs AE86 RWD)', { 'AE86 peak wheelSpin': aSpin, 'R34 peak wheelSpin': rSpin, 'AE86 1s km/h': a.vLong * 3.6, 'R34 1s km/h': r.vLong * 3.6, 'R34 front torque share': r.awd }, r.vLong > a.vLong && r.awd > 0.2);
}

// ---------------------------------------------------------------- 3. braking 100-0
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 100 / 3.6);
  let travelled = 0, stopT = null, prevZ = car.z, stopped = false;
  run(car, flat, 6, (t, c) => ({ throttle: 0, brake: c.vLong > 0.15 ? 1 : 0, hand: 0, steer: 0 }), (t, c) => {
    let d = c.z - prevZ; if (t > 0.25 && !stopped) travelled += d; prevZ = c.z;
    if (stopT === null && t > 0.3 && Math.abs(c.vLong) < 0.5) { stopT = t - 0.25; stopped = true; }
  });
  const ok = travelled > 24 && travelled < 52 && stopT !== null && Math.abs(car.vLong) < 0.6 && !car.reverse;
  report(`${id} braking 100-0`, { 'distance m': travelled, 'time s': stopT, 'final km/h': car.vLong * 3.6 }, ok);
}

// ---------------------------------------------------------------- 4. step steer & steady-state cornering
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 22);
  let maxBeta = 0, maxAy = 0, maxOmega = 0, minSpeed = 1e9;
  run(car, flat, 3.2, (t) => ({ throttle: 0.35, brake: 0, hand: 0, steer: t > 0.2 ? 0.7 : 0 }), (t, c) => {
    if (t > 0.4) { maxBeta = Math.max(maxBeta, Math.abs(c.beta)); maxAy = Math.max(maxAy, Math.abs(c.ay)); maxOmega = Math.max(maxOmega, Math.abs(c.omega)); minSpeed = Math.min(minSpeed, c.speed); }
  });
  const ok = maxAy > 6 && maxAy < 15 && maxBeta < 0.55 && car.speed > 12 && Number.isFinite(car.x);
  report(`${id} step steer @ 80 km/h`, { 'max |ay| m/s2': maxAy, 'max |beta| rad': maxBeta, 'max |omega| rad/s': maxOmega, 'end speed km/h': car.speed * 3.6, 'lock rad': car.steerLimit }, ok);
}

// ---------------------------------------------------------------- 5. slalom stability at 90 km/h
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 25);
  let maxBeta = 0, spins = 0, maxOmega = 0;
  run(car, flat, 8, (t) => ({ throttle: 0.32, brake: 0, hand: 0, steer: Math.sign(Math.sin(t * 2.1)) * 0.85 }), (t, c) => {
    if (t > 0.5) { maxBeta = Math.max(maxBeta, Math.abs(c.beta)); maxOmega = Math.max(maxOmega, Math.abs(c.omega)); if (Math.abs(c.beta) > 1.4) spins++; }
  });
  const ok = spins === 0 && maxBeta < 0.9 && car.speed > 14;
  report(`${id} slalom @ 90 km/h`, { 'max |beta| rad': maxBeta, 'max |omega| rad/s': maxOmega, 'spins': spins, 'end speed km/h': car.speed * 3.6 }, ok);
}

// ---------------------------------------------------------------- 6. speed-sensitive steering lock + countersteer widening
{
  const car = makeCar('ae86', flat, 20, 0, 32);
  run(car, flat, 0.6, { throttle: 0.4, brake: 0, hand: 0, steer: 1 });
  const lockHigh = car.steerLimit;
  const slow = makeCar('ae86', flat, 20, 0, 1.5);
  run(slow, flat, 0.6, { throttle: 0.2, brake: 0, hand: 0, steer: 1 });
  report('speed-sensitive steering rack', { 'lock @ 115 km/h rad': lockHigh, 'lock @ 5 km/h rad': slow.steerLimit, ratio: slow.steerLimit / lockHigh }, lockHigh < slow.steerLimit * 0.25 && slow.steerLimit > 0.5 && lockHigh > 0.02 && lockHigh < 0.06);
}

// ---------------------------------------------------------------- 7. real-pass R34 drift repro (same script as the browser session)
{
  const startS = 100; // middle of the opening straight (hairpin 0 starts at s ~ 212)
  const car = new CarPhysics('r34');
  const f = road.frameAt(startS, {});
  car.resetOnRoad(f, 1.6);
  car.vx = Math.sin(car.yaw) * 14.5; car.vz = Math.cos(car.yaw) * 14.5;
  car.step(DT, { throttle: 0, brake: 0, hand: 0, steer: 0 }, road, startS);
  let phase = 0, tPhase = 0, maxBeta = 0, fired = null;
  let driftPeak = 0, driftTime = 0, events1 = 0;
  const n = Math.round(5.5 / DT);
  for (let i = 0; i < n; i++) {
    let inp;
    if (phase === 0) { inp = { throttle: 1, brake: 0, hand: 0, steer: 0 }; if (car.s >= startS + 23) { phase = 1; tPhase = 0; } }
    else if (phase === 1) { inp = { throttle: 0.2, brake: 0, hand: 1, steer: -1 }; tPhase += DT; if (tPhase >= 0.3) { phase = 2; tPhase = 0; } }
    // hold a little steering into the slide while the throttle spools up (countersteer comes later in phase 3)
    else if (phase === 2) { inp = { throttle: 1, brake: 0, hand: 0, steer: -0.5 }; tPhase += DT; if (tPhase >= 0.85) { phase = 3; tPhase = 0; fired = { s: car.s, d: car.d, beta: car.beta, speed: car.speed, drift: car.telemetry.drifting, wheelSpin: car.wheelSpin, gear: car.gear }; } }
    else if (phase === 3) { inp = { throttle: 1, brake: 0, hand: 0, steer: 0 }; tPhase += DT; if (Math.abs(car.beta) > 0.16) driftTime += DT; driftPeak = Math.max(driftPeak, Math.abs(car.beta)); }
    car.step(DT, inp, road, car.s);
    if (phase <= 2) maxBeta = Math.max(maxBeta, Math.abs(car.beta));
  }
  const ok = fired && Math.abs(fired.beta) > 0.16 && fired.drift && driftPeak < 1.15 && car.speed > 6 && Number.isFinite(car.x);
  report('R34 drift repro on pass (seed 42)', { 's at capture': fired?.s, 'd at capture': fired?.d, 'beta at capture rad': fired?.beta, 'speed at capture km/h': fired ? fired.speed * 3.6 : 0, 'holds drift s': driftTime, 'peak beta s': driftPeak, 'end beta rad': car.beta, 'end s': car.s, 'end speed km/h': car.speed * 3.6 }, !!ok);
}

// ---------------------------------------------------------------- 8. AE86 drift entry + hold + countersteer recovery (flat)
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 16);
  // handbrake flick
  run(car, flat, 0.35, { throttle: 0.2, brake: 0, hand: 1, steer: 1 });
  const entryBeta = Math.abs(car.beta);
  // hold with throttle & constant steering into the slide
  let holdMin = 9, holdMax = 0;
  run(car, flat, 1.4, { throttle: 1, brake: 0, hand: 0, steer: 0.55 }, (t, c) => { holdMin = Math.min(holdMin, Math.abs(c.beta)); holdMax = Math.max(holdMax, Math.abs(c.beta)); });
  const holdEnd = Math.abs(car.beta);
  // deep steer into slide then countersteer out
  run(car, flat, 0.9, { throttle: 0.9, brake: 0, hand: 0, steer: 0.85 });
  const deepEnd = Math.abs(car.beta);
  run(car, flat, 1.4, (t) => ({ throttle: 0.45, brake: 0, hand: 0, steer: -0.7 }));
  const recoverEnd = Math.abs(car.beta);
  run(car, flat, 1.6, { throttle: 0.4, brake: 0, hand: 0, steer: 0 });
  const straightEnd = Math.abs(car.beta);
  const ok = entryBeta > 0.03 && holdMax > 0.18 && holdMax < 0.95 && deepEnd < 1.2 && recoverEnd < deepEnd && straightEnd < 0.22 && car.speed > 4;
  report(`${id} drift: entry / hold / countersteer`, { 'entry |beta|': entryBeta, 'hold |beta| range': `${holdMin.toFixed(2)}..${holdMax.toFixed(2)}`, 'hold end': holdEnd, 'deep end': deepEnd, 'after countersteer': recoverEnd, 'straight end': straightEnd, 'end speed km/h': car.speed * 3.6 }, ok);
}

// ---------------------------------------------------------------- 9. lift-off mid-corner recovery + handbrake entry recovery
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 18);
  run(car, flat, 0.32, { throttle: 0.2, brake: 0, hand: 1, steer: 1 });
  run(car, flat, 0.7, { throttle: 1, brake: 0, hand: 0, steer: 0.2 });
  const mid = car.beta;
  run(car, flat, 2.2, { throttle: 0, brake: 0, hand: 0, steer: 0 });
  const end = Math.abs(car.beta);
  report(`${id} lift-off recovery`, { 'beta before lift': mid, '|beta| after 2.2s coast': end, 'ends sliding': car.telemetry.sliding, 'end speed km/h': car.speed * 3.6 }, end < 0.3 && Math.abs(mid) > 0.12);
}

// ---------------------------------------------------------------- 10. low-speed parking / reverse
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 0);
  let minY = 0, maxY = 0;
  run(car, flat, 3.0, { throttle: 0.32, brake: 0, hand: 0, steer: 1 }, (t, c) => { minY = Math.min(minY, c.yaw); maxY = Math.max(maxY, c.yaw); });
  const fwd = { yaw: car.yaw, kmh: car.vLong * 3.6, x: car.x, z: car.z };
  // brake to stop then reverse
  run(car, flat, 1.2, { throttle: 0, brake: 1, hand: 0, steer: 0 });
  let revNeg = 0;
  run(car, flat, 2.5, { throttle: 0, brake: 1, hand: 0, steer: -0.5 }, (t, c) => { if (c.reverse && c.vLong < -0.5) revNeg = Math.min(revNeg, c.vLong); });
  const ok = fwd.yaw < -0.15 && fwd.kmh > 3 && fwd.kmh < 36 && revNeg < -1.0 && car.reverse === true;
  report(`${id} parking + reverse`, { 'fwd yaw rad (right turn negative)': fwd.yaw, 'fwd km/h': fwd.kmh, 'reverse min km/h': revNeg * 3.6, 'in reverse': car.reverse, 'gear': car.gear }, ok);
}

// ---------------------------------------------------------------- 11. barrier collision (glancing + head-on) on real pass
{
  const car = new CarPhysics('r34');
  const f = road.frameAt(60, {});
  car.resetOnRoad(f, -2.6);
  car.yaw = f.h + 0.32; // pointing right toward the valley guardrail on the left? d<0 is guardrail side; steer toward -d
  car.yaw = f.h - 0.30;
  car.vx = Math.sin(car.yaw) * 17; car.vz = Math.cos(car.yaw) * 17;
  car.step(DT, { throttle: 0, brake: 0, hand: 0, steer: 0 }, road, 60);
  let impacts = 0, minD = 9, maxJump = 0, prevX = car.x, prevZ = car.z;
  run(car, road, 2.2, { throttle: 0.5, brake: 0, hand: 0, steer: 0.2 }, (t, c) => {
    for (const e of c.events) if (e.type === 'impact') impacts++;
    minD = Math.min(minD, c.d); maxJump = Math.max(maxJump, Math.hypot(c.x - prevX, c.z - prevZ)); prevX = c.x; prevZ = c.z;
  });
  const ok = impacts >= 1 && minD > COLLISION.wallLeft - 0.12 && maxJump < 1.2 && Number.isFinite(car.x) && car.d > COLLISION.wallLeft && car.d < COLLISION.wallRight;
  report('barrier impact & containment', { impacts, 'min d': minD, 'wall left': COLLISION.wallLeft, 'max step m': maxJump, 'end d': car.d, 'end km/h': car.speed * 3.6, 'end s': car.s }, ok);
}

// ---------------------------------------------------------------- 12. suspension / ride motion bounds & determinism
{
  const a = makeCar('ae86', road, 120, 0, 22), b = makeCar('ae86', road, 120, 0, 22);
  let maxRoll = 0, maxPitch = 0, maxHeave = 0;
  const inp = (t) => ({ throttle: 0.55 + 0.4 * Math.sin(t * 1.3), brake: t > 3.5 ? 0.7 : 0, hand: 0, steer: 0.7 * Math.sin(t * 1.9) });
  run(a, road, 5, inp, (t, c) => { maxRoll = Math.max(maxRoll, Math.abs(c.roll)); maxPitch = Math.max(maxPitch, Math.abs(c.pitch)); maxHeave = Math.max(maxHeave, Math.abs(c.heave)); });
  run(b, road, 5, inp);
  const same = a.x === b.x && a.z === b.z && a.speed === b.speed && a.beta === b.beta && a.roll === b.roll;
  report('ride motion bounds + determinism', { 'max |roll|': maxRoll, 'max |pitch|': maxPitch, 'max |heave| m': maxHeave, deterministic: same, 'end s': a.s, 'end km/h': a.speed * 3.6 }, maxRoll < 0.1 && maxPitch < 0.08 && maxHeave < 0.02 && same);
}

// ---------------------------------------------------------------- 13. mountain-pass descent pace (seed 42, AE86 & R34, simple steering controller)
for (const id of ['ae86', 'r34']) {
  const car = new CarPhysics(id);
  const f = road.frameAt(48, {});
  car.resetOnRoad(f, 1.4);
  let hits = 0, maxBeta = 0, topKmh = 0, secs = 0, finished = false;
  for (let i = 0; i < 60 * 45; i++) {
    // pure-pursuit driver: aims at the centre line a speed-scaled distance ahead
    const v = Math.max(0, car.vLong);
    const look = 5.5 + 0.40 * v;
    const fa = road.frameAt(car.s + look, {});
    const desired = Math.atan2(fa.x - car.x, fa.z - car.z);
    const err = Math.atan2(Math.sin(desired - car.yaw), Math.cos(desired - car.yaw));
    const steer = Math.max(-1, Math.min(1, -err * 3.4 - car.omega * 0.20));
    // slow for the sharpest curvature ahead (simple friction-circle speed target)
    let kmax = 0;
    for (const ds of [4, 10, 18, 28, 40]) { const fc = road.frameAt(car.s + ds, {}); kmax = Math.max(kmax, Math.abs(fc.k || 0)); }
    const vTarget = Math.min(24, Math.sqrt(6.3 / Math.max(kmax, 1e-4)));
    const throttle = v < vTarget - 0.4 ? 0.9 : 0.05;
    const brake = v > vTarget + 1.2 ? Math.min(1, (v - vTarget) / 3) : 0;
    car.step(DT, { throttle, brake, hand: 0, steer }, road, car.s);
    for (const e of car.events) if (e.type === 'impact') hits++;
    maxBeta = Math.max(maxBeta, Math.abs(car.beta)); topKmh = Math.max(topKmh, car.vLong * 3.6); secs += DT;
    if (car.s > 420) { finished = true; break; }
  }
  const ok = finished && hits <= 1 && maxBeta < 0.9 && Number.isFinite(car.x);
  report(`${id} pass descent controller (45 s cap)`, { 'reached s': car.s, 'time s': secs, 'impacts': hits, 'max |beta|': maxBeta, 'top speed km/h': topKmh, 'd': car.d }, ok);
}

// ---------------------------------------------------------------- 14. keyboard abuse: full throttle + full lock must not spin out
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 14);
  let maxBeta = 0, minKmh = 1e9, spun = false;
  run(car, flat, 5, (t) => ({ throttle: 1, brake: 0, hand: 0, steer: t < 1.2 ? 1 : (t < 3.0 ? 0.35 : -0.6) }), (t, c) => {
    if (t > 0.4) { maxBeta = Math.max(maxBeta, Math.abs(c.beta)); if (Math.abs(c.beta) > 1.3) spun = true; }
    if (t > 0.6) minKmh = Math.min(minKmh, c.speed * 3.6);
  });
  report(`${id} full-throttle lock abuse (no spin-out)`, { 'max |beta| rad': maxBeta, 'min speed km/h': minKmh, 'end speed km/h': car.speed * 3.6, spun }, !spun && maxBeta < 0.9 && minKmh > 12 && car.speed > 8);
}

// ---------------------------------------------------------------- 15. keyboard tap responsiveness (short steering tap at 70 km/h)
for (const id of ['ae86', 'r34']) {
  const car = makeCar(id, flat, 20, 0, 19.5);
  let lat = 0, yaw0 = car.yaw, entered = 0;
  run(car, flat, 1.6, (t) => ({ throttle: 0.3, brake: 0, hand: 0, steer: (t > 0.15 && t < 0.30) ? 0.8 : 0 }), (t, c) => {
    if (t > 0.15 && t < 0.30) entered++;
    if (t >= 0.15) lat = Math.max(lat, Math.abs(c.x - (c.s - c.z)) + Math.abs(c.x));
  });
  const yawDelta = Math.abs(car.yaw - yaw0);
  // after a 150 ms tap the car should have yawed noticeably and settled without a spin
  report(`${id} 150 ms steering tap @ 70 km/h`, { 'yaw change rad': yawDelta, 'end |beta| rad': Math.abs(car.beta), 'end speed km/h': car.speed * 3.6, 'lateral shift m': Math.abs(car.x) }, yawDelta > 0.04 && yawDelta < 0.5 && Math.abs(car.beta) < 0.08 && car.speed > 15);
}

// ---------------------------------------------------------------- 16. trail-brake rotation: brake into a bend rotates then settles
for (const id of ['ae86']) {
  const car = makeCar(id, flat, 20, 0, 24);
  run(car, flat, 0.9, { throttle: 0, brake: 0.8, hand: 0, steer: 0.8 });
  const brakeBeta = Math.abs(car.beta), brakeYaw = Math.abs(car.omega);
  run(car, flat, 1.6, (t) => ({ throttle: 0.4, brake: 0, hand: 0, steer: t < 0.5 ? 0.5 : 0.0 }));
  report(`${id} trail-brake entry -> settle`, { '|beta| under brake': brakeBeta, 'yaw rate under brake': brakeYaw, '|beta| after release': Math.abs(car.beta), 'end speed km/h': car.speed * 3.6 }, brakeYaw > 0.25 && Math.abs(car.beta) < 0.16 && car.speed > 8);
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) { console.log('FAILED: ' + failed.map((f) => f.name).join(' | ')); process.exitCode = 1; }
