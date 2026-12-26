/* BloggerZ.cn — 独立页面增强：视频分页 / 工具分页 / 实用功能分页 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 内容页：视频卡片分页 ---------- */
  function initContentPage() {
    var list = $('#vList');
    var pager = $('#vPager');
    if (!list || !pager) return;

    // 等 script.js / bili.js 把卡片渲染进 #vList 后再接管分页
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var cards = $$('.vcard', list);
      if (cards.length || tries > 40) {
        clearInterval(timer);
        if (!cards.length) return;
        boot(cards);
      }
    }, 120);

    function boot(cards) {
      var wrap = document.createElement('div');
      wrap.className = 'vlist-paged';
      while (list.firstChild) wrap.appendChild(list.firstChild);
      list.appendChild(wrap);
      list.dataset.kw = '';
      // 卡片带上关键词，供筛选使用
      var obs = new MutationObserver(function () { clearTimeout(obs._t); obs._t = setTimeout(sync, 80); });
      obs.observe(list, { childList: true, subtree: true });
      var inst = null;
      sync();
      function sync() {
        var all = $$('.vcard', wrap);
        if (!all.length) return;
        all.forEach(function (c) {
          if (c.dataset.kwInit) return; c.dataset.kwInit = '1';
          c.dataset.kw = ((c.dataset.t || '') + ' ' + (c.dataset.d || '') + ' ' + (c.dataset.bv || '') + ' ' + (c.dataset.v || '')).toLowerCase(); if (!c.dataset.cat) c.dataset.cat = 'other';
        });
        if (!inst) {
          inst = window.BZVideoPage = window.BZPager({
            items: list, itemList: all, pager: pager, pageSize: 12,
            search: '#vQ', filter: '#vFilter',
            onRender: function (shown, total) {
              var c = $('#vPageCount');
              if (c) c.textContent = '本页 ' + shown + ' 条 · 共 ' + total + ' 条';
            }
          });
        } else {
          inst.setItems(all);
        }
      }
      // 搜索框清空按钮
      var clr = $('#vClr');
      if (clr) clr.addEventListener('click', function () { var q = $('#vQ'); if (q) { q.value = ''; inst && (inst.state.keyword = ''); inst && inst.reload(); } });
    }
  }

  /* ---------- 下载页：工具卡片分页 ---------- */
  function initDownloadsPage() {
    if (window.__bzDlDone) return;
    window.__bzDlDone = true;
    var box = $('#tlBox');
    var pager = $('#toolPager');
    if (!box || !pager || typeof RES_GROUPS === 'undefined') return;

    var ALL = [];
    RES_GROUPS.forEach(function (g) {
      (g.items || []).forEach(function (it) {
        ALL.push({ n: it.n, d: it.d, u: it.u, gid: g.id, gtitle: g.title, gen: g.en, empty: g.empty });
      });
    });
    var out = $('#toolOut');
    if (!out) return;
    var chips = $('#toolChips');
    if (chips && !chips.children.length) {
      var h = '<button class="uf-chip on" data-cat="all">全部</button>';
      RES_GROUPS.forEach(function (g) { h += '<button class="uf-chip" data-cat="' + g.id + '">' + g.title + ' ' + (g.items || []).length + '</button>'; });
      chips.innerHTML = h;
    }
    var tpl = document.createElement('template');
    ALL.forEach(function (it) {
      var d = document.createElement('div');
      d.className = 'pg-item';
      d.dataset.cat = it.gid;
      d.dataset.kw = (it.n + ' ' + it.d + ' ' + it.gtitle + ' ' + it.gen).toLowerCase();
      d.innerHTML =
        '<div class="dcard"><div class="dlogo web">' + it.n.slice(0, 2) + '</div>' +
        '<div class="dmain"><h4>' + it.n + '</h4><p>' + it.d + '</p></div>' +
        '<a class="go" href="' + it.u + '" target="_blank" rel="noopener">前往 →</a></div>';
      tpl.content.appendChild(d);
    });
    out.appendChild(tpl.content);

    window.BZPager({
      items: '#toolOut .pg-item', host: '#toolOut', pager: pager, pageSize: 6,
      search: '#toolQ', filter: '#toolChips',
      onRender: function (shown, total, st) {
        var c = $('#toolCount'); if (c && (!c.dataset.auto || st.keyword || (st.cat && st.cat !== 'all'))) c.textContent = total;
        if (c && !st.keyword && (!st.cat || st.cat === 'all')) { if (!c.dataset.base) c.dataset.base = c.textContent.trim(); if (!c.dataset.auto) { c.dataset.auto = '1'; c.textContent = c.dataset.base + ' · 分页'; } }
        var k = $('#toolKw');
        if (k) k.innerHTML = st.keyword ? ' · 关键词「' + st.keyword + '」' : '';
        var clr = $('#toolClr'); if (clr) clr.classList.toggle('hide', !st.keyword);
        var pc = $('#toolPageCount');
        if (pc) pc.textContent = '本页 ' + shown + ' 条 · 共 ' + total + ' 条';
      }
    });
    var clr = $('#toolClr');
    if (clr) clr.addEventListener('click', function () { var q = $('#toolQ'); if (q) q.value = ''; });
  }

  /* ---------- 实用功能页：卡片分页 ---------- */
  function initUtilsPage() {
    if (window.__bzUfDone) return;
    window.__bzUfDone = true;
    var box = $('#ufBox');
    var pager = $('#ufPagerTop') || $('#ufPager');
    if (!box || typeof UTILS === 'undefined') return; if (!pager) pager = $('#ufPager');
    var out = $('#ufOut');
    if (!out) return;
    var host = document.createElement('div');
    host.id = 'ufList';
    while (box.firstChild) host.appendChild(box.firstChild);
    box.insertBefore(host, box.firstChild.nextSibling || null);
    box.appendChild(host);

    var tpl = document.createElement('template');
    UTILS.forEach(function (u) {
      var d = document.createElement('div');
      d.className = 'pg-item uf-pg-item';
      d.dataset.cat = u.c;
      d.dataset.kw = (u.n + ' ' + u.d + ' ' + u.c).toLowerCase();
      d.innerHTML =
        '<div class="uf-card"><div class="uf-ico">F</div>' +
        '<div class="uf-ct"><h4>' + u.n + '</h4><p>' + u.d + '</p></div>' +
        '<button class="uf-go" data-fn="' + u.fn + '">进入 →</button></div>';
      tpl.content.appendChild(d);
    });
    out.appendChild(tpl.content);

    window.BZPager({
      items: '#ufOut .pg-item', host: '#ufOut', pager: pager, pageSize: 8,
      search: '#ufQ', filter: '#ufChips',
      onRender: function (shown, total, st) {
        var pc = $('#ufPageCount');
        if (pc) pc.textContent = '本页 ' + shown + ' 条 · 共 ' + total + ' 条';
      }
    });
    out.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.uf-go') : null;
      if (!b) return;
      var id = b.getAttribute('data-fn');
      var real = $$('#ufList .uf-card').filter(function (c) { return c.querySelector('.uf-go') && c.querySelector('.uf-go').getAttribute('data-fn') === id; })[0];
      if (real) real.querySelector('.uf-go').click();
    });
    var _ufgo = $('#ufOut'); if (!_ufgo) return;
    var clr = $('#ufClr');
    if (clr) clr.addEventListener('click', function () { var q = $('#ufQ'); if (q) q.value = ''; });
  }

  function boot() {
    if (!$('#vPager') && !$('#toolPager') && !$('#ufPagerTop')) return;
    initContentPage();
    initDownloadsPage();
    initUtilsPage();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 60); });
  else setTimeout(boot, 60);
})();
