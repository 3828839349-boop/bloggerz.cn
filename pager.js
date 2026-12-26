/* BloggerZ.cn — 三态明暗模式 + 通用分页器 */
(function (global) {
  'use strict';

  /* ---------- 1. 三态明暗模式：auto(跟随系统) / light / dark ---------- */
  var KEY = 'bloggerz-theme';
  var mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function systemDark() { return !!(mql && mql.matches); }
  function resolve(mode) { return mode === 'auto' ? (systemDark() ? 'dark' : 'light') : mode; }

  function getMode() {
    var v = 'auto';
    try { v = localStorage.getItem(KEY) || 'auto'; } catch (e) {}
    return (v === 'light' || v === 'dark') ? v : 'auto';
  }
  function setMode(m) {
    try { localStorage.setItem(KEY, m); } catch (e) {}
    apply(m);
  }
  function apply(m) {
    document.documentElement.setAttribute('data-theme', resolve(m));
    document.documentElement.setAttribute('data-theme-mode', m);
    syncUI(m);
  }
  function syncUI(m) {
    var seg = document.getElementById('themeSeg');
    if (seg) {
      var btns = seg.querySelectorAll('.tseg');
      for (var i = 0; i < btns.length; i++) {
        var on = btns[i].getAttribute('data-mode') === m;
        btns[i].classList.toggle('on', on);
        btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      seg.setAttribute('data-mode', m);
    }
    var legacy = document.getElementById('themeBtn');
    if (legacy) legacy.setAttribute('aria-checked', resolve(m) === 'dark' ? 'true' : 'false');
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t.__tm);
    t.__tm = setTimeout(function () { t.classList.remove('on'); }, 1600);
  }
  var LABEL = { auto: '跟随系统', light: '亮色模式', dark: '暗色模式' };

  function initTheme() {
    apply(getMode());
    var seg = document.getElementById('themeSeg');
    if (seg) {
      seg.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('.tseg') : null;
        if (!b || !seg.contains(b)) return;
        var m = b.getAttribute('data-mode');
        setMode(m);
        toast(LABEL[m] === '跟随系统' ? '已切换为跟随系统' : '已切换到' + LABEL[m]);
      });
    }
    // 兼容旧的二态按钮
    var legacy = document.getElementById('themeBtn');
    if (legacy) {
      legacy.addEventListener('click', function () {
        var cur = resolve(getMode());
        setMode(cur === 'dark' ? 'light' : 'dark');
      });
    }
    if (mql) {
      var onChange = function () { if (getMode() === 'auto') apply('auto'); };
      if (mql.addEventListener) mql.addEventListener('change', onChange);
      else if (mql.addListener) mql.addListener(onChange);
    }
  }

  /* ---------- 2. 通用分页器 ---------- */
  function paginate(cfg) {
    var listEl = typeof cfg.items === 'string' ? document.querySelector(cfg.items) : cfg.items;
    cfg._host = cfg.host ? (typeof cfg.host === 'string' ? document.querySelector(cfg.host) : cfg.host) : null;
    var pagerEl = typeof cfg.pager === 'string' ? document.querySelector(cfg.pager) : cfg.pager;
    if (!listEl) return null;
    var all = (cfg.itemList && cfg.itemList.length && cfg.itemList[0].parentNode === listEl)
      ? cfg.itemList : Array.prototype.slice.call(listEl.children);
    var size = cfg.pageSize || 12;
    var state = { page: 1, total: all.length, size: size, keyword: '', cat: 'all' };

    function visible() {
      return all.filter(function (el) {
        var okKw = !state.keyword || (el.dataset.kw || el.textContent || '').toLowerCase().indexOf(state.keyword) > -1;
        var okCat = state.cat === 'all' || (el.dataset.cat || '') === state.cat;
        return okKw && okCat;
      });
    }
    function render() {
      var vis = visible();
      if (cfg._host) cfg._host.classList.toggle('hide', vis.length === 0);
      var pages = Math.max(1, Math.ceil(vis.length / state.size));
      if (state.page > pages) state.page = pages;
      var start = (state.page - 1) * state.size;
      var slice = vis.slice(start, start + state.size);
      all.forEach(function (el) { el.style.display = 'none'; });
      slice.forEach(function (el) { el.style.display = ''; });
      if (pagerEl) drawPager(pages);
      if (cfg.onRender) cfg.onRender(slice.length, vis.length, state);
    }
    function drawPager(pages) {
      var html = '';
      html += '<button class="pg-btn pg-nav" data-pg="prev" ' + (state.page <= 1 ? 'disabled' : '') + '>‹</button>';
      var win = 2, s = Math.max(1, state.page - win), e = Math.min(pages, state.page + win);
      if (s > 1) { html += '<button class="pg-btn" data-pg="1">1</button>'; if (s > 2) html += '<span class="pg-dots">…</span>'; }
      for (var i = s; i <= e; i++) {
        html += '<button class="pg-btn' + (i === state.page ? ' on' : '') + '" data-pg="' + i + '">' + i + '</button>';
      }
      if (e < pages) { if (e < pages - 1) html += '<span class="pg-dots">…</span>'; html += '<button class="pg-btn" data-pg="' + pages + '">' + pages + '</button>'; }
      html += '<button class="pg-btn pg-nav" data-pg="next" ' + (state.page >= pages ? 'disabled' : '') + '>›</button>';
      pagerEl.innerHTML = html;
    }
    if (pagerEl) pagerEl.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.pg-btn') : null;
      if (!b || b.disabled) return;
      var v = b.getAttribute('data-pg');
      var pages = Math.max(1, Math.ceil(visible().length / state.size));
      if (v === 'prev') state.page = Math.max(1, state.page - 1);
      else if (v === 'next') state.page = Math.min(pages, state.page + 1);
      else state.page = parseInt(v, 10) || 1;
      render();
      if (cfg.scrollTop !== false) window.scrollTo({ top: (pagerEl ? pagerEl.offsetTop : listEl.offsetTop) - 120, behavior: 'smooth' });
    });

    // 绑定搜索 & 分类
    if (cfg.search) {
      var si = typeof cfg.search === 'string' ? document.querySelector(cfg.search) : cfg.search;
      if (si) {
        si.addEventListener('input', function () {
          state.keyword = (si.value || '').trim().toLowerCase();
          state.page = 1; render();
        });
      }
    }
    if (cfg.filter) {
      var box = typeof cfg.filter === 'string' ? document.querySelector(cfg.filter) : cfg.filter;
      if (box) {
        box.addEventListener('click', function (ev) {
          var c = ev.target.closest ? ev.target.closest('[data-cat]') : null;
          if (!c) return;
          var btns = box.querySelectorAll('[data-cat]');
          for (var i = 0; i < btns.length; i++) btns[i].classList.remove('on');
          c.classList.add('on');
          state.cat = c.getAttribute('data-cat');
          state.page = 1; render();
        });
      }
    }
    render();
    return {
      reload: render,
      state: state,
      setItems: function (els) { all = Array.prototype.slice.call(els); state.total = all.length; render(); }
    };
  }

  global.BZTheme = { init: initTheme, get: getMode, set: setMode, resolve: resolve, LABEL: LABEL };
  global.BZPager = paginate;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTheme);
  else initTheme();
})(window);
