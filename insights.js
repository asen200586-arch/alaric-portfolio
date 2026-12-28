// Only the published portfolio sends events. Keep the player independent of Umami.
(() => {
  'use strict';
  if (location.origin !== 'https://alaric-wu.github.io' ||
      !/^\/alaric-portfolio\/(index\.html)?$/.test(location.pathname)) return;
  const preference = 'alaric.stats.off';
  const params = new URLSearchParams(location.search);
  const restricted = navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
    window.doNotTrack === '1';
  let enabled = !restricted;
  try {
    if (params.get('stats') === 'off') localStorage.setItem(preference, '1');
    enabled = enabled && !localStorage.getItem(preference) && !localStorage.getItem('umami.disabled');
  } catch {}
  if (params.get('stats') === 'off') enabled = false;

  // Only pass campaign labels, never arbitrary query strings or referrer paths.
  const campaign = new URLSearchParams();
  for (const key of ['utm_source','utm_medium','utm_campaign','utm_content']) {
    const value = params.get(key);
    if (value && /^[a-z0-9_-]{1,40}$/i.test(value)) campaign.set(key, value);
  }
  const root = location.origin + '/alaric-portfolio/' + (campaign.toString() ? '?' + campaign : '');
  const sections = {home:'封面', work:'总览', ai:'AIGC', ops:'海外运营', film:'影视作品', about:'关于我'};
  const title = id => sections[id] || works[id]?.title.split('|')[0] || id;
  const names = {
    pixel:'CrownStone 01', kingdom:'CrownStone 02', hunt:'Sniper Hunter',
    honor:'荣耀手机广告', presenter:'荣耀数字人', rust:'Rust AI 二创', gameplay:'Rust 实机',
    music:'明星歌单库', tao:'剧星桃桃', bgm:'背景音乐汇', drama:'下班追剧吧',
    tv1:'演播室', tv2:'高校探访', tv3:'校友访谈', eye:'爱尔眼科',
    barista:'萌宠 01', corgi:'萌宠 02', treehouse:'庇护所 · 树屋', hideout:'庇护所 · 林间'
  };
  function clipName(id) {
    if (id.startsWith('features-')) return title(id.slice(9)) + ' · 正片';
    return names[id] || title(id) + (dossiers[id]?.full ? ' · 预告' : '');
  }
  let current, loaded = false, loading = false, queue = [];
  function send(payload) {
    if (!enabled) return;
    if (!loaded) {
      if (queue.length < 80) queue.push(payload);
      return;
    }
    try { Promise.resolve(window.umami.track(base => ({...base, ...payload}))).catch(()=>{}); } catch {}
  }
  function connect() {
    if (loaded || loading || !enabled) return;
    loading = true;
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://cloud.umami.is/script.js';
    script.dataset.websiteId = '71e2113a-47e6-4307-9398-40a382627dfe';
    // Route changes are tracked explicitly, including Back and project-to-project navigation.
    script.dataset.autoTrack = 'false';
    script.dataset.doNotTrack = 'true';
    script.onload = () => {
      loaded = !!window.umami?.track;
      if (loaded) queue.splice(0).forEach(send);
    };
    script.onerror = () => { queue = []; loading = false; };
    document.head.append(script);
  }
  function event(name, data) {
    if (current && enabled) send({...current, name, data});
  }
  const visible = new Set(), clicked = new Set();
  let listing, listingPage;
  function expose(id) {
    if (visible.has(id)) return;
    visible.add(id);
    event('作品曝光', {作品:title(id), 入口:sections[page]});
  }
  const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
    if (!enabled || item || document.hidden) return;
    for (const {target, intersectionRatio} of entries) {
      if (intersectionRatio >= .5 && target.isConnected && listing?.contains(target) &&
          (listing !== grid || !grid.inert)) expose(target.dataset.project);
    }
  }, {threshold:.5});
  function observeCards() {
    observer?.disconnect();
    if (!observer || !enabled || item || document.hidden || !listing || (listing === grid && grid.inert)) return;
    listing.querySelectorAll('button[data-project]').forEach(el => observer.observe(el));
  }
  function view() {
    if (!enabled || !page || document.hidden) return;
    const url = root + '#' + page + (item ? '/' + item : '');
    if (current?.url !== url) {
      let from = '';
      try { from = new URL(document.referrer).origin; } catch {}
      current = {url, title:title(item || page), referrer:current?.url || from};
      send(current);
      if (item && works[item]) event('打开作品', {作品:title(item), 入口:sections[page]});
    }
    const next = page === 'work' ? grid : groups[page] ? section : null;
    if (next !== listing || listingPage !== page) {
      listing = next;
      listingPage = page;
      visible.clear();
      clicked.clear();
    }
    observeCards();
  }
  // Title updates occur after routing. Language switches redraw the cards without a new visit.
  new MutationObserver(view).observe(document.querySelector('title'), {childList:true,subtree:true,characterData:true});
  new MutationObserver(observeCards).observe(grid, {attributes:true,attributeFilter:['inert'],childList:true});
  document.addEventListener('click', e => {
    if (!enabled) return;
    const b = e.target.closest('button,a');
    if (!b) return;
    const d = b.dataset, id = d.project || d.sample;
    if (id && works[id]) {
      expose(id);
      if (!clicked.has(id)) {
        clicked.add(id);
        event('作品点击', {作品:title(id), 入口:sections[page]});
      }
    } else if (b.matches('a[download]')) event('简历下载点击');
    else if (b.matches('a[href^="mailto:"]')) event('邮箱点击');
    else if (d.seek != null || d.trailer != null) event('复盘镜头点击', {作品:title(item), 秒:Number(d.seek ?? d.trailer)});
    else if (b.matches('.qualitySwitch')) event('切换画质', {作品:title(item)});
    else if (b.matches('[data-flip],[data-pick],[data-select],[data-topic]')) event('切换样片', {作品:title(item)});
  }, true);

  // Count the union of the browser's played ranges across retries and quality switches.
  // A chapter jump or a second pass over the same seconds cannot add unseen footage.
  const players = new Map();
  function progress(v, s) {
    if (!s.started || !Number.isFinite(v.duration) || !v.duration) return;
    const ranges = v.played;
    for (let i=0; i<ranges.length; i++) s.spans.push([ranges.start(i), ranges.end(i)]);
    const merged = [];
    for (const span of s.spans.sort((a,b)=>a[0]-b[0])) {
      const last = merged[merged.length-1];
      if (last && last[1] >= span[0]) last[1] = Math.max(last[1],span[1]);
      else merged.push(span);
    }
    s.spans = merged;
    s.seconds = merged.reduce((sum,[a,b])=>sum+b-a,0);
    s.percent = Math.min(100, Math.floor(100*s.seconds/v.duration));
    for (const n of [3,10,25,50,75,90]) {
      if (s.sent.has(n) || (n <= 10 ? s.seconds : s.percent) < n) continue;
      s.sent.add(n);
      event('观看' + n + (n <= 10 ? '秒' : '%'), s.info);
    }
  }
  function stall(s) {
    if (!s.wait) return;
    const ms = Math.round(performance.now()-s.wait);
    s.wait = 0;
    if (ms >= 500) event('视频卡顿', {...s.info, 毫秒:ms});
  }
  function summary(v,s) {
    stall(s);
    progress(v,s);
    if (!s.started || s.last === Math.round(s.seconds)) return;
    s.last = Math.round(s.seconds);
    event('观看记录', {...s.info, 有效秒数:s.last, 覆盖百分比:s.percent});
  }
  function playback({type,target:v}) {
    if (!enabled || !v.dataset?.clip) return;
    let s = players.get(v);
    if (!s && (type === 'cliprequest' || type === 'play')) {
      s = {info:{视频:clipName(v.dataset.clip)}, spans:[], sent:new Set(), seconds:0, percent:0};
      players.set(v,s);
    }
    if (!s) return;
    switch (type) {
      case 'cliprequest':
        progress(v,s);
        stall(s);
        s.failed = false;
        s.loading = true;
        if (!s.started) {
          s.request = performance.now();
          event('请求播放',s.info);
        }
        break;
      case 'playing':
        s.loading = false;
        stall(s);
        if (!s.started) {
          s.started = true;
          const data = {...s.info, 画质:v.original?'原画':'流畅'};
          if (s.request) data.启动毫秒 = Math.round(performance.now()-s.request);
          event('开始播放',data);
        } else if (s.ended) event('重播',s.info);
        s.ended = false;
        break;
      case 'timeupdate': progress(v,s); break;
      case 'waiting':
        if (s.started && !s.loading && !v.seeking && !v.paused && !s.wait) s.wait = performance.now();
        break;
      case 'seeking': s.wait = 0; s.loading = true; break;
      case 'seeked': s.loading = false; break;
      case 'pause': stall(s); progress(v,s); break;
      case 'clipfallback': event('原画回退',s.info); break;
      case 'clipfailure':
        if (!s.failed) event('播放失败',s.info);
        s.failed = true;
        break;
      case 'ended':
        s.ended = true;
        summary(v,s);
        break;
      case 'clipclose':
        summary(v,s);
        players.delete(v);
        break;
    }
  }
  for (const type of ['cliprequest','clipclose','clipfailure','clipfallback','play','playing','timeupdate',
      'waiting','seeking','seeked','pause','ended']) panel.addEventListener(type,playback,true);
  function flush() { for (const [v,s] of players) summary(v,s); }
  addEventListener('pagehide',flush);
  document.addEventListener('visibilitychange',()=>document.hidden ? flush() : view());

  function set(on) {
    enabled = on && !restricted;
    try {
      if (enabled) localStorage.removeItem(preference);
      else localStorage.setItem(preference,'1');
    } catch {}
    if (enabled) { connect(); view(); }
    else {
      queue = [];
      current = null;
      players.clear();
      visible.clear();
      clicked.clear();
      observer?.disconnect();
    }
  }
  addEventListener('storage',e=>{ if(e.key===preference && e.newValue) set(false); });
  window.portfolioStats = {
    set,
    settings(group) {
      const options = restricted ? [['off','关闭|Off']] : [['off','关闭|Off'],['on','开启|On']];
      const note = restricted ? '已遵循浏览器的隐私偏好。|Your browser privacy preference is active.' :
        'Umami 统计访问来源、作品点击和视频播放，帮助优化作品集。可在此关闭当前浏览器的统计。|Umami measures traffic sources, clicks and playback to improve this site. You can opt out in this browser.';
      return group('stats','匿名统计|Analytics',enabled?'on':'off',options) +
        '<p style="margin:12px 0 0;color:var(--muted);font-size:13px;line-height:1.6">'+tr(note)+'</p>';
    }
  };
  if (enabled) { connect(); view(); }
})();
