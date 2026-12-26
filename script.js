/* ===== 浏览器内核检测：不达标则跳转到独立升级页 upgrade.html ===== */
var __REQ={chromium:85,firefox:65,safari:141};
/* 返回 false=放行；返回对象=拦截并显示名称 */
function __badBrowser(UA){
  var m,v;
  /* 1. IE（含 IE11 的 Trident 标识） */
  if(/MSIE\s|Trident\//.test(UA)) return {name:'IE'};
  /* 2. 旧版 Edge（EdgeHTML，标识为 Edge/12~18）：不支持 */
  if(m=UA.match(/Edge\/(\d+(?:\.\d+)?)/)){
    return {name:'旧版 Edge '+m[1]+'（EdgeHTML）'};
  }
  /* 3. 新版 Edge（Chromium 内核，标识为 Edg/EdgA/EdgiOS）：按内核版本判定，达标放行 */
  /* 4. Firefox */
  if(m=UA.match(/ Firefox\/(\d+(?:\.\d+)?)/)){ v=parseFloat(m[1]); if(v&&v<__REQ.firefox) return {name:'Firefox '+m[1]}; return 0; }
  /* 5. Safari（排除一切 Chromium 内核：Chrome/Chromium/Edg/OPR/HuaweiBrowser 等） */
  if(/Safari\//.test(UA) && !/Chrom(?:e|ium)\//i.test(UA) && !/Edg\/|OPR\/|HuaweiBrowser\//.test(UA)){
    m=UA.match(/Version\/(\d+(?:\.\d+)?)/); v=m?parseFloat(m[1]):0;
    if(v && v<14.1) return {name:'Safari '+(m?m[1]:'?')};
    return 0;
  }
  /* 6. Chromium 系（Chrome / 新 Edge / 360 / Supermium 等） */
  if(m=UA.match(/Chrom(?:e|ium)\/(\d+(?:\.\d+)?)/)){ v=parseFloat(m[1]); if(v&&v<__REQ.chromium) return {name:'Chromium 内核 '+m[1]}; return 0; }
  /* 7. 认不出的 UA：保守放行，避免误伤 */
  return 0;
}
(function(){
  var __low=__badBrowser(navigator.userAgent||'');
  var __isUp=/upgrade\.html$/i.test(location.pathname||'');
  if(__low){
    if(__isUp && !/[?&]force=1/.test((location.search||''))) return;  /* 已在升级页不再跳；?force=1 时仍按UA刷新文案 */
    try{ location.replace('upgrade.html?b='+encodeURIComponent(__low.name)); }catch(e){}
    return;
  }
  /* 浏览器达标：若从升级页返回或带 ?upgrade=1，回首页 */
  try{
    var __u=new URL(location.href);
    if(__isUp){ location.replace('index.html'); }
    else if(__u.searchParams.get('upgrade')==='1'){ location.replace('index.html'); }
  }catch(e){}
})();

/* 进页动画：卡片依次上滑淡入 */
document.documentElement.classList.add("page-anim");
document.addEventListener("DOMContentLoaded",function(){
  var els=document.querySelectorAll(".page-anim .reveal");
  for(var i=0;i<els.length;i++){(function(el,k){setTimeout(function(){el.classList.add("in")},60+k*70)})(els[i],i)}
});
/* ===== 视频：自动拉取 B 站投稿（bili.js） ===== */
const BILI = "https://space.bilibili.com/3546801776888637";
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* 兜底快照：接口全部不通时显示（链接指向空间主页，不是直达播放页） */
const VIDEO_SNAPSHOT = [
  { t:"Win11 26H2 测评报告", b:"置顶", v:"Vol.310", d:"2026-12-01", s:"10.5万", c:"t1", url:BILI },
  { t:"什么360也出安心之作？下", b:"", v:"Vol.309", d:"2026-11-20", s:"15", c:"t2", url:BILI },
  { t:"什么360也出新产品了？上", b:"", v:"Vol.308", d:"2026-11-18", s:"22", c:"t3", url:BILI },
  { t:"千问", b:"", v:"Vol.307", d:"2026-11-10", s:"25", c:"t4", url:BILI },
  { t:"补丁预览小记：2026年1月30日", b:"", v:"Vol.306", d:"2026-01-30", s:"10", c:"t5", url:BILI },
  { t:"安装Windows11", b:"", v:"Vol.305", d:"2026-01-20", s:"24", c:"t6", url:BILI }
];

function normVideo(v){
  const bv=(v.b||v.bv||v.bvid||"").toString();
  const t=String(v.t||v.title||"").trim();
  const d=String(v.d||v.date||(v.created&&typeof v.created!=="object"?fmtD(v.created):"")||"");
  const MB0=new Set((window.MY_VIDEOS||[]).map(m=>String(m.bv).toLowerCase()));
  const B=bv.replace(/^bv/i,"BV");
  return Object.assign({},v,{t:t,b:B,bv:B,mine:!!v.mine||MB0.has(bv.toLowerCase()),_d:d});
}
function normWrap(v){
  if(v&&typeof v==="object"&&!Array.isArray(v)&&!(v.b||v.bv||v.title)&&(v.list||v.archives)) return normWrap(v.list||v.archives);
  if(Array.isArray(v)) return v.flatMap(normWrap);
  return [v];
}
let VIDEOS = [];
let VIDEO_FROM = "none";

function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m])); }

/* 渲染视频卡片：有真实封面用 img，否则用渐变占位 */
function cardHTML(v){
  const thumb = v.pic
    ? `<div class="thumb has-img"><img src="${esc(v.pic)}" alt="${esc(v.t)}" loading="lazy">${v.vol?`<span class="vol">${esc(v.vol)}</span>`:""}<em>BLOGGER Z</em>${v.dur?`<span class="dur">${esc(v.dur)}</span>`:""}</div>`
    : `<div class="thumb ${esc(v.c||"t1")}">${v.v?`<span class="vol">${esc(v.v)}</span>`:""}<b>${esc(v.b||"")}</b><em>BLOGGER Z</em>${v.dur?`<span class="dur">${esc(v.dur)}</span>`:""}</div>`;
  const meta = [v._d||v.d, v.s, v.desc].filter(Boolean).join(" · ");
  const _k=(v.b||v.bv||v.bvid||'').toLowerCase();
  const isMine = !!(v.mine || (window.MY_VIDEOS||[]).some(m=>String(m.bv).toLowerCase()===_k));
  const txt = ((v.t||"")+" "+(v.d||"")+" "+(v.desc||"")+" "+(v.v||"")).toLowerCase();
  const cat = isMine ? "mine" : (/win\d*|windows|安装|系统/i.test(txt) ? "win" : (/测评|体验|测试|报告|良心|新产品|ai|千问/i.test(txt) ? "review" : "other"));
  if(isMine) return `<a class="vcard" href="javascript:void(0)" data-bv="${esc(v.b||v.bv)}" title="站内播放">${thumb}<div class="vinfo"><h3>${esc(v.t)}</h3><p>${esc(meta)}</p><span class="playbadge">▶ 站内播放</span></div></a>`;
  return `<a class="vcard" data-cat="${cat}" href="${esc(v.url||BILI)}" target="_blank" rel="noopener">${thumb}<div class="vinfo"><h3>${esc(v.t)}</h3><p>${esc(meta)}</p></div></a>`;
}

function fmtD(ts){ try{ const d=new Date(ts>1e12?ts:ts*1000);
  if(isNaN(d)) return ""; return d.getFullYear()+"-"+
  String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }catch(e){ return ""; } }

function render(list){
  const MB=new Set((window.MY_VIDEOS||[]).map(m=>String(m.bv).toLowerCase()));
  const norm=v=>{ const bv0=(v.b||v.bv||(v.bvid?String(v.bvid):"")).toString(); const B=bv0.replace(/^bv/i,"BV");
    const t=String(v.t||v.title||"").trim();
    const d=String(v.d||v.date||(v.created&&typeof v.created!=="object"?fmtD(v.created):"")||"");
    return Object.assign({},v,{t:t,b:B,bv:B,mine:!!v.mine||MB.has(bv0.toLowerCase()),_d:d}); };
  const raw=(list||[]).flatMap(v=>{
    const c=v&&v.created;
    if(c&&typeof c==="object"&&!(v.b||v.bv)) return Object.keys(c).map(k=>c[k]).filter(x=>x&&(x.bvid||x.bv));
    return [v]; });
  const all=raw.map(norm).filter(v=>/^[0-9A-Za-z]{6,}$/.test(v.bv) && v.t && !v._d.includes("NaN"));
  list=all.filter(v=>v.mine).concat(all.filter(v=>!v.mine));
  const el = $("#vList"); if(!el) return;
  window.__MINE__ = all.filter(v=>v.mine);
  if(!list.length && window.__MINE__.length) list = window.__MINE__;
  el.innerHTML = (list&&list.length) ? list.map(cardHTML).join("") : "";
  try{ if(window.BZVideoPage) window.BZVideoPage.reload(); }catch(e){}
  const cnt=$("#vCount"); if(cnt) cnt.textContent=(list&&list.length)||0; const tb=$(".tab[data-t='v'] span"); if(tb) tb.textContent=(list&&list.length)||0;
  window.__ALL_V=list;
  renderVideoPage(list);
}

function setStatus(msg, kind){
  const s = $("#vStatus"); if(!s) return;
  s.textContent = msg || "";
  s.dataset.kind = kind || "info";
  s.classList.toggle("hide", !msg);
}

async function loadVideos(force){
  if(force && window.BiliFeed) window.BiliFeed.clearCache();
  try{
    if(!window.BiliFeed) throw new Error("bili.js 未加载");
    const r = await window.BiliFeed.load(2);
    const mine=(window.__MINE__||[]);
    const seen=new Set(mine.map(m=>String(m.bv||m.b).toLowerCase()));
    const extra=normWrap(r.list||r.archives||[]).map(normVideo).filter(v=>v && !seen.has(String(v.bv||v.b||'').toLowerCase()) && /^BV[0-9A-Za-z]{6,}$/.test(v.bv||'') && v.t);
    VIDEOS = mine.concat(extra); VIDEO_FROM = r.from;
    try{ if(window.BiliFeed) BiliFeed.setLocal(VIDEOS); }catch(e){}   // 缓存也包含内置视频
    render(VIDEOS);
    setStatus(r.from==="cache"
      ? `已显示缓存投稿 ${VIDEOS.length} 条 · 点「同步」获取最新`
      : `已从B站同步 ${VIDEOS.length} 条投稿 · 数据来自公开接口`, "ok");
  }catch(e){
    VIDEOS = VIDEO_SNAPSHOT; VIDEO_FROM = "snapshot";
    render(VIDEOS);
    setStatus(`自动同步失败（${esc(e.message||"网络受限")}），当前显示内置快照 · <a href="${BILI}" target="_blank" rel="noopener">在B站查看最新投稿</a>`, "warn");
  }
}

/* 搜索 */
const _vS=$("#vSearch"); if(_vS) _vS.addEventListener("input", e => {
  const k = e.target.value.trim().toLowerCase();
  render(k ? (window.__ALL_V||[]).filter(v => (v.t+(v.v||"")+(v.b||"")+(v.d||"")+(v.desc||"")).toLowerCase().includes(k)) : VIDEOS);
});

/* 手动同步 */
const _vR=$("#vRefresh"); if(_vR) _vR.addEventListener("click", async () => {
  const b = $("#vRefresh"); const old = b.textContent;
  b.textContent = "同步中…"; b.disabled = true;
  setStatus("正在重新拉取B站投稿…", "info");
  await loadVideos(true);
  b.textContent = old; b.disabled = false;
});

/* 站内播放弹窗 */
document.addEventListener("click", e=>{
  const c=e.target.closest(".vcard[data-bv]"); if(!c) return;
  e.preventDefault(); e.stopPropagation();
  if(!openPlayer(c.dataset.bv)){ window.open("https://www.bilibili.com/video/"+c.dataset.bv,"_blank","noopener"); }
});
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closePlayer(); });

loadVideos(false);

/* Tab 切换 */
$$(".tab").forEach(b => b.addEventListener("click", () => {
  const g = b.dataset.t, d = b.dataset.d;
  if(g){
    $$('.tab[data-t]').forEach(x=>x.classList.remove("on")); b.classList.add("on");
    $("#vList").classList.toggle("hide", g!=="v");
    $("#aList").classList.toggle("hide", g!=="a");
  }else{
    $$('.tab[data-d]').forEach(x=>x.classList.remove("on")); b.classList.add("on");
    $("#dlBox").classList.toggle("hide", d!=="dl");
    $("#tlBox").classList.toggle("hide", d!=="tl");
    $("#ufBox").classList.toggle("hide", d!=="uf");
  }
}));


let _tt;
function toast(m){ const el=$("#toast"); if(!el) return; el.textContent=m; el.classList.add("on"); clearTimeout(_tt); _tt=setTimeout(()=>el.classList.remove("on"),1800); }

const rv = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){e.target.classList.add("in"); rv.unobserve(e.target);} }), {threshold:.12});

/* 明暗模式由 pager.js 的 BZTheme 统一管理（auto / light / dark 三态） */

/* ===== 工具 / 资源分组渲染（含搜索 + 分类筛选） ===== */
(function(){ if(window.BZ_NO_TOOLS || document.getElementById('toolOut')) return;
  const box=$("#tlBox"); if(!box || typeof RES_GROUPS==="undefined") return;
  const ico=n=>n.slice(0,2);
  const total=RES_GROUPS.reduce((a,g)=>a+g.items.length,0);
  const t=document.querySelector('.tab[data-d="tl"] span'); if(t) t.textContent=total;

  /* 扁平化：给每条工具挂上所属分组 */
  const ALL=[];
  RES_GROUPS.forEach(g=>{
    g.items.forEach(it=>ALL.push({...it, gid:g.id, gtitle:g.title, gen:g.en}));
  });

  let kw="", cat="all";

  /* 工具条：搜索框 + 分类 chips */
  const bar=document.createElement("div");
  bar.className="toolbar";
  bar.innerHTML=`
    <div class="tb-search">
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
        <path d="M20 20l-3.5-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <input id="toolQ" type="search" placeholder="搜索工具名称、功能描述…" autocomplete="off" aria-label="搜索工具">
      <button id="toolClr" class="clr hide" title="清空搜索" aria-label="清空搜索">×</button>
    </div>
    <div class="tb-chips" id="toolChips">
      <button class="chip on" data-c="all">全部 <b>${total}</b></button>
      ${RES_GROUPS.map(g=>`<button class="chip" data-c="${g.id}">${g.title} <b>${g.items.length}</b></button>`).join("")}
    </div>
    <div class="tb-info"><span id="toolCount">${total}</span> 个工具<span id="toolKw"></span></div>`;
  box.appendChild(bar);

  /* 结果容器 */
  const out=document.createElement("div");
  out.id="toolOut";
  box.appendChild(out);

  const card=it=>`
    <div class="dcard"><div class="dlogo web">${ico(it.n)}</div>
      <div class="dmain"><h4>${it.n}</h4><p>${it.d}</p></div>
      <a class="go" href="${it.u}" target="_blank" rel="noopener">前往 →</a></div>`;

  function render(){
    const q=kw.trim().toLowerCase();
    let list=ALL;
    if(cat!=="all") list=list.filter(it=>it.gid===cat);
    if(q) list=list.filter(it=>
      it.n.toLowerCase().includes(q) || it.d.toLowerCase().includes(q) ||
      it.gtitle.toLowerCase().includes(q)
    );
    $("#toolCount").textContent=list.length;
    const kwBox=$("#toolKw");
    kwBox.innerHTML = kw.trim() ? ` · 关键词「${kw.trim().replace(/[&<>"]/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s]))}」` : "";
    $("#toolClr").classList.toggle("hide", !kw.trim());

    if(!list.length){
      out.innerHTML=`<div class="empty-box">没有找到匹配的工具<br>
        <span style="font-size:12px">试试别的关键词，或点「全部」查看所有 ${total} 个工具</span></div>`;
      return;
    }
    /* 搜索时拍平成单一结果列表；未搜索时保留分组标题 */
    if(q || cat!=="all"){
      out.innerHTML=`<div class="grid3">${list.map(card).join("")}</div>`;
    }else{
      out.innerHTML=RES_GROUPS.map(g=>{
        if(!g.items.length)
          return `<h3 class="group">${g.title} <small>${g.en}</small><span class="cnt">0 项</span></h3>
                  <div class="empty-box">${g.empty||"暂无内容"}</div>`;
        return `<h3 class="group">${g.title} <small>${g.en}</small><span class="cnt">${g.items.length} 项</span></h3>
                <div class="grid3">${g.items.map(card).join("")}</div>`;
      }).join("");
    }
  }

  /* 事件：搜索 */
  const input=$("#toolQ");
  input.addEventListener("input",e=>{kw=e.target.value;render();});
  input.addEventListener("keydown",e=>{if(e.key==="Escape"){kw="";input.value="";render();}});
  const _tC=$("#toolClr"); if(_tC) _tC.addEventListener("click",()=>{kw="";input.value="";render();input.focus();});

  /* 事件：分类 chips */
  const _tH=$("#toolChips"); if(_tH) _tH.addEventListener("click",e=>{
    const b=e.target.closest(".chip"); if(!b) return;
    $$("#toolChips .chip").forEach(c=>c.classList.remove("on"));
    b.classList.add("on"); cat=b.dataset.c; render();
  });

  render();
})();

/* 终端打字 */
const lines = [
  "whoami", "→  BloggerZ / 业余数码爱好者，非专业人士",
  "cat platforms.txt", "→  Bilibili  Z博主   YouTube  Blogger-Z",
  "ls ./latest", "→  Win11-26H2测评报告.md  小米15-澎湃OS4.md",
  "ping bloggerz.cn", "→  64 bytes from BloggerZ.cn: time=3ms",
  ""
];
let li=0, ci=0, buf="", holding=0;
const term = $("#term");
function type(){
  if(holding>0){ holding--; requestAnimationFrame(type); return; }
  if(li>=lines.length){ li=0; term.textContent=""; }
  const L = lines[li];
  if(ci<L.length){ buf+=L[ci++]; term.innerHTML = esc(buf)+'<span class="cur"></span>'; setTimeout(type, 26); }
  else{ term.innerHTML = esc(buf)+'<span class="cur"></span>'; li++; ci=0; buf=""; holding=26; setTimeout(type, 420); }
}
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
type();

/* 数字滚动 */
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  const el = e.target, n = +el.dataset.n; let c=0;
  const st = Math.max(16, Math.ceil(n/60));
  const t = setInterval(()=>{ c+=st; if(c>=n){c=n;clearInterval(t);} el.textContent=c.toLocaleString(); }, 26);
  io.unobserve(el);
}), {threshold:.5});
$$("[data-n]").forEach(el=>io.observe(el));

/* 滚动渐入 + 导航高亮 + 回到顶部 */

$$(".reveal").forEach(el=>rv.observe(el));

const nav = $("#nav"), toTop = $("#toTop");
const secs = ["home","content","downloads","about"].map(id=>$("#"+id));
addEventListener("scroll", () => {
  const y = scrollY;
  nav.style.boxShadow = y>10 ? "0 2px 12px rgba(0,0,0,.18)" : "none";
  toTop.classList.toggle("on", y>500);
  let cur = "home";
  secs.forEach(s=>{ if(s && s.offsetTop-120 <= y) cur = s.id; });
  $$(".links a").forEach(a=>a.classList.toggle("on", a.getAttribute("href")==="#"+cur));
}, {passive:true});

const _bg=$("#burger"); if(_bg) _bg.addEventListener("click", ()=>$("#links").classList.toggle("on"));
$$(".links a").forEach(a=>a.addEventListener("click",()=>$("#links").classList.remove("on")));

/* ===== 实用功能渲染（搜索 + 分类筛选） ===== */
(function(){
  const box=$("#ufBox"); if(!box || typeof UTILS==="undefined") return;
  if(!$("#ufOut")||!$("#ufQ")||!$("#ufChips")) return;
  const CATS=[["all","全部"],["web","网络"],["code","编码"],["text","文本"],["img","图片"],["gen","生成"],["time","时间"],["other","其他"]];
  const out=$("#ufOut"), chips=$("#ufChips"), cnt=$("#ufCnt"), q=$("#ufQ");
  let cur="all", kw="";
  const ico=n=>({bandwidth:"📺",base:"🔢",base64:"🔐",color:"🎨",timefmt:"🕒",emoji:"😀",hash:"#",imgfmt:"🖼",ip:"🌐",json:"{}",myip:"💻",pwd:"🔑",qrcode:"▣",qrread:"📷",text:"📝",textimg:"🖌",ts:"⏱",ua:"🧭",unit:"⚖",whois:"🔎",s2t:"繁"}[n]||"🛠");
  function fmt(list){
    const n=list.length;
    cnt.textContent = kw||cur!=="all" ? `找到 ${n} 个功能` : `${n} 个功能`;
    if(!n){out.innerHTML=`<p class="uf-empty">没有找到匹配的功能，换个关键词试试</p>`;return;}
    out.innerHTML=`<div class="uf-grid">`+list.map(u=>`
      <div class="uf-card" data-id="${u.id}">
        <div class="uf-top"><span class="uf-ico">${ico(u.id)}</span><h4>${u.n}</h4></div>
        <p class="uf-d">${u.d}</p>
        <button class="uf-go">进入 →</button>
      </div>`).join("")+`</div>`;
    list.forEach(u=>{
      const card=out.querySelector(`.uf-card[data-id="${u.id}"]`);
      card.querySelector(".uf-go").addEventListener("click",()=>openUtil(u));
    });
  }
  function openUtil(u){
    const old=out.querySelector(".uf-panel");
    if(old) old.remove();
    const panel=document.createElement("div");
    panel.className="uf-panel";
    out.appendChild(panel);
    try{ typeof UTIL_FN!=="undefined" && UTIL_FN[u.fn] ? UTIL_FN[u.fn](panel) : (panel.innerHTML=`<p class="uf-tip bad">该功能暂不可用</p>`); }
    catch(e){ panel.innerHTML=`<p class="uf-tip bad">运行出错：${e.message}</p>`; }
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function render(){
    const kwv=kw.trim().toLowerCase();
    const list=UTILS.filter(u=>(cur==="all"||u.c===cur)&&(!kwv||(u.n+u.d+u.id).toLowerCase().includes(kwv)));
    fmt(list);
  }
  chips.innerHTML=CATS.map(c=>`<button class="uf-chip${c[0]==="all"?" on":""}" data-c="${c[0]}">${c[1]}</button>`).join("");
  chips.addEventListener("click",e=>{const b=e.target.closest(".uf-chip"); if(!b)return; chips.querySelectorAll(".uf-chip").forEach(x=>x.classList.remove("on")); b.classList.add("on"); cur=b.dataset.c; render();});
  let t; q.addEventListener("input",()=>{clearTimeout(t);t= setTimeout(()=>{kw=q.value;render();},120);});
  q.addEventListener("keydown",e=>{if(e.key==="Escape"){q.value="";kw="";render();}});
  const _uC=$("#ufClr"); if(_uC) _uC.addEventListener("click",()=>{q.value="";kw="";render();});
  const t2=document.querySelector('.tab[data-d="uf"] span'); if(t2) t2.textContent=UTILS.length;
  const _ufTab=document.getElementById("ufTabCount"); if(_ufTab) _ufTab.textContent=UTILS.length;
  render();
})();

/* ===== 站内视频播放（B 站官方外链 iframe） ===== */
function openPlayer(bv){
  const _b=String(bv||"").toLowerCase().replace(/^bv/,"");
  const m = (window.MY_VIDEOS||[]).find(x=>String(x.bv).toLowerCase()===_b);
  if(!m) return false;
  let box=$("#player");
  if(!box){
    box=document.createElement("div");
    box.id="player"; box.className="player-mask";
    box.innerHTML=`<div class="player-box">
      <div class="player-hd"><h3 id="pTitle"></h3>
        <div class="player-act">
          <a id="pBili" href="#" target="_blank" rel="noopener">在B站打开 ↗</a>
          <button id="pClose" aria-label="关闭">✕</button>
        </div></div>
      <div class="player-body"><div class="player-wrap"><iframe id="pFrame" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe></div></div>
      <div class="player-ft" id="pDesc"></div>
    </div>`;
    document.body.appendChild(box);
    box.addEventListener("click", e=>{ if(e.target===box) closePlayer(); });
    const _pC=$("#pClose"); if(_pC) _pC.addEventListener("click", closePlayer);
  }
  $("#pTitle").textContent=m.t;
  $("#pDesc").textContent=(m.d||"")+(m.dur?" · 时长 "+m.dur:"")+" · 播放器由哔哩哔哩提供";
  $("#pBili").href="https://www.bilibili.com/video/"+m.bv;
  const f=$("#pFrame");
  f.src=""; setTimeout(()=>{ f.src=window.biliEmbed(m); },30);
  box.classList.add("on"); document.body.style.overflow="hidden";
  return true;
}
function closePlayer(){
  const box=$("#player"); if(!box) return false;
  box.classList.remove("on"); document.body.style.overflow="";
  const f=$("#pFrame"); if(f) f.src="";
  return true;
}
/* 内置视频并入列表（接口拉到的同 BV 以接口为准） */
(function(){
  const mine=(window.MY_VIDEOS||[]).map(v=>({
    t:v.t, b:v.bv, bv:v.bv, url:"https://www.bilibili.com/video/"+v.bv,
    pic:"", dur:v.dur, v:v.v, d:v.d, desc:v.desc, c:v.hot?"t2":"t1", mine:true
  }));
  window.__MINE__=mine;
  (function(){
    const have=new Set(mine.map(m=>m.bv));
    const others=(window.__BILI_ARCHIVES__||[]).filter(v=>{
      const b=v.b||v.bv||""; if(have.has(b)) return false;
      return /^BV[0-9A-Za-z]+$/.test(b) && String(v.t||"").trim() && !/NaN/.test(v.d||"");
    });
    window.__BILI_ARCHIVES__=mine.concat(others);
  })();
})();
