/* Web Audio API-ით გენერირებული სასიამოვნო ხმოვანი ეფექტები */
const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function getContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.14, type = 'sine', volume = 0.1) {
    if (!enabled) return;
    const audioCtx = getContext();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration + 0.02);
  }

  function playClick() {
    playTone(540, 0.07, 'sine', 0.08);
  }

  function playChime() {
    playTone(783.99, 0.35, 'triangle', 0.1);
    setTimeout(() => playTone(1046.5, 0.45, 'sine', 0.08), 90);
  }

  function playClockTick(step = 0) {
    playTone(660 + (step % 2) * 80, 0.08, 'triangle', 0.07);
  }

  function playSuccess() {
    playTone(523.25, 0.14, 'triangle', 0.11);
    setTimeout(() => playTone(659.25, 0.14, 'triangle', 0.11), 100);
    setTimeout(() => playTone(783.99, 0.2, 'triangle', 0.12), 200);
    setTimeout(() => playTone(1046.5, 0.32, 'sine', 0.11), 310);
  }

  function playGentleError() {
    playTone(260, 0.16, 'triangle', 0.09);
    setTimeout(() => playTone(220, 0.22, 'triangle', 0.08), 110);
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) playClick();
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  return {
    playClick,
    playChime,
    playClockTick,
    playSuccess,
    playGentleError,
    playTone,
    toggle,
    isEnabled
  };
})();
