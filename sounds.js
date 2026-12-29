// sounds.js — Web Audio API sound tracks & SFX for Grade 8 Tamil Portal
const PortalAudio = (() => {
  let ctx = null;
  let sfxEnabled = true;
  let bgmTimer = null;
  let bgmStep = 0;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
    if (!sfxEnabled) return;
    const ac = ensureCtx();
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const tracks = {
    click: () => tone(520, 0.08, 'triangle', 0.06),
    login: () => {
      tone(523.25, 0.12, 'triangle', 0.08, 0);
      tone(659.25, 0.12, 'triangle', 0.08, 0.1);
      tone(783.99, 0.22, 'triangle', 0.09, 0.2);
    },
    success: () => {
      tone(587.33, 0.1, 'sine', 0.08, 0);
      tone(880, 0.22, 'sine', 0.09, 0.1);
    },
    rankup: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.16, 'triangle', 0.09, i * 0.1));
    },
    error: () => {
      tone(220, 0.16, 'sawtooth', 0.07, 0);
      tone(165, 0.22, 'sawtooth', 0.07, 0.14);
    },
    // Activity-specific tracks
    L1_Party_Speedrun: () => {
      [659.25, 783.99, 987.77].forEach((f, i) => tone(f, 0.09, 'square', 0.045, i * 0.07));
    },
    L1_Future_Boss: () => {
      tone(146.83, 0.18, 'sawtooth', 0.07, 0);
      tone(293.66, 0.16, 'square', 0.05, 0.12);
    },
    L2_Rescue_Order: () => {
      [440, 554.37, 659.25].forEach((f, i) => tone(f, 0.12, 'sine', 0.07, i * 0.09));
    },
    L2_Loot_Hunt: () => {
      tone(987.77, 0.09, 'sine', 0.07, 0);
      tone(1318.5, 0.18, 'sine', 0.07, 0.08);
    },
    L2_Inbox_Quest: () => {
      tone(698.46, 0.1, 'triangle', 0.07, 0);
      tone(587.33, 0.14, 'triangle', 0.07, 0.1);
    }
  };

  function play(name) {
    if (tracks[name]) tracks[name]();
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    return sfxEnabled;
  }

  function startBgm() {
    if (bgmTimer) return;
    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 392.0];
    bgmTimer = setInterval(() => {
      if (!sfxEnabled) return;
      const ac = ensureCtx();
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[bgmStep % notes.length], now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.45);
      bgmStep++;
    }, 520);
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function toggleBgm() {
    if (bgmTimer) {
      stopBgm();
      return false;
    }
    startBgm();
    return true;
  }

  return { play, toggleSfx, startBgm, stopBgm, toggleBgm };
})();
