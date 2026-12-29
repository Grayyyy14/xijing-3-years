(function (global) {
  let audioCtx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function tone(freq, duration, type, gainVal, delay) {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal || 0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  const Sound = {
    setEnabled(flag) {
      enabled = !!flag;
    },
    isEnabled() {
      return enabled;
    },
    swipe(side) {
      tone(side === 'right' ? 520 : 380, 0.09, 'triangle', 0.05);
      tone(side === 'right' ? 660 : 320, 0.1, 'sine', 0.04, 0.04);
    },
    msgPop() {
      tone(780, 0.07, 'sine', 0.035);
      tone(1040, 0.09, 'sine', 0.03, 0.045);
    },
    qteAlert() {
      tone(880, 0.08, 'square', 0.045);
      tone(660, 0.08, 'square', 0.045, 0.1);
      tone(880, 0.1, 'square', 0.045, 0.2);
    },
    qteWin() {
      tone(523, 0.09, 'triangle', 0.06);
      tone(659, 0.09, 'triangle', 0.06, 0.08);
      tone(784, 0.16, 'triangle', 0.07, 0.16);
    },
    qteFail() {
      tone(240, 0.14, 'sawtooth', 0.05);
      tone(180, 0.22, 'sawtooth', 0.05, 0.12);
    },
    achievement() {
      tone(587, 0.1, 'sine', 0.06);
      tone(784, 0.1, 'sine', 0.06, 0.09);
      tone(1046, 0.22, 'sine', 0.07, 0.18);
    }
  };

  global.XIJING = global.XIJING || {};
  global.XIJING.Sound = Sound;
})(window);
