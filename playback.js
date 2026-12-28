'use strict';

const mobilePlayback = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const pagesOwner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)?.[1] || 'Alaric-Wu';
const originalFilms = 'https://github.com/' + pagesOwner + '/alaric-portfolio/releases/download/media-v1/';

function updateQualityLabel(v) {
  if (!v.qualityButton) return;
  v.qualityButton.textContent = v.original ? tr('切换流畅|Switch to smooth') : tr('切换原画|Play original');
}

// Only prepare the selected clip. Native preload retains the same connection and buffer on tap.
function preparePlayer(v, key) {
  if (v.dataset.clip) return updateQualityLabel(v);
  v.dataset.clip = key;
  const feature = v.closest('.filmPlayer');
  const net = navigator.connection;
  if (!feature && !net?.saveData && !/2g/.test(net?.effectiveType || '')) {
    v.preload = 'metadata';
    v.src = 'mobile/' + key + '.mp4';
    const play = v.parentElement.querySelector('.playFilm');
    play.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && !v.controls) v.preload = 'auto';
    }, {once:true});
  }
  if (mobilePlayback) return;
  const button = v.qualityButton = document.createElement('button');
  button.className = 'qualitySwitch';
  button.type = 'button';
  updateQualityLabel(v);
  if (feature) feature.querySelector('[data-fold]').before(button);
  else v.parentElement.append(button);
  button.onclick = () => {
    const at = v.ended ? 0 : v.currentTime || v.pendingSeek || 0;
    v.original = !v.original;
    if (!feature) return start(key, at);
    const message = feature.querySelector('p');
    playMedia(v, key, at, () => {
      message.textContent = tr('播放失败，请重新选择镜头。|Please select the shot again.');
      message.hidden = false;
    }, () => {message.hidden = true});
  };
}

function resetPlayback(v) {
  clearTimeout(v.guard);
  v.onloadedmetadata = v.onerror = v.onplaying = v.onwaiting = v.onpause = null;
  v.playRequest = null;
}

function playMedia(v, key, at, failed, playing, reload = false) {
  v.dispatchEvent(new Event('cliprequest'));
  resetPlayback(v);
  const request = v.playRequest = {};
  const active = () => v.isConnected && v.playRequest === request;
  let target = at ?? (reload ? v.pendingSeek ?? v.currentTime : null);
  function select(original) {
    clearTimeout(v.guard);
    v.original = original;
    updateQualityLabel(v);
    const src = (original ? originalFilms : 'mobile/') + key + '.mp4';
    const current = () => active() && v.getAttribute('src') === src;
    const onError = () => {
      if (!current()) return;
      v.dispatchEvent(new Event(original ? 'clipfallback' : 'clipfailure'));
      clearTimeout(v.guard);
      if (original) {
        target = v.pendingSeek ?? v.currentTime;
        return select(false);
      }
      failed();
    };
    const watch = () => {
      clearTimeout(v.guard);
      v.guard = setTimeout(() => {
        if (current() && v.readyState < 3 && !v.paused) onError();
      }, original ? 9000 : 30000);
    };
    v.controls = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.onerror = onError;
    v.onwaiting = watch;
    v.onpause = () => clearTimeout(v.guard);
    v.onplaying = () => {
      if (!current()) return;
      clearTimeout(v.guard);
      v.pendingSeek = null;
      playing();
    };
    if (reload || v.error || v.getAttribute('src') !== src) {
      v.src = src;
      v.load();
    }
    v.pendingSeek = target;
    v.onloadedmetadata = null;
    if (target != null) {
      const seek = () => { if (current()) v.currentTime = target; };
      if (v.readyState >= 1) seek();
      else v.onloadedmetadata = seek;
    }
    watch();
    // iOS needs play() to run during the tap, even when seeking must wait for metadata.
    v.play().catch(e => {
      if (current() && e.name !== 'AbortError') onError();
    });
  }
  select(!!v.original);
}
