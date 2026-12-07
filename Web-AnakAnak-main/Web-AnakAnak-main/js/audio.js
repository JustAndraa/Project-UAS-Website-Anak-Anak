/* ==========================================================================
   Taman Pintar - Audio & Sound Effects (Web Audio API)
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'taman_pintar_muted';
  let audioCtx = null;

  function getContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function isMuted() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  function setMuted(muted) {
    try {
      localStorage.setItem(STORAGE_KEY, String(muted));
    } catch (e) {
      // Abaikan jika storage diblokir
    }
    updateSoundButtons();
  }

  function playTone(freq, duration, type, startTimeOffset, volume) {
    if (isMuted()) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + (startTimeOffset || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const vol = volume || 0.18;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop() {
    if (isMuted()) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.08);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playCorrect() {
    // Nada ceria C5 - E5 - G5 - C6
    playTone(523.25, 0.12, 'triangle', 0, 0.2);
    playTone(659.25, 0.12, 'triangle', 0.09, 0.2);
    playTone(783.99, 0.14, 'triangle', 0.18, 0.22);
    playTone(1046.5, 0.26, 'triangle', 0.28, 0.24);
  }

  function playWrong() {
    // Nada lembut saat salah (tidak galak)
    playTone(260, 0.14, 'sine', 0, 0.16);
    playTone(210, 0.2, 'sine', 0.11, 0.16);
  }

  function playSparkle() {
    playTone(659.25, 0.1, 'sine', 0, 0.15);
    playTone(880, 0.12, 'sine', 0.08, 0.16);
    playTone(1174.66, 0.22, 'sine', 0.16, 0.18);
  }

  function updateSoundButtons() {
    const muted = isMuted();
    document.querySelectorAll('[data-sound-toggle]').forEach((btn) => {
      btn.textContent = muted ? '🔇' : '🔊';
      btn.setAttribute('aria-label', muted ? 'Nyalakan Suara' : 'Matikan Suara');
      btn.setAttribute('title', muted ? 'Nyalakan Suara' : 'Matikan Suara');
      btn.classList.toggle('is-muted', muted);
    });
  }

  function toggleMute() {
    const nextMuted = !isMuted();
    setMuted(nextMuted);
    if (!nextMuted) {
      playPop();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateSoundButtons();
    document.querySelectorAll('[data-sound-toggle]').forEach((btn) => {
      btn.addEventListener('click', toggleMute);
    });
  });

  window.TamanAudio = {
    isMuted,
    setMuted,
    toggleMute,
    playPop,
    playCorrect,
    playWrong,
    playSparkle,
  };
})();
