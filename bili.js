/* ============================================================
 *  B站投稿自动拉取  ·  BloggerZ.cn
 *  策略（按优先级自动降级）：
 *   1) 自备代理 /api/bili?mid=xxx   —— 最稳，自建后端或云函数填真实地址
 *   2) 公共 CORS 中转（allorigins / codetabs） —— 零成本，不稳定时自动换下一个
 *   3) 浏览器扩展/本地代理注入 window.__BILI_ARCHIVES__ —— 完全可控
 *   全部失败 → 显示内置快照，并提供「在此页打开空间」入口
 *  数据缓存 30 分钟（localStorage），带真实封面、BV 直达链接
 * ============================================================ */
(function () {
  const MID = 3546801776888637;
  const SPACE = "https://space.bilibili.com/" + MID;
  const CACHE_KEY = "bloggerz_bili_cache";
  const CACHE_TTL = 30 * 60 * 1000;
  const PAGE_SIZE = 12;

  /* 自备代理：部署自建后端/云函数后，把 null 改成例如 "https://api.bloggerz.cn/api/bili" */
  const OWN_PROXY = null;

  const PUBLIC = [
    u => "https://api.allorigins.win/raw?url=" + encodeURIComponent(u),
    u => "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(u),
    u => "https://corsproxy.io/?url=" + encodeURIComponent(u)
  ];

  const api = (pn) => "https://api.bilibili.com/x/space/wbi/arc/search?mid=" + MID +
    "&ps=" + PAGE_SIZE + "&pn=" + pn + "&order=pubdate&platform=web";

  /* ---------- 工具 ---------- */
  function fmtDur(s) {
    s = Number(s) || 0;
    const m = Math.floor(s / 60), x = s % 60;
    return m > 0 ? m + ":" + String(x).padStart(2, "0") : "0:" + String(x).padStart(2, "0");
  }
  function fmtDate(ts) {
    const d = new Date(ts * 1000);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fmtPlay(n) {
    n = Number(n) || 0;
    return n >= 10000 ? (n / 10000).toFixed(1).replace(/\.0$/, "") + "万" : String(n);
  }
  /* 封面：强制 https，附加 @320w_180h 缩略图 */
  function cover(pic) {
    if (!pic) return "";
    let u = String(pic).replace(/^http:/i, "https:");
    return /@/.test(u) ? u : u + "@320w_180h_1c_1e_1c.webp";
  }
  function normalize(v) {
    return {
      t: v.title || "",
      b: v.bvid ? String(v.bvid).replace(/^bvi/i,"BV") : "",
      v: "",
      d: fmtDate(v.created),
      s: fmtPlay(v.play),
      dur: (function () {  /* MY_VIDEOS 的 dur 已是 "7:00" 文本；接口给的是秒数 */
        var d = v.length;
        if (typeof d === "string" && /^\d+:\d+$/.test(d)) return d;
        return fmtDur(d);
      })(),
      desc: (v.description || "").slice(0, 80),
      pic: cover(v.pic),
      url: v.bvid ? "https://www.bilibili.com/video/" + v.bvid : SPACE,
      vol: ""
    };
  }

  /* ---------- 缓存 ---------- */
  function readCache() {
    try {
      const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      /* 自愈：缓存里若一条自己的视频都没有（旧版本漏引 videos.js 写坏的缓存），视为无效 */
      const _mine=(window.MY_VIDEOS||[]).length;
      if (c && c.list && c.list.length && (Date.now() - c.t) < CACHE_TTL) {
        if (!_mine || c.list.some(x => {
          const b=String((x&&(x.b||x.bv))||'').toLowerCase();
          return (window.MY_VIDEOS||[]).some(m=>String(m.bv).toLowerCase()===b);
        })) return c.list;
      }
    } catch (e) { }
    return null;
  }
  function writeCache(list) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), list: list })); } catch (e) { }
  }

  /* ---------- 请求 ---------- */
  function getJSON(url, timeout) {
    return new Promise((res, rej) => {
      const ctl = new AbortController();
      const tm = setTimeout(() => { ctl.abort(); rej(new Error("timeout")); }, timeout || 8000);
      fetch(url, { signal: ctl.signal, credentials: "omit", headers: { "Accept": "application/json,text/plain,*/*" } })
        .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(j => { clearTimeout(tm); res(j); })
        .catch(e => { clearTimeout(tm); rej(e); });
    });
  }

  async function fetchPage(pn) {
    const errs = [];
    const targets = [];
    if (OWN_PROXY) targets.push(OWN_PROXY + (OWN_PROXY.includes("?") ? "&" : "?") + "mid=" + MID + "&pn=" + pn);
    PUBLIC.forEach(f => targets.push(f(api(pn))));

    for (const u of targets) {
      try {
        const j = await getJSON(u, 8000);
        const code = j && (j.code !== undefined ? j.code : (j.data && j.data.code));
        const list = j && j.data && (j.data.list && j.data.list.vlist ? j.data.list.vlist : j.data.list);
        if (Array.isArray(list)) { const _m=(window.__MINE__||[]).map(normalize); const _s=new Set(_m.map(x=>String(x.b).toLowerCase())); return _m.concat(list.map(normalize).filter(x=>!_s.has(String(x.b).toLowerCase()))); }
        errs.push("code=" + code);
      } catch (e) { errs.push(e.message); }
    }
    if (window.__BILI_ARCHIVES__ && window.__BILI_ARCHIVES__.length) {
      return window.__BILI_ARCHIVES__.map(normalize);
    }
    const _mv = (window.MY_VIDEOS || []).map(function (v) {
      return normalize({ bvid: v.bv, title: v.t, created: 0, play: 0, length: v.dur, pic: "", description: v.desc || "" });
    });
    if (_mv.length) return _mv;
    throw new Error(errs.join(" | ") || "no data");
  }

  /* ---------- 对外 ---------- */
  async function loadAll(pages) {
    const cache = readCache();
    if (cache) return { list: cache, from: "cache" };
    const out = [];
    for (let p = 1; p <= (pages || 2); p++) {
      try { const l = await fetchPage(p); out.push.apply(out, l); if (!l.length) break; }
      catch (e) { if (p === 1) throw e; break; }
    }
    if (!out.length) throw new Error("empty");
    if ((window.MY_VIDEOS||[]).length && out.some(x=>{const b=String((x&&(x.b||x.bv))||'').toLowerCase();return (window.MY_VIDEOS||[]).some(m=>String(m.bv).toLowerCase()===b);})) writeCache(out);
    return { list: out, from: "live" };
  }

  window.BiliFeed = {
    MID: MID, SPACE: SPACE,
    load: loadAll,
    clearCache: () => { try { localStorage.removeItem(CACHE_KEY); } catch (e) { } },
    /* 供 localStorage 注入自定义数据：BiliFeed.setLocal([{bvid,title,created,play,length,pic}]) */
    setLocal: arr => { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), list: arr.map(normalize) })); } catch (e) { } }
  };
})();
