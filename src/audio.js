import { clamp } from './glb.js';

export class GameAudio {
  constructor() {
    this.ctx = null; this.started = false;
    this.volume = 0.62; this.muted = false;
    this.ready = false;
    this.levels = { engine: 0, screech: 0, wind: 0 };
    this.rain = new Audio('assets/audio/ambient-rain.mp3');
    this.rain.loop = true; this.rain.preload = 'none'; this.rain.volume = 0.3;
    this.brakeGain = null; this.brakeNodes = null;
  }

  ensure() {
    if (this.ctx) return true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      const ctx = this.ctx = new AC();
      const master = this.master = ctx.createGain();
      master.gain.value = this.volume;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 4; comp.attack.value = 0.006; comp.release.value = 0.22;
      master.connect(comp); comp.connect(ctx.destination);

      const len = Math.floor(ctx.sampleRate * 2.1);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let seed = 12345;
      for (let i = 0; i < len; i++) { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; d[i] = ((seed >>> 9) & 0x7fff) / 16384 - 1; }
      this.noiseBuf = buf;
      const mkNoise = () => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(); return s; };

      this.synthBus = ctx.createGain(); this.synthBus.gain.value = 1; this.synthBus.connect(master);

      this.loadEngine();

      const scN = mkNoise(); const scBp = ctx.createBiquadFilter(); scBp.type = 'bandpass'; scBp.frequency.value = 1250; scBp.Q.value = 1.6;
      const scHp = ctx.createBiquadFilter(); scHp.type = 'peaking'; scHp.frequency.value = 2300; scHp.gain.value = 5; scHp.Q.value = 1.2;
      const scG = this.scG = ctx.createGain(); scG.gain.value = 0.0001;
      scN.connect(scBp); scBp.connect(scHp); scHp.connect(scG); scG.connect(this.synthBus);
      this.scBp = scBp;

      const wN = mkNoise(); const wLp = ctx.createBiquadFilter(); wLp.type = 'lowpass'; wLp.frequency.value = 420; wLp.Q.value = 0.4;
      const wG = this.wG = ctx.createGain(); wG.gain.value = 0.0001;
      wN.connect(wLp); wLp.connect(wG); wG.connect(this.synthBus);

      const sN = mkNoise(); const sBp = ctx.createBiquadFilter(); sBp.type = 'bandpass'; sBp.frequency.value = 950; sBp.Q.value = 0.6;
      const sG = this.sG = ctx.createGain(); sG.gain.value = 0.0001;
      sN.connect(sBp); sBp.connect(sG); sG.connect(this.synthBus);

      this.buildBrake();
      this.ready = true;
      return true;
    } catch (e) { console.warn('audio init failed', e); return false; }
  }

  engineParams(cylinders) {
    return {
      cylinderCount: cylinders,
      intakeWaveguideLength: 100,
      exhaustWaveguideLength: 100,
      extractorWaveguideLength: 100,
      intakeOpenReflectionFactor: 0.01,
      intakeClosedReflectionFactor: 0.95,
      exhaustOpenReflectionFactor: 0.01,
      exhaustClosedReflectionFactor: 0.95,
      ignitionTime: 0.016,
      straightPipeWaveguideLength: 128,
      straightPipeReflectionFactor: 0.01,
      mufflerElementsLength: [10, 15, 20, 25],
      action: 0.1,
      outletWaveguideLength: 5,
      outletReflectionFactor: 0.01,
    };
  }

  loadEngine() {
    const ctx = this.ctx;
    if (this.engineLoading || this.engineNode || !ctx.audioWorklet || !ctx.audioWorklet.addModule) return;
    this.engineLoading = true;
    ctx.audioWorklet.addModule('assets/audio/engine-worklet.js?v=2').then(() => {
      const cfg = this.engineParams(4);
      const node = new AudioWorkletNode(ctx, 'engine-sound-processor', {
        numberOfInputs: 0, numberOfOutputs: 4, outputChannelCount: [1, 1, 1, 1],
        processorOptions: { ...cfg, cylinders: cfg.cylinderCount },
      });
      const gi = ctx.createGain(); gi.gain.value = 0.02;
      const gb = ctx.createGain(); gb.gain.value = 0.042;
      const go = ctx.createGain(); go.gain.value = 0.04;
      const gr = ctx.createGain(); gr.gain.value = 0.105;
      const out = ctx.createGain(); out.gain.value = 1.0;
      const inLp = ctx.createBiquadFilter(); inLp.type = 'lowpass'; inLp.frequency.value = 4800; inLp.Q.value = 0.6;
      const raspHp = ctx.createBiquadFilter(); raspHp.type = 'highpass'; raspHp.frequency.value = 55; raspHp.Q.value = 0.7;
      const raspPk = ctx.createBiquadFilter(); raspPk.type = 'peaking'; raspPk.frequency.value = 520; raspPk.Q.value = 0.7; raspPk.gain.value = 4.5;
      const raspLp = ctx.createBiquadFilter(); raspLp.type = 'lowpass'; raspLp.frequency.value = 4600; raspLp.Q.value = 0.6;
      node.connect(gi, 0); node.connect(gb, 1); node.connect(go, 2); node.connect(gr, 3);
      gi.connect(inLp); inLp.connect(out);
      gb.connect(out);
      go.connect(out);
      gr.connect(raspHp); raspHp.connect(raspPk); raspPk.connect(raspLp); raspLp.connect(out);
      out.connect(this.synthBus);
      this.engineNode = node; this.engineOut = out;
      this.engineGains = { intake: gi, block: gb, outlet: go, rasp: gr };
      this.engineRpmParam = node.parameters.get('rpm');
      this.engineThrottleParam = node.parameters.get('throttle');
      if (this.engineRpmParam) this.engineRpmParam.value = 900;
      if (this.engineThrottleParam) this.engineThrottleParam.value = 0;
      this.engineCyl = 4;
      this.engineLoading = false;
    }).catch(() => { this.engineLoading = false; });
  }

  buildBrake() {
    const ctx = this.ctx;
    const out = this.brakeGain = ctx.createGain(); out.gain.value = 0.0001; out.connect(this.synthBus);
    const pre = ctx.createGain(); pre.gain.value = 1;
    const am = ctx.createGain(); am.gain.value = 0.62;
    pre.connect(am); am.connect(out);

    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 1380;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 2070;
    const g1 = ctx.createGain(); g1.gain.value = 0.5;
    const g2 = ctx.createGain(); g2.gain.value = 0.2;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1760; bp.Q.value = 1.5;
    const tone = ctx.createGain(); tone.gain.value = 0.55;
    o1.connect(g1); g1.connect(bp); o2.connect(g2); g2.connect(bp); bp.connect(tone); tone.connect(pre);

    const n = ctx.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true;
    const nbp = ctx.createBiquadFilter(); nbp.type = 'bandpass'; nbp.frequency.value = 2620; nbp.Q.value = 18;
    const ng = ctx.createGain(); ng.gain.value = 0.55;
    n.connect(nbp); nbp.connect(ng); ng.connect(pre);

    const lfo = ctx.createOscillator(); lfo.type = 'sawtooth'; lfo.frequency.value = 34;
    const lfoG = ctx.createGain(); lfoG.gain.value = 0.38;
    lfo.connect(lfoG); lfoG.connect(am.gain);

    o1.start(); o2.start(); n.start(); lfo.start();
    this.brakeNodes = { o1, o2, bp, nbp, lfo, am, pre };
  }

  syncRain() {
    const r = this.rain;
    if (!r) return;
    if (this.started && !this.muted) {
      if (r.paused) { const p = r.play(); if (p && p.catch) p.catch(() => {}); }
    } else if (!r.paused) r.pause();
  }

  start() {
    if (!this.ensure()) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.started = true;
    this.syncRain();
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
    if (this.muted && this.brakeGain) this.brakeGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.03);
    this.syncRain();
  }

  update(s, dt) {
    if (!this.ready || !this.started || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const rpm = clamp(s.rpm || 900, 700, 8600);
    const thr = clamp(s.throttle || 0, 0, 1);
    const speed = clamp(s.speed || 0, 0, 80);
    const slip = clamp(s.slip || 0, 0, 1.4);
    if (this.engineNode) {
      const cyl = s.car === 'r34' ? 6 : 4;
      if (this.engineCyl !== cyl) {
        this.engineCyl = cyl;
        this.engineNode.port.postMessage(this.engineParams(cyl));
      }
      if (this.engineRpmParam) this.engineRpmParam.setTargetAtTime(rpm, t, 0.03);
      if (this.engineThrottleParam) this.engineThrottleParam.setTargetAtTime(thr, t, 0.03);
      if (this.engineOut) this.engineOut.gain.setTargetAtTime((s.reverse ? 0.75 : 1) * (0.72 + thr * 0.18 + (rpm / 8600) * 0.16), t, 0.05);
      if (this.engineGains) this.engineGains.outlet.gain.setTargetAtTime(cyl === 6 ? 0.03 : 0.04, t, 0.05);
    }

    const scr = clamp(slip, 0, 1.25);
    this.scG.gain.setTargetAtTime(scr * 0.16 * (0.7 + 0.3 * Math.sin(t * 31.0) * 0.2 + 0.15), t, 0.05);
    this.scBp.frequency.setTargetAtTime(1050 + speed * 22 + scr * 420, t, 0.08);

    this.wG.gain.setTargetAtTime(clamp(speed / 42, 0, 1.2) * 0.11, t, 0.08);
    this.sG.gain.setTargetAtTime(clamp(speed / 30, 0, 1.1) * 0.075 + scr * 0.04, t, 0.06);
    if (this.brakeGain && this.brakeNodes) {
      const brk = s.reverse ? 0 : clamp(s.brake || 0, 0, 1);
      const amt = brk * clamp(speed / 1.5, 0, 1);
      const bn = this.brakeNodes;
      const f = 1220 + Math.min(speed, 34) * 13;
      bn.o1.frequency.setTargetAtTime(f, t, 0.04);
      bn.o2.frequency.setTargetAtTime(f * 1.5, t, 0.04);
      bn.bp.frequency.setTargetAtTime(f * 1.28, t, 0.05);
      bn.nbp.frequency.setTargetAtTime(f * 1.9, t, 0.05);
      bn.lfo.frequency.setTargetAtTime(18 + speed * 1.1, t, 0.06);
      this.brakeGain.gain.setTargetAtTime(amt > 0.02 ? 0.0001 + amt * 0.2 : 0.0001, t, amt > 0.02 ? 0.03 : 0.06);
    }
    this.levels = { engine: this.engineOut ? +this.engineOut.gain.value.toFixed(2) : 0, screech: scr, wind: speed };
  }
}
