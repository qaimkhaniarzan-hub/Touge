// Fully synthesised engine / tyre / wind / rain bed + optional soundtrack element.
import { clamp } from './glb.js';

export class GameAudio {
  constructor() {
    this.ctx = null; this.started = false;
    this.volume = 0.62; this.muted = false; this.synthOn = true;
    this.ready = false;
    this.musicEl = null; this.musicSrcNode = null; this.musicTitle = '';
    this.levels = { engine: 0, screech: 0, wind: 0 };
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
      this.musicBus = ctx.createGain(); this.musicBus.gain.value = 1; this.musicBus.connect(master);

      // ---- white noise buffer (2.1s)
      const len = Math.floor(ctx.sampleRate * 2.1);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let seed = 12345;
      for (let i = 0; i < len; i++) { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; d[i] = ((seed >>> 9) & 0x7fff) / 16384 - 1; }
      this.noiseBuf = buf;
      const mkNoise = () => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(); return s; };

      // ---- synth bus
      this.synthBus = ctx.createGain(); this.synthBus.gain.value = 1; this.synthBus.connect(master);

      // engine
      const engIn = ctx.createGain(); engIn.gain.value = 0.55;
      const shaper = ctx.createWaveShaper();
      const curve = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * 2.3) * 0.86; }
      shaper.curve = curve; shaper.oversample = '2x';
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 0.9;
      const engOut = this.engOut = ctx.createGain(); engOut.gain.value = 0.0001;
      engIn.connect(shaper); shaper.connect(lp); lp.connect(engOut); engOut.connect(this.synthBus);
      this.engFilter = lp;
      this.oscs = [];
      const mkOsc = (type, mult, gain) => {
        const o = ctx.createOscillator(); o.type = type; o.frequency.value = 60 * mult;
        const g = ctx.createGain(); g.gain.value = gain;
        o.connect(g); g.connect(engIn); o.start();
        this.oscs.push({ o, mult, g, base: gain });
        return o;
      };
      mkOsc('sawtooth', 1.0, 0.42);
      mkOsc('square', 0.5, 0.34);
      mkOsc('sawtooth', 2.0, 0.16);
      mkOsc('triangle', 0.25, 0.42);
      // exhaust rasp noise
      const exhN = mkNoise(); const exhBp = ctx.createBiquadFilter(); exhBp.type = 'bandpass'; exhBp.frequency.value = 150; exhBp.Q.value = 0.8;
      const exhG = ctx.createGain(); exhG.gain.value = 0.35;
      exhN.connect(exhBp); exhBp.connect(exhG); exhG.connect(engIn);
      this.exhBp = exhBp;

      // tyre screech
      const scN = mkNoise(); const scBp = ctx.createBiquadFilter(); scBp.type = 'bandpass'; scBp.frequency.value = 1250; scBp.Q.value = 1.6;
      const scHp = ctx.createBiquadFilter(); scHp.type = 'peaking'; scHp.frequency.value = 2300; scHp.gain.value = 5; scHp.Q.value = 1.2;
      const scG = this.scG = ctx.createGain(); scG.gain.value = 0.0001;
      scN.connect(scBp); scBp.connect(scHp); scHp.connect(scG); scG.connect(this.synthBus);
      this.scBp = scBp;
      // wind
      const wN = mkNoise(); const wLp = ctx.createBiquadFilter(); wLp.type = 'lowpass'; wLp.frequency.value = 420; wLp.Q.value = 0.4;
      const wG = this.wG = ctx.createGain(); wG.gain.value = 0.0001;
      wN.connect(wLp); wLp.connect(wG); wG.connect(this.synthBus);
      // rain bed
      const rN = mkNoise(); const rHp = ctx.createBiquadFilter(); rHp.type = 'highpass'; rHp.frequency.value = 1800;
      const rLp = ctx.createBiquadFilter(); rLp.type = 'lowpass'; rLp.frequency.value = 6800;
      const rG = this.rG = ctx.createGain(); rG.gain.value = 0.05;
      rN.connect(rHp); rHp.connect(rLp); rLp.connect(rG); rG.connect(this.synthBus);
      // wheel spray
      const sN = mkNoise(); const sBp = ctx.createBiquadFilter(); sBp.type = 'bandpass'; sBp.frequency.value = 950; sBp.Q.value = 0.6;
      const sG = this.sG = ctx.createGain(); sG.gain.value = 0.0001;
      sN.connect(sBp); sBp.connect(sG); sG.connect(this.synthBus);

      this.ready = true;
      return true;
    } catch (e) { console.warn('audio init failed', e); return false; }
  }

  start() {
    if (!this.ensure()) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.started = true;
  }

  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
  }
  setMuted(m) {
    this.muted = !!m;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
  }
  setSynth(on) {
    this.synthOn = !!on;
    if (this.synthBus) this.synthBus.gain.setTargetAtTime(this.synthOn ? 1 : 0, this.ctx.currentTime, 0.05);
  }

  update(s, dt) {
    if (!this.ready || !this.started || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const rpm = clamp(s.rpm || 900, 700, 8600);
    const thr = clamp(s.throttle || 0, 0, 1);
    const speed = clamp(s.speed || 0, 0, 80);
    const slip = clamp(s.slip || 0, 0, 1.4);
    const f = rpm / 30;
    const wob = 1 + Math.sin(t * 7.0) * 0.004;
    for (const o of this.oscs) o.o.frequency.setTargetAtTime(f * o.mult * wob, t, 0.035);
    const engGain = 0.055 + thr * 0.085 + (rpm / 8200) * 0.06 + Math.min(0.05, slip * 0.05);
    this.engOut.gain.setTargetAtTime(engGain * (s.reverse ? 0.8 : 1), t, 0.045);
    this.engFilter.frequency.setTargetAtTime(420 + rpm * 0.36 + thr * 1500 + slip * 600, t, 0.05);
    this.exhBp.frequency.setTargetAtTime(120 + rpm * 0.045, t, 0.06);
    // tyre screech swells with slide speed and wheelspin
    const scr = clamp(slip, 0, 1.25);
    this.scG.gain.setTargetAtTime(scr * 0.16 * (0.7 + 0.3 * Math.sin(t * 31.0) * 0.2 + 0.15), t, 0.05);
    this.scBp.frequency.setTargetAtTime(1050 + speed * 22 + scr * 420, t, 0.08);
    // wind and wet-road sizzle
    this.wG.gain.setTargetAtTime(clamp(speed / 42, 0, 1.2) * 0.11, t, 0.08);
    this.sG.gain.setTargetAtTime(clamp(speed / 30, 0, 1.1) * 0.075 + scr * 0.04, t, 0.06);
    this.levels = { engine: engGain, screech: scr, wind: speed };
  }

  // ---------------- soundtrack element
  _ensureMusicBus() {
    this.ensure();
    this.musicEl = new Audio();
    this.musicEl.loop = true; this.musicEl.preload = 'auto';
    this.musicEl.crossOrigin = 'anonymous';
    this.musicEl.addEventListener('error', () => { if (this.onMusicError) this.onMusicError('Unable to load that audio source'); });
    try {
      this.musicSrcNode = this.ctx.createMediaElementSource(this.musicEl);
      this.musicSrcNode.connect(this.musicBus);
    } catch (e) { /* fall back to direct element output */ }
  }
  _setMusicSrc(src) {
    if (!this.musicEl) this._ensureMusicBus();
    this.musicEl.src = src; this.musicEl.load();
  }
  loadMusicFile(file) {
    if (!file) return;
    this._setMusicSrc(URL.createObjectURL(file));
    this.musicTitle = file.name; this.musicEl.play().catch(() => {});
  }
  loadMusicUrl(url) {
    this._setMusicSrc(url);
    this.musicTitle = url.split('/').pop() || url; this.musicEl.play().catch(() => {});
  }
  playMusic() { if (this.musicEl && this.musicEl.src) this.musicEl.play().catch(() => {}); }
  pauseMusic() { if (this.musicEl) this.musicEl.pause(); }
  stopMusic() { if (this.musicEl) { this.musicEl.pause(); this.musicEl.removeAttribute('src'); this.musicEl.load(); this.musicTitle = ''; } }
}
