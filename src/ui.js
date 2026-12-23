const $ = (id) => document.getElementById(id);

function pad(n, w) { return String(Math.floor(n)).padStart(w, '0'); }

export function formatRunTime(t) {
  t = Math.max(0, t);
  const m = Math.floor(t / 60), s = Math.floor(t % 60), c = Math.floor((t * 100) % 100);
  return `${pad(m, 2)}:${pad(s, 2)}:${pad(c, 2)}`;
}

export class UI {
  constructor() {
    this.el = {};
    for (const id of ['hud', 'rpmBars', 'gearHud', 'speedHud', 'rpmHud', 'timeHud', 'totalScoreHud', 'runFill', 'resetBtn',
      'centerMessage', 'centerTitle', 'centerSub', 'toast', 'startScreen', 'resultsScreen', 'loadingScreen', 'loadStatus',
      'startBtn', 'restartBtn', 'garagePanel', 'garageShade', 'garageClose', 'garageResetBtn', 'garageMuteBtn', 'garageCarStatus',
      'garageAudioStatus', 'carFileBtn', 'carResetBtn', 'carFileInput', 'audioFileBtn', 'audioSynthBtn', 'audioFileInput',
      'audioUrlInput', 'audioUrlBtn', 'musicPlayBtn', 'musicPauseBtn', 'volumeSlider', 'volumeValue', 'synthToggle',
      'resultsGarageBtn', 'dropOverlay', 'crashFlash', 'grain', 'vignette', 'titleBackdrop', 'finalScore', 'finalBest', 'finalTime', 'finalSpeed']) {
      this.el[id] = $(id);
    }
    // rpm ladder
    const bars = this.el.rpmBars;
    this.bars = [];
    const N = 20;
    if (bars) {
      bars.innerHTML = '';
      for (let i = 0; i < N; i++) {
        const b = document.createElement('i');
        if (i >= 13) b.classList.add('red');
        bars.appendChild(b); this.bars.push(b);
      }
    }
    this.N = N;
    this._last = { rpmLit: -1, gear: '', speed: '', rpm: '', time: '', score: '', runFill: -1 };
    this._msgTimer = 0; this._toastTimer = 0;
    // hide DOM overlays that duplicate the in-engine lens grade
    if (this.el.grain) this.el.grain.style.display = 'none';
    if (this.el.vignette) this.el.vignette.style.display = 'none';
    // title parallax
    window.addEventListener('pointermove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      if (this.el.titleBackdrop) this.el.titleBackdrop.style.setProperty('--title-x', x.toFixed(3));
    }, { passive: true });
  }

  setLoading(text) { if (this.el.loadStatus) this.el.loadStatus.textContent = text; }

  showHud(on) {
    if (!this.el.hud) return;
    this.el.hud.classList.toggle('is-hidden', !on);
    this.el.hud.setAttribute('aria-hidden', on ? 'false' : 'true');
  }

  setTitleMode(on) {
    document.body.classList.toggle('title-mode', on);
    if (this.el.titleBackdrop) this.el.titleBackdrop.style.opacity = on ? '' : '0';
  }

  showScreen(name, on) {
    const el = this.el[name];
    if (el) el.classList.toggle('is-hidden', !on);
  }

  _setRpm(rpm, throttle) {
    const lit = Math.round(Math.min(1, Math.max(0, (rpm - 800) / 7600)) * this.N);
    const litN = Math.max(0, Math.min(this.N, lit));
    if (litN === this._last.rpmLit) return;
    const prev = this._last.rpmLit; this._last.rpmLit = litN;
    for (let i = 0; i < this.N; i++) {
      // limit flash near redline
      this.bars[i].classList.toggle('on', i < litN);
    }
  }

  updateHud(s) {
    if (!this.el.hud) return;
    this._setRpm(s.rpm, s.throttle);
    const g = s.reverse ? 'R' : String(s.gear);
    if (g !== this._last.gear) { this._last.gear = g; this.el.gearHud.textContent = g; }
    const spd = pad(Math.round(Math.abs(s.kmh) * 1.0), 3);
    if (spd !== this._last.speed) { this._last.speed = spd; this.el.speedHud.textContent = spd; }
    const rpmTxt = pad(Math.round(s.rpm), 4);
    if (rpmTxt !== this._last.rpm) { this._last.rpm = rpmTxt; this.el.rpmHud.textContent = rpmTxt; }
    const tm = formatRunTime(s.time);
    if (tm !== this._last.time) { this._last.time = tm; this.el.timeHud.textContent = tm; }
    const sc = String(Math.round(s.score));
    if (sc !== this._last.score) { this._last.score = sc; this.el.totalScoreHud.textContent = sc; }
    const fill = Math.round(Math.min(1, Math.max(0, s.runFill)) * 100) / 100;
    if (fill !== this._last.runFill) {
      this._last.runFill = fill;
      this.el.runFill.style.transform = `scaleX(${fill})`;
    }
  }

  showMessage(title, sub = '', kind = '', duration = 1.8) {
    const m = this.el.centerMessage; if (!m) return;
    this.el.centerTitle.textContent = title;
    this.el.centerSub.textContent = sub;
    m.className = 'show ' + kind;
    clearTimeout(this._msgTimer);
    this._msgTimer = setTimeout(() => { m.className = kind; }, duration * 1000);
  }

  toast(text, gold = false, duration = 2.2) {
    const t = this.el.toast; if (!t) return;
    t.textContent = text;
    t.className = 'show' + (gold ? ' gold' : '');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { t.className = gold ? 'gold' : ''; }, duration * 1000);
  }

  flash(strength = 1) {
    const f = this.el.crashFlash; if (!f) return;
    f.style.transition = 'none'; f.style.opacity = String(Math.min(0.85, 0.5 * strength));
    requestAnimationFrame(() => { f.style.transition = 'opacity 0.45s ease-out'; f.style.opacity = '0'; });
  }

  openGarage(on) {
    if (this.el.garagePanel) {
      this.el.garagePanel.classList.toggle('open', on);
      this.el.garagePanel.setAttribute('aria-hidden', on ? 'false' : 'true');
    }
    if (this.el.garageShade) this.el.garageShade.classList.toggle('open', on);
  }

  showResults(data) {
    if (!this.el.resultsScreen) return;
    this.el.finalScore.textContent = String(Math.round(data.score));
    this.el.finalBest.textContent = String(Math.round(data.best));
    this.el.finalTime.textContent = formatRunTime(data.time).replace(/:/g, '.');
    this.el.finalSpeed.textContent = String(Math.round(data.topSpeed));
    this.showScreen('resultsScreen', true);
  }
}
