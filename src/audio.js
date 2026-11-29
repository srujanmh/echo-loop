// AudioManager: all sounds are synthesised with Web Audio (no audio files).
EL.Audio = (() => {
  let ctx = null, muted = false, musicTimer = null;
  const ac = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ctx && ctx.state === 'suspended') ctx.resume(); return ctx; };
  function tone(f, d, type = 'square', vol = 0.06, slide = 0, delay = 0) {
    const c = ac(); if (!c || muted) return; const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.02);
  }
  const sfx = {
    jump: () => tone(300, 0.12, 'square', 0.05, 320), land: () => tone(120, 0.06, 'triangle', 0.05),
    plate: () => { tone(520, 0.08, 'sine', 0.07); tone(780, 0.1, 'sine', 0.06, 0, 0.07); }, plateOff: () => tone(300, 0.1, 'sine', 0.05, -120),
    door: () => tone(180, 0.25, 'sawtooth', 0.04, 200), rewind: () => { tone(900, 0.4, 'sawtooth', 0.05, -700); tone(500, 0.4, 'triangle', 0.05, -300, 0.05); },
    die: () => tone(260, 0.4, 'sawtooth', 0.07, -220), shard: () => { tone(880, 0.07, 'sine', 0.07); tone(1320, 0.12, 'sine', 0.06, 0, 0.06); },
    win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'triangle', 0.07, 0, i * 0.1)), ui: () => tone(660, 0.05, 'square', 0.04)
  };
  const bass = [55, 55, 65.4, 49], lead = [0, 440, 0, 523, 0, 392, 0, 330];
  function music(on) {
    clearInterval(musicTimer); musicTimer = null; if (!on) return; let i = 0;
    musicTimer = setInterval(() => { if (muted) return; tone(bass[(i >> 2) % 4], 0.3, 'triangle', 0.05); if (lead[i % 8]) tone(lead[i % 8], 0.12, 'sine', 0.025); i++; }, 280);
  }
  return { sfx, music, unlock: ac, toggleMute() { muted = !muted; return muted; }, get muted() { return muted; } };
})();
