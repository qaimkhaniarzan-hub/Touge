import { CarPhysics } from "../src/physics.js";
class FlatRoad {
  constructor() { this.wallLeft = -400; this.wallRight = 400; }
  frameAt(s, out = {}) { out.x=0;out.y=0;out.z=s;out.h=0;out.k=0;out.grade=0;out.tx=0;out.ty=0;out.tz=1;out.rx=-1;out.rz=0;out.yaw=0; return out; }
  locate(x, z, hintS = 0, out = {}) { const f = out.frame || (out.frame = {}); this.frameAt(z, f); out.s=z; out.d=-x; out.x=0; out.z=z; out.y=0; out.h=0; return out; }
}
const road = new FlatRoad();
function run(id, v0, inp, n) {
  const car = new CarPhysics(id);
  car.resetOnRoad(road.frameAt(20, {}), 0);
  car.vx = 0; car.vz = v0;
  car.step(1/60, {throttle:0,brake:0,hand:0,steer:0}, road, 20);
  for (let i = 0; i < n; i++) {
    const t = i/60;
    car.step(1/60, typeof inp === "function" ? inp(t) : inp, road, car.s);
    if (i % 6 === 0) console.log(t.toFixed(2), "vL", car.vLong.toFixed(2), "vT", car.vLat.toFixed(2), "om", car.omega.toFixed(2), "beta", car.beta.toFixed(3), "delta", car.steer.toFixed(3), "lock", car.steerLimit.toFixed(3), "ay", car.ay.toFixed(2), "ax", car.ax.toFixed(2), "aF", car.alphaF.toFixed(3), "aR", car.alphaR.toFixed(3), "awd", car.awd.toFixed(2), "g", car.gear, "cmd", car.telemetry.omegaCmd?.toFixed(2));
  }
}
console.log("--- R34 step steer 22 m/s, steer .7, thr .35");
run("r34", 22, (t) => ({ throttle: 0.35, brake: 0, hand: 0, steer: t > 0.2 ? 0.7 : 0 }), 120);
console.log("--- AE86 handbrake entry 16 m/s");
run("ae86", 16, { throttle: 0.2, brake: 0, hand: 1, steer: 1 }, 42);
