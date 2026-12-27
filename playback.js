'use strict';

// The Release host sends attachments. Serve phones an inline MP4 on the Pages origin.
const mobilePlayback = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const originalFilms = 'https://github.com/asen200586-arch/alaric-portfolio/releases/download/media-v1/';

function resetPlayback(v) {
  clearTimeout(v.guard);
  v.onloadedmetadata = v.onerror = v.onplaying = null;
  v.playRequest = null;
}

function playMedia(v, key, at, failed, playing, reload = false) {
  resetPlayback(v);
  const request = v.playRequest = {};
  const active = () => v.isConnected && v.playRequest === request;
  const direct = 'mobile/' + key + '.mp4';
  const original = originalFilms + key + '.mp4';
  const target = at ?? (reload ? v.currentTime : null);
  function select(src) {
    clearTimeout(v.guard);
    const current = () => active() && v.getAttribute('src') === src;
    const onError = () => {
      if (!current()) return;
      clearTimeout(v.guard);
      if (src === original && v.currentTime === 0) return select(direct);
      failed();
    };
    v.controls = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.onerror = onError;
    v.onplaying = () => {
      if (!current()) return;
      clearTimeout(v.guard);
      playing();
    };
    if (reload || v.error || v.getAttribute('src') !== src) {
      v.src = src;
      v.load();
    }
    if (target != null) {
      const seek = () => { if (current()) v.currentTime = target; };
      if (v.readyState >= 1) seek();
      else v.onloadedmetadata = seek;
    }
    v.guard = setTimeout(() => {
      if (current() && v.readyState < 2) onError();
    }, 30000);
    // Keep play inside the original tap on iOS, even when the seek needs metadata.
    v.play().catch(e => {
      if (current() && e.name !== 'AbortError') onError();
    });
  }
  select(mobilePlayback || v.getAttribute('src') === direct ? direct : original);
}
