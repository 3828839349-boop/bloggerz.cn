/* ===== 实用功能 UTILS —— 全部在浏览器本地运行，不上传任何数据 ===== */
const UTILS = [
  {id:"bandwidth", n:"显示带宽计算器", d:"视频分辨率所需带宽与接口兼容性", ico:"bw", fn:"bandwidth"},
  {id:"base",      n:"进制转换",       d:"二 / 八 / 十 / 十六 进制互转",      ico:"bs", fn:"baseConv"},
  {id:"base64",    n:"Base64",        d:"编码与解码（支持中文）",            ico:"b6", fn:"base64"},
  {id:"color",     n:"颜色工具",       d:"颜色拾取与格式互转",               ico:"co", fn:"color"},
  {id:"timefmt",   n:"时间格式转换",    d:"ISO / RFC / Unix 等多种格式",       ico:"tf", fn:"timeFmt"},
  {id:"emoji",     n:"Emoji 大全",     d:"各类表情符号，点击复制",            ico:"em", fn:"emoji"},
  {id:"hash",      n:"哈希计算",       d:"SHA-1 / SHA-256 / SHA-512 摘要",    ico:"ha", fn:"hash"},
  {id:"imgfmt",    n:"图片格式转换",    d:"多种图片格式互转",                  ico:"if", fn:"imgFmt"},
  {id:"ip",        n:"IP 地址查询",    d:"查询 IP 归属地与运营商",            ico:"ip", fn:"ipQuery"},
  {id:"json",      n:"JSON 格式化",    d:"美化与压缩 JSON",                  ico:"js", fn:"json"},
  {id:"myip",      n:"查看公网 IP",    d:"当前公网 IP 与归属地",              ico:"mi", fn:"myIp"},
  {id:"pwd",       n:"密码生成器",     d:"随机强密码，自定义字符与长度",       ico:"pw", fn:"pwd"},
  {id:"qrcode",    n:"二维码生成",     d:"文字或网址生成二维码",              ico:"qr", fn:"qrcode"},
  {id:"qrread",    n:"二维码识别",     d:"上传图片或摄像头扫码",              ico:"qd", fn:"qrRead"},
  {id:"text",      n:"文本工具",       d:"字数统计、大小写、中英文空格",       ico:"tx", fn:"text"},
  {id:"textimg",   n:"文字生成图片",    d:"把文字按样式生成图片",              ico:"ti", fn:"textImg"},
  {id:"ts",        n:"时间戳转换",     d:"时间戳与日期互转",                  ico:"ts", fn:"ts"},
  {id:"ua",        n:"浏览器检测",     d:"查看浏览器版本与兼容性",            ico:"ua", fn:"ua"},
  {id:"unit",      n:"单位换算",       d:"长度、重量、温度等各类单位",         ico:"un", fn:"unit"},
  {id:"whois",     n:"WHOIS 查询",     d:"查询域名注册信息",                  ico:"wh", fn:"whois"},
  {id:"s2t",       n:"简繁转换",       d:"简体与繁体中文互转",                ico:"st", fn:"s2t"}
];

/* ---------- 通用小工具 ---------- */
const U = {
  el:(h)=>{ const d=document.createElement("div"); d.innerHTML=h.trim(); return d.firstChild; },
  copy:(t,msg)=>{
    const done=()=>typeof toast==="function" ? toast(msg||"已复制到剪贴板") : alert(msg||"已复制");
    if(navigator.clipboard&&window.isSecureContext){
      navigator.clipboard.writeText(t).then(done).catch(()=>U.copyFb(t,done));
    } else U.copyFb(t,done);
  },
  copyFb:(t,done)=>{
    const a=document.createElement("textarea"); a.value=t; a.style.position="fixed"; a.style.opacity="0";
    document.body.appendChild(a); a.select();
    try{ document.execCommand("copy"); done(); }catch(e){ alert("复制失败，请手动复制"); }
    document.body.removeChild(a);
  },
  dl:(name,content,mime)=>{
    const b=new Blob([content],{type:mime||"text/plain;charset=utf-8"});
    const u=URL.createObjectURL(b), a=document.createElement("a");
    a.href=u; a.download=name; document.body.appendChild(a); a.click();
    document.body.removeChild(a); setTimeout(()=>URL.revokeObjectURL(u),1500);
  },
  /* 简繁映射（常用字表，够日常使用） */
  S2T:{"简":"簡","体":"體","繁":"繁","这":"這","个":"個","为":"為","与":"與","从":"從","们":"們","来":"來","对":"對","开":"開","门":"門","问":"問","间":"間","关":"關","电":"電","视":"視","频":"頻","显":"顯","带":"帶","宽":"寬","计":"計","算":"算","机":"機","网":"網","络":"絡","连":"連","接":"連","实":"實","现":"現","区":"區","别":"別","车":"車","以":"以","经":"經","过":"過","还":"還","进":"進","动":"動","务":"務","树":"樹","页":"頁","远":"遠","递":"遞","选":"選","测":"測","预":"預","观":"觀","觉":"覺","语":"語","话":"話","读":"讀","调":"調","请":"請","诺":"諾","谋":"謀","谢":"謝","识":"識","证":"證","评":"評","议":"議","记":"記","讯":"訊","讳":"諱","设":"設","访":"訪","寻":"尋","导":"導","异":"異","弃":"棄","汇":"匯","准":"準","净":"淨","凉":"涼","减":"減","凑":"湊","决":"決","况":"況","冲":"衝","冻":"凍","击":"擊","归":"歸","执":"執","扩":"擴","扫":"掃","扬":"揚","抚":"撫","抛":"拋","抢":"搶","护":"護","报":"報","担":"擔","拟":"擬","拢":"攏","拥":"擁","择":"擇","挂":"掛","摄":"攝","摆":"擺","摇":"搖","摊":"攤","寝":"寢","导":"導","层":"層","属":"屬","屡":"屢","岁":"歲","岂":"豈","岭":"嶺","贷":"貸","资":"資","购":"購","贯":"貫","贱":"賤","贴":"貼","贵":"貴","费":"費","贺":"賀","贼":"賊","赏":"賞","赐":"賜","赔":"賠","赖":"賴","赚":"賺","赛":"賽","获":"獲","虽":"雖","触":"觸","诚":"誠","误":"誤","说":"說","诵":"誦","课":"課","谁":"誰","论":"論","纷":"紛","纸":"紙","级":"級","纪":"紀","绝":"絕","绪":"緒","续":"續","维":"維","绵":"綿","综":"綜","绿":"綠","缓":"緩","编":"編","缘":"緣","缩":"縮","绩":"績","职":"職","联":"聯","聪":"聰","肃":"肅","肠":"腸","肤":"膚","肥":"肥","胜":"勝","脉":"脈","脑":"腦","脸":"臉","腊":"臘","肾":"腎","肿":"腫","胀":"脹","胁":"脅","脏":"髒","脐":"臍","胶":"膠","脉":"脈","臣":"臣","卧":"臥","临":"臨","览":"覽","坚":"堅","竖":"豎","监":"監","紧":"緊","缆":"纜","纵":"縱","组":"織","缘":"緣"},
  t2s:null
};
U.s2t=function(s,toT){
  if(toT) return s.split("").map(c=>U.S2T[c]||c).join("");
  if(!U.t2s){ U.t2s={}; for(const k in U.S2T) U.t2s[U.S2T[k]]=k; }
  return s.split("").map(c=>U.t2s[c]||c).join("");
};

/* ---------- 各功能实现 ---------- */
const UTIL_FN = {

  /* 显示带宽计算器 */
  bandwidth(root){
    root.innerHTML=`
      <div class="uf-grid">
        <div class="uf-field"><label>水平像素</label><input type="number" id="bwW" value="1920"></div>
        <div class="uf-field"><label>垂直像素</label><input type="number" id="bwH" value="1080"></div>
        <div class="uf-field"><label>刷新率 (Hz)</label><input type="number" id="bwHz" value="60"></div>
        <div class="uf-field"><label>色深 (bit)</label><select id="bwBit">
          <option value="24" selected>8bit (24bit/像素)</option>
          <option value="30">10bit (30bit/像素)</option>
          <option value="36">12bit (36bit/像素)</option>
          <option value="48">16bit (48bit/像素)</option>
        </select></div>
        <div class="uf-field"><label>采样方式</label><select id="bwSub">
          <option value="444">4:4:4 全采样</option>
          <option value="422" selected>4:2:2</option>
          <option value="420">4:2:0</option>
        </select></div>
        <div class="uf-field"><label>空白消隐开销</label><select id="bwBlank">
          <option value="1.08">CVT-RB 约 8%</option>
          <option value="1.15">CVT 约 15%</option>
          <option value="1.24">老式 GTF 约 24%</option>
          <option value="1">不计 (理想值)</option>
        </select></div>
      </div>
      <div class="uf-out" id="bwOut"></div>
      <p class="uf-tip">计算的是<b>未压缩的原始显示带宽</b>。实际接口上限还要考虑编码开销（8b/10b 或 16b/18b），HDMI 2.0 的 18Gbps 实际可用约 14.4Gbps，DP 1.4 的 25.92Gbps 实际可用约 25.6Gbps。</p>`;
    const num=id=>parseFloat(root.querySelector("#"+id).value)||0;
    const calc=()=>{
      const w=num("bwW"),h=num("bwH"),hz=num("bwHz"),bit=num("bwBit"),sub=root.querySelector("#bwSub").value,blank=num("bwBlank");
      const ppm={444:1,422:0.667,420:0.5}[sub];
      const raw=w*h*hz*bit*ppm;
      const need=raw*blank;
      const g=need/1e9;
      const ifs=[
        ["HDMI 1.4",10.2*0.8],["HDMI 2.0",18*0.8],["HDMI 2.1",48*0.96],
        ["DP 1.2",17.28*(16/18)*0.8],["DP 1.4",25.92*(16/18)*0.96],["DP 2.0 (UHBR20)",80*0.97],
        ["DVI 双链路",7.92]
      ];
      const rows=ifs.map(([n,cap])=>{
        const ok=g<=cap, ratio=(g/cap*100);
        return `<tr><td>${n}</td><td>${cap.toFixed(1)} Gbps</td>
          <td class="${ok?"ok":"bad"}">${ok?"✓ 够用":"✗ 不够"} <small>(${ratio.toFixed(0)}%)</small></td></tr>`;
      }).join("");
      root.querySelector("#bwOut").innerHTML=`
        <div class="uf-big"><b>${g.toFixed(2)}</b> Gbps <span>≈ ${(g/8).toFixed(2)} GB/s</span></div>
        <table class="uf-tb"><thead><tr><th>接口</th><th>实际可用带宽</th><th>能否带动</th></tr></thead>
        <tbody>${rows}</tbody></table>
        <p class="uf-tip">像素时钟 ${(w*h*hz*blank/1e6).toFixed(2)} MHz · 每像素 ${(bit*ppm).toFixed(1)} bit</p>`;
    };
    root.querySelectorAll("input,select").forEach(e=>e.addEventListener("input",calc));
    calc();
  },

  /* 进制转换 */
  baseConv(root){
    root.innerHTML=`
      <div class="uf-field"><label>输入数值</label><input type="text" id="bsIn" placeholder="请输入数字" value="255"></div>
      <div class="uf-grid">
        <div class="uf-field"><label>二进制 (2)</label><input type="text" id="bs2" readonly></div>
        <div class="uf-field"><label>八进制 (8)</label><input type="text" id="bs8" readonly></div>
        <div class="uf-field"><label>十进制 (10)</label><input type="text" id="bs10" readonly></div>
        <div class="uf-field"><label>十六进制 (16)</label><input type="text" id="bs16" readonly></div>
      </div>
      <p class="uf-tip">支持负数、小数，以及 0x / 0b / 0o 前缀自动识别。</p>`;
    const i=root.querySelector("#bsIn");
    const set=(id,v)=>root.querySelector(id).value=v;
    const calc=()=>{
      let s=i.value.trim();
      if(!s){["#bs2","#bs8","#bs10","#bs16"].forEach(k=>set(k,""));return;}
      try{
        let neg=false; if(/^-/.test(s)){neg=true;s=s.slice(1);}
        let ip="",fp="",radix=10;
        if(/^0x/i.test(s)){radix=16;s=s.slice(2);} else if(/^0b/i.test(s)){radix=2;s=s.slice(2);}
        else if(/^0o/i.test(s)){radix=8;s=s.slice(2);}
        const p=s.split("."); ip=p[0]||"0"; fp=p[1]||"";
        const dec=parseInt(ip,radix);
        if(!isFinite(dec)) throw 0;
        let frac=0;
        if(fp) { frac=parseInt(fp,radix)/Math.pow(radix,fp.length); }
        const v=dec+frac;
        const conv=(n,r)=>{
          let a=Math.floor(n).toString(r);
          let f=fp, out=a;
          if(r===16) out=a.toUpperCase();
          if(r===2||r===8){
            let fr=parseInt(fp||"0",radix)/Math.pow(radix,fp.length||1);
            let rs="",t=fr;
            if(fp){ for(let k=0;k<12&&t>0;k++){t*=r;const d=Math.floor(t);rs+=d.toString(r);t-=d;} }
            out=a+(rs?"."+rs:"");
          }
          return out;
        };
        set("#bs2",(neg?"-":"")+conv(v,2));
        set("#bs8",(neg?"-":"")+conv(v,8));
        set("#bs10",(neg?"-":"")+v);
        set("#bs16",(neg?"-":"")+conv(v,16).toUpperCase());
      }catch(e){ set("#bs2","无效输入");set("#bs8","");set("#bs10","");set("#bs16",""); }
    };
    i.addEventListener("input",calc); calc();
  },

  /* Base64 */
  base64(root){
    root.innerHTML=`
      <div class="uf-field"><label>原始文本</label><textarea id="b6In" rows="4" placeholder="输入要编码的文本，或粘贴 Base64 待解码"></textarea></div>
      <div class="uf-row">
        <button class="uf-btn primary" data-a="enc">编码 → Base64</button>
        <button class="uf-btn" data-a="dec">← 解码</button>
        <button class="uf-btn" data-a="up">上传文件转 Base64</button>
        <button class="uf-btn" data-a="clr">清空</button>
      </div>
      <div class="uf-field"><label>结果</label><textarea id="b6Out" rows="4" readonly></textarea></div>
      <div class="uf-row"><button class="uf-btn" data-a="cp">复制结果</button></div>
      <p class="uf-tip">全程在浏览器本地计算，支持中文（UTF-8）。</p>`;
    const rin=root.querySelector("#b6In"), rout=root.querySelector("#b6Out");
    const b64e=s=>btoa(encodeURIComponent(s).replace(/%([0-9A-F]{2})/g,(_,c)=>String.fromCharCode("0x"+c)));
    const b64d=s=>decodeURIComponent(atob(s.replace(/\s/g,"")).split("").map(c=>"%"+("00"+c.charCodeAt(0).toString(16)).slice(-2)).join(""));
    root.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{
      const a=b.dataset.a;
      try{
        if(a==="enc") rout.value=b64e(rin.value);
        else if(a==="dec") rout.value=b64d(rin.value);
        else if(a==="clr"){rin.value="";rout.value="";}
        else if(a==="cp") U.copy(rout.value,"已复制");
        else if(a==="up"){
          const f=document.createElement("input"); f.type="file";
          f.onchange=e=>{const fl=e.target.files[0];if(!fl)return;
            const r=new FileReader();
            r.onload=()=>{rout.value=String(r.result).split(",")[1]||"";U.copy(rout.value,"文件已转为 Base64 并复制");};
            r.readAsDataURL(fl);};
          f.click();
        }
      }catch(err){ rout.value="处理失败：请确认输入内容正确"; }
    }));
  },

  /* 颜色工具 */
  color(root){
    root.innerHTML=`
      <div class="uf-color">
        <input type="color" id="coP" value="#00f0ff">
        <div class="uf-sw" id="coSw"></div>
      </div>
      <div class="uf-grid">
        <div class="uf-field"><label>HEX</label><input type="text" id="coHex" value="#00F0FF"></div>
        <div class="uf-field"><label>RGB</label><input type="text" id="coRgb" readonly></div>
        <div class="uf-field"><label>HSL</label><input type="text" id="coHsl" readonly></div>
        <div class="uf-field"><label>CMYK</label><input type="text" id="coCmyk" readonly></div>
      </div>
      <div class="uf-field"><label>互补色 / 对比度</label><div id="coPair" class="uf-pair"></div></div>
      <p class="uf-tip">点击任意色块即可复制色值。</p>`;
    const P=root.querySelector("#coP"), HEX=root.querySelector("#coHex");
    const h2r=h=>{h=h.replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");
      return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];};
    const upd=hex=>{
      const [r,g,b]=h2r(hex);
      HEX.value="#"+[r,g,b].map(v=>("0"+v.toString(16)).slice(-2)).join("").toUpperCase();
      root.querySelector("#coRgb").value=`rgb(${r}, ${g}, ${b})`;
      const R=r/255,G=g/255,B=b/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),d=mx-mn;
      let h=0; if(d){ if(mx===R)h=((G-B)/d)%6; else if(mx===G)h=(B-R)/d+2; else h=(R-G)/d+4; h*=60; if(h<0)h+=360;}
      const L=(mx+mn)/2, S=d? (L>.5? d/(2-mx-mn): d/(mx+mn)):0;
      root.querySelector("#coHsl").value=`hsl(${Math.round(h)}, ${Math.round(S*100)}%, ${Math.round(L*100)}%)`;
      const k=1-mx; const cmyk= mx===1? [0,0,0,0]:[k,(k-R)/(1-k)||0,(k-G)/(1-k)||0,(k-B)/(1-k)||0];
      root.querySelector("#coCmyk").value="cmyk("+cmyk.map(v=>Math.round(v*100)+"%").join(", ")+")";
      root.querySelector("#coSw").style.background=HEX.value;
      P.value=HEX.value;
      const comp="#"+[255-r,255-g,255-b].map(v=>("0"+v.toString(16)).slice(-2)).join("");
      root.querySelector("#coPair").innerHTML=
        `<div class="uf-chip" data-c="${HEX.value}" style="background:${HEX.value};color:${L>.5?"#000":"#fff"}">主色 ${HEX.value}</div>
         <div class="uf-chip" data-c="${comp}" style="background:${comp};color:${L>.5?"#000":"#fff"}">反相 ${comp}</div>`;
      root.querySelectorAll(".uf-chip").forEach(c=>c.onclick=()=>U.copy(c.dataset.c,"已复制 "+c.dataset.c));
    };
    P.addEventListener("input",()=>upd(P.value));
    HEX.addEventListener("input",()=>{ if(/^#?[0-9a-fA-F]{3,6}$/.test(HEX.value)) upd(HEX.value); });
    root.querySelector("#coSw").onclick=()=>U.copy(HEX.value,"已复制 "+HEX.value);
    upd("#00F0FF");
  },

  /* 时间格式 */
  timeFmt(root){
    root.innerHTML=`
      <div class="uf-field"><label>输入时间（留空=当前时间）</label>
        <input type="text" id="tfIn" placeholder="2026-12-20 16:00:00 或 1766217600"></div>
      <div class="uf-row"><button class="uf-btn primary" data-a="now">用当前时间</button>
        <button class="uf-btn" data-a="cp">复制全部</button></div>
      <div id="tfOut" class="uf-kv"></div>`;
    const i=root.querySelector("#tfIn"), o=root.querySelector("#tfOut");
    const calc=()=>{
      let d;
      const s=i.value.trim();
      if(!s) d=new Date();
      else if(/^\d{10,13}$/.test(s)) d=new Date(s.length<=10? s*1000 : +s);
      else d=new Date(s.replace(/-/g,"/").replace("T"," ").replace(/\.\d+Z?$/,""));
      if(isNaN(d)){o.innerHTML=`<p class="uf-tip bad">无法解析该时间格式</p>`;return;}
      const p=n=>("0"+n).slice(-2);
      const rows=[
        ["本地字符串", d.toLocaleString("zh-CN")],
        ["ISO 8601", d.toISOString()],
        ["RFC 7231 (HTTP)", d.toUTCString()],
        ["RFC 3339", d.toISOString().replace(/\.000Z/,"+00:00")],
        ["Unix 时间戳(秒)", Math.floor(d.getTime()/1000)],
        ["Unix 时间戳(毫秒)", d.getTime()],
        ["日期", `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`],
        ["时间", `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`],
        ["中文格式", `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日 ${["周日","周一","周二","周三","周四","周五","周六"][d.getDay()]}`],
        ["UTC", d.toUTCString()],
        ["相对现在", (()=>{const s2=(Date.now()-d.getTime())/1000;const a=Math.abs(s2);
          if(a<60)return"刚刚"; if(a<3600)return Math.floor(a/60)+" 分钟"+(s2>0?"前":"后");
          if(a<86400)return Math.floor(a/3600)+" 小时"+(s2>0?"前":"后");
          return Math.floor(a/86400)+" 天"+(s2>0?"前":"后");})()]
      ];
      o.innerHTML=rows.map(([k,v])=>
        `<div class="uf-kvi"><span>${k}</span><b data-v="${String(v).replace(/"/g,"&quot;")}">${v}</b></div>`).join("");
      o.querySelectorAll("b").forEach(b=>b.onclick=()=>U.copy(b.dataset.v,"已复制 "+b.dataset.v));
    };
    i.addEventListener("input",calc);
    root.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{
      if(b.dataset.a==="now"){i.value="";calc();} else {
        const t=o.textContent; U.copy(t,"已复制全部格式");}
    });
    calc();
  },

  /* Emoji */
  emoji(root){
    const G={
      "笑脸":[["😀","大笑"],["😁","露齿笑"],["😂","笑哭"],["🤣","打滚"],["😊","微笑"],["🙂","浅笑"],["😉","眨眼"],["😍","花痴"],["🥰","爱你"],["😘","飞吻"],["😜","调皮"],["🤪","发疯"],["🤨","挑眉"],["🧐","单片镜"],["😎","酷"],["🥳","庆祝"],["🤗","拥抱"],["🤔","思考"],["🤫","嘘"],["😴","睡"],["😪","困"],["🥱","哈欠"],["😭","大哭"],["😡","生气"],["🤯","爆炸"],["😱","尖叫"],["🥵","热"],["🥶","冷"],["😇","天使"],["👻","幽灵"],["🤖","机器人"],["💩","便便"]],
      "手势":[["👍","赞"],["👎","踩"],["👌","OK"],["✌️","剪刀手"],["🤟","摇滚"],["🤝","握手"],["👏","鼓掌"],["🙏","祈祷"],["💪","肌肉"],["☝️","食指"],["👇","下"],["👆","上"],["👈","左"],["👉","右"],["🙌","举手"],["🫶","爱心手"],["🤙","打电话"],["✋","停"]],
      "爱心":[["❤️","红心"],["🧡","橙心"],["💛","黄心"],["💚","绿心"],["💙","蓝心"],["💜","紫心"],["🖤","黑心"],["🤍","白心"],["💗","心跳"],["💕","两心"],["💞","旋转心"],["💘","丘比特"],["💝","礼心"],["❤️‍🔥","燃烧心"],["💔","心碎"],["❣️","感叹心"]],
      "科技":[["💻","笔记本"],["🖥️","台式机"],["⌨️","键盘"],["🖱️","鼠标"],["📱","手机"],["📲","手机箭头"],["💾","软盘"],["💿","光盘"],["📀","DVD"],["🖨️","打印机"],["📷","相机"],["📸","闪光照"],["🎥","摄像机"],["📺","电视"],["📡","天线"],["🔋","电池"],["🔌","插头"],["💡","灯泡"],["🔦","手电"],["📶","信号"],["🛰️","卫星"],["⌚","手表"],["🎧","耳机"],["🎮","手柄"],["🕹️","摇杆"],["💽","磁盘"],["🧠","大脑"],["🔍","搜索"],["🔧","扳手"],["⚙️","齿轮"]],
      "系统":[["✅","对勾"],["❌","叉"],["⚠️","警告"],["❗","感叹"],["❓","问号"],["🔴","红点"],["🟢","绿点"],["🔵","蓝点"],["⚪","白点"],["⚫","黑点"],["🟡","黄点"],["🟣","紫点"],["🟠","橙点"],["🟤","棕点"],["🔒","锁"],["🔓","开锁"],["🔑","钥匙"],["⏰","闹钟"],["📁","文件夹"],["📂","打开夹"],["📄","文件"],["🗑️","垃圾桶"],["⭐","星"],["🌟","亮星"],["🔥","火"],["✨","闪光"],["💥","爆炸"],["🚀","火箭"],["🎯","靶心"],["📌","图钉"],["🔔","铃"]].filter(Boolean),
      "箭头":[["➡️","右"],["⬅️","左"],["⬆️","上"],["⬇️","下"],["↗️","右上"],["↘️","右下"],["↙️","左下"],["↖️","左上"],["🔄","循环"],["🔁","重复"],["➰","卷"],["⤴️","折上"],["⤵️","折下"],["↩️","回车"],["↪️","换行"],["🔀","随机"],["🔃","上下循环"]],
      "符号":[["©","版权"],["®","注册"],["™","商标"],["✓","勾"],["✗","错"],["±","正负"],["×","乘"],["÷","除"],["≈","约等"],["≠","不等"],["≤","小等"],["≥","大等"],["∞","无限"],["→","箭头"],["♻","回收"],["⚡","闪电"],["☁","云"],["✔","粗勾"],["✖","粗错"],["〰","波浪"],["▪","方"],["▫","空方"],["●","圆"],["○","空圆"]]
    };
    root.innerHTML=`<div class="uf-field"><input type="text" id="emQ" placeholder="搜索表情名称，如 笑、心、箭头…"></div>
      <div id="emBox">${Object.entries(G).map(([k,v])=>
        `<h5 class="uf-sub">${k}</h5><div class="uf-emoji">${v.map(([e,n])=>
          `<button title="${n}" data-e="${e}">${e}</button>`).join("")}</div>`).join("")}</div>
      <div class="uf-field"><label>已选</label><input type="text" id="emSel" readonly placeholder="点击上方表情"></div>
      <p class="uf-tip">点击表情即可复制，已选区可查看历史。</p>`;
    let sel="";
    root.querySelectorAll(".uf-emoji button").forEach(b=>b.onclick=()=>{
      U.copy(b.dataset.e,"已复制 "+b.dataset.e);
      sel+=b.dataset.e; root.querySelector("#emSel").value=sel;
    });
    root.querySelector("#emQ").addEventListener("input",e=>{
      const q=e.target.value.trim().toLowerCase();
      root.querySelectorAll(".uf-sub").forEach(h=>{
        let box=h.nextSibling, any=false;
        box.querySelectorAll("button").forEach(b=>{
          const hit=!q || b.title.toLowerCase().includes(q);
          b.style.display=hit?"":"none"; if(hit)any=true;
        });
        h.style.display=any?"":"none"; box.style.display=any?"":"none";
      });
    });
  },

  /* 哈希 */
  hash(root){
    root.innerHTML=`
      <div class="uf-field"><label>输入文本</label><textarea id="haT" rows="3" placeholder="输入要计算摘要的文本"></textarea></div>
      <div class="uf-row"><button class="uf-btn primary" data-a="file">选择文件计算</button>
        <button class="uf-btn" data-a="cp">复制全部</button></div>
      <div class="uf-field"><label>或拖放文件到此处</label>
        <div id="haDrop" class="uf-drop">把文件拖到这里</div></div>
      <div id="haOut" class="uf-kv"></div>
      <p class="uf-tip">使用浏览器原生 Web Crypto，文件不会离开本机。大文件计算需几秒钟。</p>`;
    const out=root.querySelector("#haOut");
    const buf2h=b=>[...new Uint8Array(b)].map(x=>("0"+x.toString(16)).slice(-2)).join("");
    const run=async data=>{
      out.innerHTML=`<p class="uf-tip">计算中…</p>`;
      try{
        const rows=[];
        for(const alg of ["SHA-1","SHA-256","SHA-512"]){
          const t0=performance.now();
          const h=await crypto.subtle.digest(alg,data);
          rows.push([alg,buf2h(h),(performance.now()-t0).toFixed(0)+" ms"]);
        }
        out.innerHTML=rows.map(([k,v,t])=>
          `<div class="uf-kvi"><span>${k} <small>${t}</small></span><b data-v="${v}">${v}</b></div>`).join("")
          +`<p class="uf-tip">长度 ${data.byteLength.toLocaleString()} 字节 · 点击摘要可复制</p>`;
        out.querySelectorAll("b").forEach(b=>b.onclick=()=>U.copy(b.dataset.v,"已复制 "+b.dataset.v.slice(0,12)+"…"));
      }catch(e){ out.innerHTML=`<p class="uf-tip bad">计算失败</p>`; }
    };
    root.querySelector("#haT").addEventListener("input",e=>{
      e.target.value? run(new TextEncoder().encode(e.target.value)) : (out.innerHTML="");
    });
    const onFile=f=>{ if(f) run(f.arrayBuffer? f.arrayBuffer(): new Response(f).arrayBuffer()); };
    root.querySelector('[data-a="file"]').onclick=()=>{
      const i=document.createElement("input"); i.type="file";
      i.onchange=e=>onFile(e.target.files[0]); i.click();};
    root.querySelector('[data-a="cp"]').onclick=()=>U.copy(out.textContent,"已复制全部摘要");
    const dp=root.querySelector("#haDrop");
    dp.ondragover=e=>{e.preventDefault();dp.classList.add("on");};
    dp.ondragleave=()=>dp.classList.remove("on");
    dp.ondrop=e=>{e.preventDefault();dp.classList.remove("on");onFile(e.dataTransfer.files[0]);};
  },

  /* 图片格式 */
  imgFmt(root){
    root.innerHTML=`
      <div class="uf-field"><label>选择或拖入图片</label>
        <div id="ifDrop" class="uf-drop">点击选择，或把图片拖到这里</div></div>
      <div class="uf-grid">
        <div class="uf-field"><label>输出格式</label><select id="ifF">
          <option value="image/webp">WebP</option><option value="image/jpeg">JPEG</option>
          <option value="image/png">PNG</option><option value="image/bmp">BMP</option>
          <option value="image/gif">GIF</option></select></div>
        <div class="uf-field"><label>画质 (JPEG/WebP)</label><input type="range" id="ifQ" min="10" max="100" value="92"></div>
      </div>
      <div class="uf-row"><button class="uf-btn primary" data-a="go">开始转换</button>
        <button class="uf-btn" data-a="dl">下载结果</button></div>
      <div id="ifPrev" class="uf-prev"></div>
      <p class="uf-tip">全部在本地用 Canvas 处理，图片不上传。</p>`;
    let img=null, outBlob=null;
    const dp=root.querySelector("#ifDrop");
    const load=f=>{ if(!f||!f.type.startsWith("image/"))return;
      const r=new FileReader();
      r.onload=()=>{ const im=new Image();
        im.onload=()=>{img=im;outBlob=null;
          dp.textContent=`${f.name} · ${im.naturalWidth}×${im.naturalHeight} · ${(f.size/1024).toFixed(0)} KB`;
          dp.classList.add("ok");};
        im.src=r.result;};
      r.readAsDataURL(f);};
    dp.onclick=()=>{const i=document.createElement("input");i.type="file";i.accept="image/*";
      i.onchange=e=>load(e.target.files[0]);i.click();};
    dp.ondragover=e=>{e.preventDefault();dp.classList.add("on");};
    dp.ondragleave=()=>dp.classList.remove("on");
    dp.ondrop=e=>{e.preventDefault();dp.classList.remove("on");load(e.dataTransfer.files[0]);};
    root.querySelector('[data-a="go"]').onclick=()=>{
      if(!img){root.querySelector("#ifPrev").innerHTML=`<p class="uf-tip bad">请先选择图片</p>`;return;}
      const t=root.querySelector("#ifF").value, q=parseFloat(root.querySelector("#ifQ").value)/100;
      const c=document.createElement("canvas"); c.width=img.naturalWidth; c.height=img.naturalHeight;
      const x=c.getContext("2d");
      if(t==="image/jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);}
      x.drawImage(img,0,0);
      c.toBlob(b=>{
        outBlob=b;
        const ext={ "image/webp":"webp","image/jpeg":"jpg","image/png":"png","image/bmp":"bmp","image/gif":"gif"}[t];
        root.querySelector("#ifPrev").innerHTML=
          `<img src="${URL.createObjectURL(b)}" alt="预览"><p class="uf-tip">${c.width}×${c.height} · ${(b.size/1024).toFixed(1)} KB · .${ext}</p>`;
      },t,q);
    };
    root.querySelector('[data-a="dl"]').onclick=()=>{
      if(!outBlob){root.querySelector("#ifPrev").innerHTML=`<p class="uf-tip bad">请先转换</p>`;return;}
      const ext=(root.querySelector("#ifF").value.split("/")[1]||"png").replace("jpeg","jpg");
      const a=document.createElement("a"); a.href=URL.createObjectURL(outBlob);
      a.download="converted."+ext; document.body.appendChild(a); a.click();
      document.body.removeChild(a);
      if(typeof toast==="function") toast("已开始下载");
    };
  },

  /* IP 查询 */
  ipQuery(root){
    root.innerHTML=`
      <div class="uf-row"><input type="text" id="ipIn" placeholder="输入 IPv4 地址，如 8.8.8.8" style="flex:1">
        <button class="uf-btn primary" data-a="go">查询</button>
        <button class="uf-btn" data-a="me">查我的 IP</button></div>
      <div id="ipOut" class="uf-kv"></div>
      <p class="uf-tip">数据来自公共接口，仅供参考。国内用户查询结果可能返回国外位置属正常现象（数据库偏差）。</p>`;
    const o=root.querySelector("#ipOut"), i=root.querySelector("#ipIn");
    const show=d=>{
      const rows=[["IP",d.ip||d.query],["国家",d.country||"—"],["地区",d.regionName||d.region||"—"],
        ["城市",d.city||"—"],["运营商/组织",d.org||d.isp||"—"],["时区",d.timezone||"—"],
        ["经纬度",(d.lat&&d.lon)? d.lat+", "+d.lon:"—"]];
      o.innerHTML=rows.map(([k,v])=>`<div class="uf-kvi"><span>${k}</span><b>${v||"—"}</b></div>`).join("");
    };
    const q=async ip=>{
      o.innerHTML=`<p class="uf-tip">查询中…</p>`;
      try{
        const r=await fetch("https://ip-api.com/json/"+encodeURIComponent(ip||"")+"?fields=66846719");
        const d=await r.json();
        if(d.status==="fail") o.innerHTML=`<p class="uf-tip bad">查询失败：${d.message||"无效的 IP"}</p>`;
        else show(d);
      }catch(e){ o.innerHTML=`<p class="uf-tip bad">请求失败，可能被网络或广告拦截器拦截</p>`; }
    };
    root.querySelector('[data-a="go"]').onclick=()=>i.value.trim()? q(i.value.trim()):(o.innerHTML=`<p class="uf-tip bad">请输入 IP</p>`);
    root.querySelector('[data-a="me"]').onclick=()=>q("");
    i.addEventListener("keydown",e=>{if(e.key==="Enter")root.querySelector('[data-a="go"]').click();});
  },

  /* JSON */
  json(root){
    root.innerHTML=`
      <div class="uf-grid">
        <div class="uf-field"><label>输入 JSON</label>
          <textarea id="jsIn" rows="12" placeholder='粘贴 JSON，如 {"a":1}'></textarea></div>
        <div class="uf-field"><label>结果</label>
          <textarea id="jsOut" rows="12" readonly></textarea></div>
      </div>
      <div class="uf-row">
        <button class="uf-btn primary" data-a="fmt">美化</button>
        <button class="uf-btn" data-a="min">压缩</button>
        <button class="uf-btn" data-a="sort">按键排序美化</button>
        <button class="uf-btn" data-a="cp">复制</button>
        <button class="uf-btn" data-a="dl">下载 .json</button>
      </div>
      <div id="jsMsg" class="uf-tip"></div>`;
    const a=root.querySelector("#jsIn"), b=root.querySelector("#jsOut"), m=root.querySelector("#jsMsg");
    const sortK=o=>Array.isArray(o)? o.map(sortK):
      (o&&typeof o==="object")? Object.keys(o).sort().reduce((r,k)=>(r[k]=sortK(o[k]),r),{}):o;
    root.querySelectorAll("[data-a]").forEach(x=>x.onclick=()=>{
      const t=x.dataset.a;
      if(t==="cp"){U.copy(b.value||a.value,"已复制");return;}
      if(t==="dl"){U.dl("data.json",b.value||a.value,"application/json");return;}
      try{
        const v=JSON.parse(a.value);
        b.value = t==="min"? JSON.stringify(v) : JSON.stringify(t==="sort"?sortK(v):v,null,2);
        const s=JSON.stringify(v);
        m.innerHTML=`✓ 合法 JSON · ${s.length.toLocaleString()} 字符 · ${Object.keys(v).length||v.length||0} 个顶层成员`;
        m.className="uf-tip ok";
      }catch(e){
        m.innerHTML=`✗ 解析失败：${e.message}`;
        m.className="uf-tip bad"; b.value="";
      }
    });
    a.addEventListener("input",()=>{ if(!a.value.trim()){b.value="";m.textContent="";} });
  },

  /* 公网 IP */
  myIp(root){
    root.innerHTML=`<div id="miBox" class="uf-kv"><p class="uf-tip">获取中…</p></div>
      <div class="uf-row"><button class="uf-btn" data-a="cp">复制 IP</button>
      <button class="uf-btn" data-a="again">重新获取</button></div>
      <p class="uf-tip">同时给出浏览器可见信息（UA、语言、屏幕、时区），这些数据全部在本地读取。</p>
      <div id="miLocal" class="uf-kv"></div>`;
    const box=root.querySelector("#miBox");
    const navi=root.querySelector("#miLocal");
    const g=()=>{
      const s=screen, nav=navigator;
      navi.innerHTML=[
        ["User-Agent",nav.userAgent],["语言",nav.language],["平台",nav.platform],
        ["屏幕",`${s.width}×${s.height}`],["可用区域",`${s.availWidth}×${s.availHeight}`],
        ["色深",s.colorDepth+" bit"],["时区",Intl.DateTimeFormat().resolvedOptions().timeZone],
        ["硬件并发",(nav.hardwareConcurrency||"—")+" 核"],["Cookie",nav.cookieEnabled?"已启用":"已禁用"],
        ["DO_NOT_TRACK",(nav.doNotTrack||"未设置")]
      ].map(([k,v])=>`<div class="uf-kvi"><span>${k}</span><b>${v}</b></div>`).join("");
    };
    const get=async()=>{
      box.innerHTML=`<p class="uf-tip">获取中…</p>`;
      const eps=[
        ["https://api.ipify.org?format=json",d=>d.ip],
        ["https://ipapi.co/json/",d=>d.ip],
        ["https://api.seeip.org/jsonip",d=>d.ip]
      ];
      for(const [u,f] of eps){
        try{
          const r=await fetch(u,{cache:"no-store"}); const d=await r.json();
          const ip=f(d); if(ip){ showIp(ip); return; }
        }catch(e){}
      }
      box.innerHTML=`<p class="uf-tip bad">获取失败，可能被网络或广告拦截器拦截</p>`;
    };
    const showIp=async ip=>{
      box.innerHTML=`<div class="uf-kvi"><span>公网 IP</span><b data-v="${ip}">${ip}</b></div><p class="uf-tip">查询归属地…</p>`;
      try{
        const r=await fetch(`https://ip-api.com/json/${ip}?fields=66846719`); const d=await r.json();
        box.innerHTML=`<div class="uf-kvi"><span>公网 IP</span><b data-v="${ip}">${ip}</b></div>`+
          [["国家",d.country],["地区",d.regionName],["城市",d.city],["运营商",d.org||d.isp],["时区",d.timezone]]
          .map(([k,v])=>`<div class="uf-kvi"><span>${k}</span><b>${v||"—"}</b></div>`).join("");
      }catch(e){}
    };
    root.querySelector('[data-a="cp"]').onclick=()=>{
      const b=box.querySelector("b"); b? U.copy(b.dataset.v,"已复制 "+b.dataset.v):U.copy("","暂无内容");};
    root.querySelector('[data-a="again"]').onclick=get;
    g(); get();
  },

  /* 密码生成 */
  pwd(root){
    root.innerHTML=`
      <div class="uf-grid">
        <div class="uf-field"><label>长度</label>
          <div class="uf-row"><input type="range" id="pwL" min="4" max="128" value="16">
          <input type="number" id="pwN" value="16" style="width:70px"></div></div>
        <div class="uf-field"><label>生成数量</label><input type="number" id="pwC" value="5" min="1" max="50"></div>
      </div>
      <div class="uf-grid4">
        <label><input type="checkbox" id="pwU" checked> 大写 A-Z</label>
        <label><input type="checkbox" id="pwLw" checked> 小写 a-z</label>
        <label><input type="checkbox" id="pwD" checked> 数字 0-9</label>
        <label><input type="checkbox" id="pwS" checked> 符号 !@#$</label>
      </div>
      <div class="uf-field"><label>排除易混淆字符 (0O1lI)</label><input type="checkbox" id="pwX"></div>
      <div class="uf-row"><button class="uf-btn primary" data-a="go">生成</button>
        <button class="uf-btn" data-a="cp">复制全部</button></div>
      <div id="pwOut" class="uf-list"></div>
      <p class="uf-tip">使用 crypto.getRandomValues 密码学级随机数，本地生成。</p>`;
    const $=id=>root.querySelector(id);
    const sync=(a,b)=>{$(a).addEventListener("input",()=>$(b).value=$(a).value);};
    sync("#pwL","#pwN"); sync("#pwN","#pwL");
    const gen=()=>{
      let U_="ABCDEFGHIJKLMNOPQRSTUVWXYZ",L="abcdefghijklmnopqrstuvwxyz",D="0123456789",S="!@#$%^&*?-_+=~";
      if($("#pwX").checked){U_=U_.replace(/[OI]/g,"");L=L.replace(/[l]/g,"");D=D.replace(/[01]/g,"");}
      let pool=""; if($("#pwU").checked)pool+=U_; if($("#pwLw").checked)pool+=L;
      if($("#pwD").checked)pool+=D; if($("#pwS").checked)pool+=S;
      if(!pool){root.querySelector("#pwOut").innerHTML=`<p class="uf-tip bad">请至少选一类字符</p>`;return;}
      const n=Math.max(4,Math.min(128,parseInt($("#pwN").value)||16));
      const c=Math.max(1,Math.min(50,parseInt($("#pwC").value)||5));
      const arr=new Uint32Array(n*c);
      crypto.getRandomValues(arr);
      let out=""; let k=0;
      const must=[ $("#pwU").checked?U_:null, $("#pwLw").checked?L:null, $("#pwD").checked?D:null, $("#pwS").checked?S:null].filter(Boolean);
      for(let i=0;i<c;i++){
        let s="";
        for(let j=0;j<n;j++) s+=pool[arr[k++]%pool.length];
        for(let j=0;j<must.length;j++){   // 保证每类至少一个
          const pos=arr[k++]%n, ch=must[j][arr[k++]%must[j].length];
          s=s.slice(0,pos)+ch+s.slice(pos+1);
        }
        const bits=Math.round(pool.length? n*Math.log2(pool.length):0);
        out+=`<div class="uf-pw"><code>${s}</code><span class="uf-str">${bits} bit</span>
          <button data-c="${s}">复制</button></div>`;
      }
      root.querySelector("#pwOut").innerHTML=out;
      root.querySelectorAll("#pwOut button").forEach(b=>b.onclick=()=>U.copy(b.dataset.c,"已复制密码"));
    };
    root.querySelectorAll("input").forEach(e=>{ if(e.type!=="button") e.addEventListener("input",gen);});
    root.querySelector('[data-a="go"]').onclick=gen;
    root.querySelector('[data-a="cp"]').onclick=()=>{
      const t=[...root.querySelectorAll("#pwOut code")].map(c=>c.textContent).join("\n");
      t? U.copy(t,"已复制全部密码"):gen();};
    gen();
  },

  /* 二维码 */
  qrcode(root){
    root.innerHTML=`
      <div class="uf-field"><label>文本内容或网址</label>
        <textarea id="qrT" rows="3" placeholder="https://BloggerZ.cn"></textarea></div>
      <div class="uf-grid">
        <div class="uf-field"><label>尺寸 (px)</label><input type="number" id="qrS" value="320" min="128" max="1024"></div>
        <div class="uf-field"><label>容错级别</label><select id="qrE">
          <option value="L">L (7%)</option><option value="M" selected>M (15%)</option>
          <option value="Q">Q (25%)</option><option value="H">H (30%)</option></select></div>
      </div>
      <div class="uf-row"><button class="uf-btn primary" data-a="go">生成</button>
        <button class="uf-btn" data-a="png">下载 PNG</button>
        <button class="uf-btn" data-a="cp">复制图片</button></div>
      <div id="qrPrev" class="uf-prev"><p class="uf-tip">生成后会显示在这里</p></div>
      <p class="uf-tip">本地生成，不经过服务器。需要联网加载二维码库。</p>`;
    let cv=null;
    const draw=()=>{
      const t=root.querySelector("#qrT").value.trim();
      if(!t){root.querySelector("#qrPrev").innerHTML=`<p class="uf-tip bad">请输入内容</p>`;return;}
      if(typeof QRCode==="undefined"){
        root.querySelector("#qrPrev").innerHTML=`<p class="uf-tip">二维码库加载中…若一直失败请检查网络</p>`;return;}
      const s=parseInt(root.querySelector("#qrS").value)||320;
      const tmp=document.createElement("canvas");
      QRCode.toCanvas(tmp,t,{width:s,margin:2,errorCorrectionLevel:root.querySelector("#qrE").value},err=>{
        if(err){root.querySelector("#qrPrev").innerHTML=`<p class="uf-tip bad">生成失败：内容过长？</p>`;return;}
        cv=tmp;
        root.querySelector("#qrPrev").innerHTML="";
        root.querySelector("#qrPrev").appendChild(tmp);
        const p=document.createElement("p"); p.className="uf-tip";
        p.textContent=`${tmp.width}×${tmp.height} · ${t.length} 字符`;
        root.querySelector("#qrPrev").appendChild(p);
      });
    };
    root.querySelector('[data-a="go"]').onclick=draw;
    root.querySelector("#qrT").addEventListener("input",()=>{if(root.querySelector("#qrT").value.trim())draw();});
    root.querySelector('[data-a="png"]').onclick=()=>{
      if(!cv){draw();return;}
      const a=document.createElement("a"); a.href=cv.toDataURL("image/png");
      a.download="qrcode.png"; document.body.appendChild(a); a.click(); document.body.removeChild(a);};
    root.querySelector('[data-a="cp"]').onclick=()=>{
      if(!cv){draw();return;}
      try{ cv.toBlob(b=>{navigator.clipboard.write([new ClipboardItem({"image/png":b})])
        .then(()=>typeof toast==="function"&&toast("已复制图片")).catch(()=>U.copy(cv.toDataURL(),"已复制 DataURI"));});
      }catch(e){U.copy(cv.toDataURL(),"已复制 DataURI");}};
  },

  /* 二维码识别 */
  qrRead(root){
    root.innerHTML=`
      <div class="uf-row">
        <button class="uf-btn primary" data-a="up">上传图片识别</button>
        <button class="uf-btn" data-a="cam">打开摄像头</button>
        <button class="uf-btn" data-a="stop">停止</button></div>
      <div id="qdDrop" class="uf-drop">拖入二维码图片</div>
      <video id="qdV" playsinline style="max-width:100%;display:none"></video>
      <canvas id="qdC" style="display:none"></canvas>
      <div id="qdOut" class="uf-list"></div>
      <p class="uf-tip">用 jsQR 在本地解码，图片不上传。</p>`;
    let stream=null, raf=null, busy=false;
    const V=root.querySelector("#qdV"), C=root.querySelector("#qdC"), out=root.querySelector("#qdOut");
    const got=(txt)=>{
      if(!txt) return;
      if(out.querySelector(`[data-c="${CSS.escape?CSS.escape(txt):txt}"]`)) return;
      out.innerHTML=`<div class="uf-pw"><code>${txt.replace(/</g,"&lt;")}</code>
        <button data-c="${txt.replace(/"/g,"&quot;")}">复制</button>
        ${/^https?:/i.test(txt)?`<a class="uf-btn" href="${txt.replace(/"/g,"&quot;")}" target="_blank" rel="noopener">打开</a>`:""}</div>`+out.innerHTML;
      out.querySelectorAll("button[data-c]").forEach(b=>b.onclick=()=>U.copy(b.dataset.c,"已复制"));
      if(typeof toast==="function") toast("识别成功");
    };
    const decodeCanvas=()=>{
      if(typeof jsQR==="undefined"){out.innerHTML=`<p class="uf-tip bad">解码库加载失败，请检查网络</p>`;return;}
      const w=C.width=C.width, h=C.height;
      const d=C.getContext("2d").getImageData(0,0,w,h);
      const r=jsQR(d.data,w,h);
      if(r) got(r.data);
    };
    const onImg=img=>{
      const c=C.getContext("2d");
      C.width=img.naturalWidth||img.width; C.height=img.naturalHeight||img.height;
      c.drawImage(img,0,0,C.width,C.height);
      decodeCanvas();
      if(!out.innerHTML) out.innerHTML=`<p class="uf-tip bad">没识别到二维码，试试更清晰的图</p>`;
    };
    root.querySelector('[data-a="up"]').onclick=()=>{
      const i=document.createElement("input"); i.type="file"; i.accept="image/*";
      i.onchange=e=>{const f=e.target.files[0]; if(!f)return;
        const im=new Image(); im.onload=()=>onImg(im);
        im.src=URL.createObjectURL(f);}; i.click();};
    const dp=root.querySelector("#qdDrop");
    dp.onclick=()=>root.querySelector('[data-a="up"]').click();
    dp.ondragover=e=>{e.preventDefault();dp.classList.add("on");};
    dp.ondragleave=()=>dp.classList.remove("on");
    dp.ondrop=e=>{e.preventDefault();dp.classList.remove("on");
      const f=e.dataTransfer.files[0]; if(!f)return;
      const im=new Image(); im.onload=()=>onImg(im); im.src=URL.createObjectURL(f);};
    const stop=()=>{
      if(raf)cancelAnimationFrame(raf); raf=null;
      if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
      V.style.display="none"; V.srcObject=null;
    };
    root.querySelector('[data-a="stop"]').onclick=()=>{stop();out.innerHTML=`<p class="uf-tip">已停止</p>`;};
    root.querySelector('[data-a="cam"]').onclick=async()=>{
      try{
        stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
        V.srcObject=stream; V.style.display="block"; await V.play();
        const cx=C.getContext("2d");
        const loop=()=>{
          if(!stream)return;
          if(!busy&&V.readyState===4){
            busy=true;
            C.width=V.videoWidth; C.height=V.videoHeight;
            cx.drawImage(V,0,0,C.width,C.height);
            if(typeof jsQR!=="undefined"){
              const d=cx.getImageData(0,0,C.width,C.height);
              const r=jsQR(d.data,C.width,C.height);
              if(r) got(r.data);
            }
            busy=false;
          }
          raf=requestAnimationFrame(loop);
        };
        loop();
      }catch(e){ out.innerHTML=`<p class="uf-tip bad">无法访问摄像头：请检查权限，或用 https 打开</p>`; }
    };
    if(root._onDestroy) root._onDestroy=stop;
    window.addEventListener("beforeunload",stop);
  },

  /* 文本工具 */
  text(root){
    root.innerHTML=`
      <textarea id="txIn" rows="8" placeholder="粘贴文本，下方统计与处理会实时更新"></textarea>
      <div id="txStat" class="uf-stat"></div>
      <div class="uf-row">
        <button class="uf-btn" data-a="up">转大写</button>
        <button class="uf-btn" data-a="lo">转小写</button>
        <button class="uf-btn" data-a="cap">首字母大写</button>
        <button class="uf-btn" data-a="trim">去首尾空格</button>
        <button class="uf-btn" data-a="nl">合并多余空行</button>
        <button class="uf-btn" data-a="cjk">加中英文空格</button>
        <button class="uf-btn" data-a="uncjk">删中英文空格</button>
        <button class="uf-btn" data-a="num">加行号</button>
        <button class="uf-btn" data-a="rev">行序反转</button>
        <button class="uf-btn" data-a="ded">去重行</button>
        <button class="uf-btn" data-a="cp">复制</button>
        <button class="uf-btn" data-a="clr">清空</button>
      </div>`;
    const t=root.querySelector("#txIn"), s=root.querySelector("#txStat");
    const stat=()=>{
      const v=t.value;
      const cn=(v.match(/[\u4e00-\u9fa5]/g)||[]).length;
      const en=(v.match(/[a-zA-Z0-9]/g)||[]).length;
      const sp=(v.match(/\s/g)||[]).length;
      const lines=v? v.split(/\r?\n/).length:0;
      const bytes=new TextEncoder().encode(v).length;
      s.innerHTML=[[ "字符数",v.length],["中文",cn],["字母数字",en],["空白符",sp],
        ["行数",lines],["段落",v.split(/\n\s*\n/).filter(x=>x.trim()).length||0],
        ["字节(UTF-8)",bytes],["阅读约",Math.max(1,Math.ceil(v.length/400))+" 分钟"]]
        .map(([k,v2])=>`<div class="uf-sti"><b>${v2}</b><span>${k}</span></div>`).join("");
    };
    t.addEventListener("input",stat);
    root.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{
      const a=b.dataset.a, v=t.value;
      const L=s=>s.split(/\r?\n/);
      const map={
        up:()=>v.toUpperCase(), lo:()=>v.toLowerCase(),
        cap:()=>v.replace(/\b[a-z]/g,c=>c.toUpperCase()),
        trim:()=>v.trim(),
        nl:()=>v.replace(/\n{3,}/g,"\n\n"),
        cjk:()=>v.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"),
        uncjk:()=>v.replace(/([\u4e00-\u9fa5])\s+([a-zA-Z0-9])/g,"$1$2").replace(/([a-zA-Z0-9])\s+([\u4e00-\u9fa5])/g,"$1$2"),
        num:()=>L(v).map((x,i)=>(i+1)+". "+x).join("\n"),
        rev:()=>L(v).reverse().join("\n"),
        ded:()=>[...new Set(L(v))].join("\n"),
        clr:()=>""
      };
      if(a==="cp"){U.copy(v,"已复制文本");return;}
      t.value=(map[a]||(()=>v))(); stat();
    });
    stat();
  },

  /* 文字生成图片 */
  textImg(root){
    root.innerHTML=`
      <div class="uf-field"><label>文字内容</label>
        <textarea id="tiT" rows="3" placeholder="输入要生成图片的文字">BloggerZ</textarea></div>
      <div class="uf-grid">
        <div class="uf-field"><label>字号</label><input type="number" id="tiS" value="64" min="12" max="200"></div>
        <div class="uf-field"><label>字体</label><select id="tiF">
          <option value="sans-serif">无衬线（默认）</option>
          <option value="serif">衬线</option>
          <option value="monospace">等宽</option></select></div>
        <div class="uf-field"><label>文字颜色</label><input type="color" id="tiC" value="#ffffff"></div>
        <div class="uf-field"><label>背景颜色</label><input type="color" id="tiB" value="#000000"></div>
        <div class="uf-field"><label>内边距</label><input type="number" id="tiP" value="40" min="0" max="200"></div>
        <div class="uf-field"><label>行高倍数</label><input type="number" id="tiL" value="1.4" min="1" max="3" step="0.1"></div>
      </div>
      <div class="uf-row"><button class="uf-btn primary" data-a="go">生成</button>
        <button class="uf-btn" data-a="dl">下载 PNG</button>
        <button class="uf-btn" data-a="cp">复制图片</button></div>
      <div id="tiPrev" class="uf-prev"></div>`;
    let cv=null;
    const draw=()=>{
      const txt=root.querySelector("#tiT").value||" ";
      const s=parseFloat(root.querySelector("#tiS").value)||64;
      const f=root.querySelector("#tiF").value, c=root.querySelector("#tiC").value,
            b=root.querySelector("#tiB").value, p=parseFloat(root.querySelector("#tiP").value)||0,
            lh=parseFloat(root.querySelector("#tiL").value)||1.4;
      const cv2=document.createElement("canvas");
      const x=cv2.getContext("2d");
      x.font=`${s}px ${f}`;
      const lines=txt.split(/\r?\n/);
      let mw=0; lines.forEach(L=>{mw=Math.max(mw,x.measureText(L).width);});
      cv2.width=Math.ceil(mw+p*2); cv2.height=Math.ceil(lines.length*s*lh+p*2);
      const g=cv2.getContext("2d");
      g.fillStyle=b; g.fillRect(0,0,cv2.width,cv2.height);
      g.font=`${s}px ${f}`; g.fillStyle=c; g.textBaseline="top";
      lines.forEach((L,i)=>g.fillText(L,p,p+i*s*lh));
      cv=cv2;
      const prev=root.querySelector("#tiPrev");
      prev.innerHTML=""; prev.appendChild(cv2);
      const q=document.createElement("p"); q.className="uf-tip";
      q.textContent=`${cv2.width}×${cv2.height} px`; prev.appendChild(q);
    };
    root.querySelectorAll("#tiT,#tiS,#tiF,#tiC,#tiB,#tiP,#tiL").forEach(e=>e.addEventListener("input",draw));
    root.querySelector('[data-a="go"]').onclick=draw;
    root.querySelector('[data-a="dl"]').onclick=()=>{
      if(!cv)draw();
      const a=document.createElement("a"); a.href=cv.toDataURL("image/png");
      a.download="text.png"; document.body.appendChild(a); a.click(); document.body.removeChild(a);};
    root.querySelector('[data-a="cp"]').onclick=()=>{
      if(!cv)draw();
      try{cv.toBlob(bl=>navigator.clipboard.write([new ClipboardItem({"image/png":bl})])
        .then(()=>typeof toast==="function"&&toast("已复制图片")));}
      catch(e){U.copy(cv.toDataURL(),"已复制 DataURI");}};
    draw();
  },

  /* 时间戳转换 */
  ts(root){
    const P=(t)=>String(t).padStart(2,'0');
    const fmt=(d)=>d.getFullYear()+'-'+P(d.getMonth()+1)+'-'+P(d.getDate())+' '+P(d.getHours())+':'+P(d.getMinutes())+':'+P(d.getSeconds());
    const out=(id,items)=>{const el=root.querySelector('#'+id);el.innerHTML=items.map(([k,v])=>'<div class="uf-kvi"><span>'+k+'</span><b>'+v+'</b></div>').join('');};
    const d2t=()=>{const v=root.querySelector('#tsIn').value.trim();if(!v)return out('tsOut',[['提示','请输入时间戳']]);
      const n=Number(v);if(!/^-?\d+(\.\d+)?$/.test(v)||!isFinite(n))return out('tsOut',[['提示','格式不对，请输入秒级时间戳（10 位）']]);
      const d=new Date(n<1e12?n*1000:n);if(isNaN(d))return out('tsOut',[['提示','无效时间戳']]);
      out('tsOut',[['秒级时间戳',Math.floor(d.getTime()/1000)],['毫秒时间戳',d.getTime()],['本地时间',fmt(d)],['ISO 8601',d.toISOString()],['中文',d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日 '+P(d.getHours())+':'+P(d.getMinutes())]]);};
    const t2d=()=>{let t=root.querySelector('#tsTxt').value.trim();const dv=root.querySelector('#tsD').value;
      if(dv){const d=new Date(dv);if(!isNaN(d))t=d.getFullYear()+'-'+P(d.getMonth()+1)+'-'+P(d.getDate())+' '+P(d.getHours())+':'+P(d.getMinutes());}
      if(!t)return out('tsOut2',[['提示','请输入日期或选择日期时间']]);
      let s=t.replace(/年|月/g,'-').replace(/日/g,'').replace(/\//g,'-').trim();
      let d=new Date(s);if(isNaN(d))d=new Date(s.replace(/-/g,'/'));
      if(isNaN(d))return out('tsOut2',[['提示','无法识别该日期']]);
      out('tsOut2',[['秒级时间戳',Math.floor(d.getTime()/1000)],['毫秒时间戳',d.getTime()],['本地时间',fmt(d)],['ISO 8601',d.toISOString()]]);};
    root.innerHTML=`
      <div class="uf-card">
        <div class="uf-field"><label>Unix 时间戳（秒）</label><input id="tsIn" placeholder="例如 1700000000"></div>
        <div class="uf-row"><button class="uf-btn primary" data-a="d2t">转日期</button></div>
        <div id="tsOut" class="uf-kv"></div>
      </div>
      <div class="uf-card">
        <div class="uf-field"><label>日期转时间戳</label>
          <div class="uf-row2"><input id="tsTxt" placeholder="例如 2026-12-15 或 2026年12月15日 12:30"><input type="datetime-local" id="tsD"></div></div>
        <div class="uf-row"><button class="uf-btn primary" data-a="t2d">转时间戳</button></div>
        <div id="tsOut2" class="uf-kv"></div>
      </div>
      <p class="uf-tip">按浏览器本地时区显示，时间戳为秒（10 位）。日期必须有完整的年月日，如果不输入时间，那么就按照每一天的 00:00:00 来算。</p>`;
    root.querySelector('#tsIn').value=Math.floor(Date.now()/1000);d2t();
    root.querySelector('[data-a="d2t"]').onclick=d2t;root.querySelector('[data-a="t2d"]').onclick=t2d;
    root.querySelector('#tsIn').oninput=d2t;root.querySelector('#tsTxt').oninput=t2d;root.querySelector('#tsD').onchange=t2d;
  },

  ua(root){
    root.innerHTML=`<div id="uaOut" class="uf-kv"></div>
      <div class="uf-field"><label>特性支持</label><div id="uaFeat" class="uf-stat"></div></div>
      <div class="uf-row"><button class="uf-btn" data-a="cp">复制 UA</button></div>`;
    const n=navigator;
    let name="未知",ver="";
    const u=n.userAgent;
    const m=[
      [/Edg\/([\d.]+)/,"Edge"],[/OPR\/([\d.]+)/,"Opera"],[/Firefox\/([\d.]+)/,"Firefox"],
      [/Chrome\/([\d.]+)/,"Chrome"],[/Safari\/([\d.]+)/,"Safari"]
    ];
    for(const [r,nm] of m){const x=u.match(r); if(x){name=nm;ver=x[1]||"";break;}}
    let os="未知";
    if(/Windows NT 10/.test(u))os="Windows 10/11"; else if(/Windows NT 6.3/.test(u))os="Windows 8.1";
    else if(/Windows NT 6.1/.test(u))os="Windows 7"; else if(/Android/.test(u))os="Android";
    else if(/iPhone|iPad|iPod/.test(u))os="iOS/iPadOS"; else if(/Mac OS X/.test(u))os="macOS";
    else if(/Linux/.test(u))os="Linux";
    const devType=/Mobile|Android|iPhone|iPad|iPod/i.test(u)?(/iPad|Tablet/i.test(u)?"Tablet":"Mobile"):"Desktop";
    let model="\u4e0d\u9002\u7528";
    const dm=u.match(/(iPhone|iPad|iPod)[\s\/]?([\d_,]+)?/);
    if(dm)model=dm[1]+(dm[2]?" "+dm[2].replace(/_/g,"."):"");
    else if(/Android/.test(u)){const am=u.match(/Android[\d.;\s]*;\s*([^);)]+)/);model=am?am[1].trim():"Android \u8bbe\u5907";}
    const rows=[["\u6d4f\u89c8\u5668",(name==="Chrome"?"Google Chrome":name)+(ver?" "+ver:"")],["\u6d4f\u89c8\u5668\u7248\u672c",ver||"\u672a\u77e5"],["\u64cd\u4f5c\u7cfb\u7edf",os==="Windows 10/11"?"Windows 10 / 11":os],["\u8bbe\u5907\u7c7b\u578b",devType],["\u8bbe\u5907\u578b\u53f7",model],["\u5f15\u64ce",/WebKit/i.test(u)?"WebKit":"\u5176\u4ed6"],
      ["User-Agent",u],["语言",n.language+" / "+(n.languages||[]).join(",")],["平台",n.platform],
      ["Cookie",n.cookieEnabled?"启用":"禁用"],["Do Not Track",n.doNotTrack||"未设置"],
      ["硬件并发",(n.hardwareConcurrency||"—")+" 核"],["内存",(n.deviceMemory||"—")+" GB (approx)"],
      ["触点数",(n.maxTouchPoints||0)],["屏幕",`${screen.width}×${screen.height} @${screen.colorDepth}bit`],
      ["视口",`${innerWidth}×${innerHeight}`],["DPR",(devicePixelRatio||1)],
      ["时区",Intl.DateTimeFormat().resolvedOptions().timeZone],
      ["联网状态",n.onLine?"在线":"离线"],["referrer",document.referrer||"(无)"]];
    root.querySelector("#uaOut").innerHTML=rows.map(([k,v])=>
      `<div class="uf-kvi"><span>${k}</span><b>${String(v).replace(/</g,"&lt;")}</b></div>`).join("");
    const feats=[["WebP",(()=>{const c=document.createElement("canvas");
        return c.toDataURL("image/webp").indexOf("webp")===5;})()],
      ["WebP 有损",(()=>{try{return document.createElement("canvas").toDataURL("image/webp",0.5).indexOf("webp")===5;}catch(e){return false;}})()],
      ["WebGL",!!window.WebGLRenderingContext],["WebGL2",!!window.WebGL2RenderingContext],
      ["WebCrypto",!!(crypto&&crypto.subtle)],["WebRTC",!!(n.mediaDevices&&n.mediaDevices.getUserMedia)],
      ["WebSocket","WebSocket" in window],["Fetch","fetch" in window],
      ["WebAssembly","WebAssembly" in window],["ServiceWorker","serviceWorker" in navigator],
      ["LocalStorage",(()=>{try{localStorage.setItem("_t","1");localStorage.removeItem("_t");return true;}catch(e){return false;}})()],
      ["Clipboard API",!!(n.clipboard)],["Fullscreen",!!document.fullscreenEnabled],
      ["FileReader",!!window.FileReader],["Canvas",!!document.createElement("canvas").getContext],
      ["Touch","ontouchstart" in window],["WebP 解码",false],["PDF 查看",n.mimeTypes&&!!n.mimeTypes["application/pdf"]],
      ["AVIF",(()=>{try{return document.createElement("canvas").toDataURL("image/avif").indexOf("avif")===5;}catch(e){return false;}})()]
    ].filter(x=>x[1]!=="undefined");
    root.querySelector("#uaFeat").innerHTML=feats.map(([k,v])=>
      `<div class="uf-sti ${v?"ok":"bad"}"><b>${v?"✓":"✗"}</b><span>${k}</span></div>`).join("");
    root.querySelector('[data-a="cp"]').onclick=()=>U.copy(u,"已复制 UA");
  },

  unit(root){
    const G={
      "长度":[["纳米",1e-9],["微米",1e-6],["毫米",0.001],["厘米",0.01],["分米",0.1],["米",1],["千米",1000],
              ["英寸",0.0254],["英尺",0.3048],["码",0.9144],["英里",1609.344],["海里",1852],["光年",9.4607e15],["市尺",0.333333],["里",500]],
      "重量":[["毫克",1e-6],["克",0.001],["千克",1],["吨",1000],["磅",0.453592],["盎司",0.0283495],
              ["英担",50.8023],["英吨",1016.05],["美吨",907.185],["市两",0.05],["市斤",0.5],["克拉",0.0002]],
      "面积":[["平方毫米",1e-6],["平方厘米",1e-4],["平方米",1],["平方千米",1e6],["公顷",1e4],["亩",666.667],
              ["平方英寸",0.00064516],["平方英尺",0.092903],["平方码",0.836127],["英亩",4046.86],["平方英里",2589988],["坪",3.30579]],
      "体积":[["毫升",0.001],["升",1],["立方米",1000],["立方厘米",0.001],["立方英寸",0.0163871],["立方英尺",28.3168],
              ["美加仑",3.78541],["英加仑",4.54609],["美品脱",0.473176],["英品脱",0.568261],["美液盎司",0.0295735]],
      "温度":null,
      "时间":[["毫秒",1],["秒",1000],["分钟",60000],["小时",3600000],["天",86400000],["周",604800000],
              ["月(30天)",2592000000],["年(365天)",31536000000],["世纪",3.1536e12]],
      "速度":[["米/秒",1],["千米/时",0.277778],["英里/时",0.44704],["节",0.514444],["马赫",340.29],["厘米/秒",0.01]],
      "数据":[["比特",0.125],["字节",1],["KB",1024],["MB",1048576],["GB",1073741824],["TB",1.0995e12],["PB",1.1259e15],["KiB",1024],["MiB",1048576],["GiB",1073741824]],
      "带宽":[["bps",1],["Kbps",1000],["Mbps",1e6],["Gbps",1e9],["Tbps",1e12],["B/s",8],["KB/s",8192],["MB/s",8388608],["GB/s",8.59e9]],
      "角度":[["度",1],["弧度",57.29578],["梯度",0.9],["分",0.016667],["秒",0.000278]],
      "压力":[["帕",1],["千帕",1000],["兆帕",1e6],["巴",100000],["毫巴",100],["标准大气压",101325],["psi",6894.76],["mmHg",133.322],["毫米水柱",9.80665]],
      "功率":[["瓦",1],["千瓦",1000],["马力(公制)",735.499],["马力(英制)",745.7],["毫瓦",0.001],["兆瓦",1e6],["BTU/时",0.293071]],
      "能量":[["焦耳",1],["千焦",1000],["卡路里",4.184],["千卡",4184],["千瓦时",3600000],["电子伏特",1.602e-19],["BTU",1055.06]],
      "频率":[["Hz",1],["kHz",1000],["MHz",1e6],["GHz",1e9],["THz",1e12],["rpm",0.016667]]
    };
    const TN=["摄氏度","华氏度","开尔文","兰氏度"];
    root.innerHTML=`
      <div class="uf-card"><h4 class="uf-h4">在线单位换算</h4>
        <div class="uf-row2">
          <div class="uf-field"><label>类别</label><select id="unG">${Object.keys(G).map(k=>`<option>${k}</option>`).join("")}</select></div>
          <div class="uf-field"><label>精度</label><input type="text" id="unP" placeholder="0-15，留空默认"></div>
        </div>
        <div class="uf-row2">
          <div class="uf-field"><label>数据</label><input type="number" id="unV" value="1" step="any" placeholder="输入数值"></div>
          <div class="uf-field"><label>&nbsp;</label><select id="unA"></select></div>
        </div>
        <div class="uf-row2">
          <div class="uf-field"><label>结果</label><input type="text" id="unR" readonly placeholder="换算结果"></div>
          <div class="uf-field"><label>&nbsp;</label><select id="unB"></select></div>
        </div>
        <div class="uf-row"><button class="uf-btn" data-a="sw">交换</button>
          <button class="uf-btn" data-a="cp">复制</button>
          <button class="uf-btn" data-a="cl">清空</button>
          <button class="uf-btn primary" data-a="go">换算</button></div>
      </div>
      <div id="unAll" class="uf-kv"></div>
      <p class="uf-tip">全部在本地运行。温度支持摄氏度、华氏度、开尔文、兰氏度互转；点击下方任意结果可复制。</p>`;
    const g=root.querySelector("#unG"), pv=root.querySelector("#unP"), v=root.querySelector("#unV"),
          a=root.querySelector("#unA"), b=root.querySelector("#unB"), r=root.querySelector("#unR"),
          all=root.querySelector("#unAll");
    const isT=()=>g.value==="温度";
    const prec=()=>{const n=parseInt(pv.value); return isNaN(n)?null:Math.max(0,Math.min(15,n));};
    const fmt=n=>{
      if(n===0)return"0"; if(!isFinite(n))return String(n);
      const q=prec(), a2=Math.abs(n);
      if(q!==null) return n.toFixed(q);
      if(a2>=1e15||a2<1e-9) return n.toExponential(4);
      return parseFloat(n.toPrecision(10)).toLocaleString();
    };
    const fill=()=>{
      if(isT()){a.innerHTML=TN.map(x=>"<option>"+x+"</option>").join("");
                b.innerHTML=TN.map((x,i)=>"<option"+(i===1?" selected":"")+">"+x+"</option>").join("");}
      else{const L=G[g.value];
           a.innerHTML=L.map((x,i)=>"<option"+(i===0?" selected":"")+">"+x[0]+"</option>").join("");
           b.innerHTML=L.map((x,i)=>"<option"+(i===1?" selected":"")+">"+x[0]+"</option>").join("");}
    };
    const findF=(L,nm)=>{for(let i=0;i<L.length;i++)if(L[i][0]===nm)return L[i][1];return L[0][1];};
    const toBase=x=>{const t=parseFloat(x)||0;
      if(isT())return a.value==="华氏度"?(t-32)*5/9 : a.value==="开尔文"?t-273.15 : a.value==="兰氏度"?(t-459.67)*5/9 : t;
      return t*findF(G[g.value],a.value);};
    const fromBase=c=>{if(isT())return b.value==="华氏度"?c*1.8+32 : b.value==="开尔文"?c+273.15 : b.value==="兰氏度"?(c+273.15)*1.8 : c;
      return c/findF(G[g.value],b.value);};
    const calc=()=>{ const base=toBase(v.value); r.value=fmt(fromBase(base));
      const L=isT()?TN:G[g.value];
      all.innerHTML=L.map(function(n){ return isT()
          ? (n===b.value?"":'<div class="uf-kvi"><span>'+n+'</span><b>'+fmt(fromBase(base))+'</b></div>')
          : (n[0]===b.value?"":'<div class="uf-kvi"><span>'+n[0]+'</span><b>'+fmt(base/n[1])+'</b></div>');}).join("");
      all.querySelectorAll("b").forEach(x=>x.onclick=()=>U.copy(x.textContent,"已复制"));
    };
    g.addEventListener("change",()=>{fill();calc();});
    [v,a,b,pv].forEach(e=>e.addEventListener("input",calc));
    root.querySelector('[data-a="go"]').onclick=calc;
    root.querySelector('[data-a="sw"]').onclick=()=>{const t=a.value;a.value=b.value;b.value=t;calc();};
    root.querySelector('[data-a="cp"]').onclick=()=>{r.value?U.copy(r.value,"已复制结果"):U.copy("","暂无结果");};
    root.querySelector('[data-a="cl"]').onclick=()=>{v.value="";r.value="";all.innerHTML="";};
    fill();calc();
  },

  /* WHOIS */
  whois(root){
    root.innerHTML=`
      <div class="uf-row"><input type="text" id="whIn" placeholder="输入域名，如 bloggerz.cn" style="flex:1">
        <button class="uf-btn primary" data-a="go">查询</button></div>
      <div id="whOut" class="uf-kv"></div>
      <p class="uf-tip">数据来自公共 WHOIS 接口。部分域名注册局隐藏了注册人信息（隐私保护）属正常。
        同时会尝试解析 DNS 记录。</p>
      <div id="whDns" class="uf-kv"></div>`;
    const i=root.querySelector("#whIn"), o=root.querySelector("#whOut"), d=root.querySelector("#whDns");
    const clean=s=>(s||"").replace(/^www\./,"").replace(/^https?:\/\/([^/]+).*$/,"$1").split("/")[0].trim();
    const q=async()=>{
      const dom=clean(i.value);
      if(!dom||!/^[\w.-]+\.\w+$/.test(dom)){o.innerHTML=`<p class="uf-tip bad">请输入有效域名</p>`;return;}
      o.innerHTML=`<p class="uf-tip">查询中…</p>`; d.innerHTML="";
      try{
        const r=await fetch("https://rdap.org/domain/"+encodeURIComponent(dom),
          {headers:{Accept:"application/json"}});
        const j=await r.json();
        if(j.errorCode){o.innerHTML=`<p class="uf-tip bad">查询失败：${j.errorCode} ${j.error||j.description||""}</p>`;return;}
        const ev=(arr,act)=>{const x=(arr||[]).filter(e=>!act||e.eventAction===act).pop();return x?x.eventDate:"—";};
        const ent=j.entities||[];
        const reg=ent.find(e=>(e.roles||[]).includes("registrar"));
        const rows=[
          ["域名",j.ldhName||dom],["注册局",j.handle||"—"],
          ["注册商",(reg&&(reg.vcardArray? JSON.parse(JSON.stringify(reg.vcardArray)).flat().filter(x=>typeof x==="string"&&x.length>2)[0] : reg.handle))||"—"],
          ["注册日期",ev(j.events,"registration")],["到期日期",ev(j.events,"expiration")],
          ["更新日期",ev(j.events,"last update")||ev(j.events,"last changed")],
          ["域名状态",(j.status||[]).join(", ")||"—"],
          ["DNSSEC",(j.dnssec==="signed")?"已签名":"未启用"],
          ["名称服务器",(j.nameServers||[]).join("\n")||"—"]
        ];
        o.innerHTML=rows.map(([k,v])=>`<div class="uf-kvi"><span>${k}</span><b>${String(v).replace(/</g,"&lt;")}</b></div>`).join("");
        o.querySelectorAll("b").forEach(b=>b.onclick=()=>U.copy(b.textContent,"已复制"));
        try{
          const rs=await fetch("https://dns.alidns.com/resolve?name="+encodeURIComponent(dom)+"&type=ALL");
          const dj=await rs.json();
          const ans=(dj.Answer||[]);
          const by={}; ans.forEach(a=>{(by[a.type]=by[a.type]||[]).push(a.data);});
          const NM={1:"A",28:"AAAA",5:"CNAME",15:"MX",16:"TXT",2:"NS",257:"CAA",65:"HTTPS",6:"SOA"};
          const ks=Object.keys(by);
          d.innerHTML = ks.length? ks.map(k2=>
            `<div class="uf-kvi"><span>${NM[k2]||k2} (${by[k2].length})</span><b>${by[k2].slice(0,6).join("\n").replace(/</g,"&lt;")}</b></div>`).join("")
            : `<p class="uf-tip">未解析到 DNS 记录（域名可能未解析或被拦截）</p>`;
        }catch(e2){ d.innerHTML=`<p class="uf-tip">DNS 解析查询失败</p>`; }
      }catch(e){
        o.innerHTML=`<p class="uf-tip bad">查询失败：接口不可达或域名不存在<br>
          <small>可手动查询：https://rdap.org/domain/${dom}</small></p>`;
      }
    };
    root.querySelector('[data-a="go"]').onclick=q;
    i.addEventListener("keydown",e=>{if(e.key==="Enter")q();});
  },

  /* 简繁 */
  s2t(root){
    root.innerHTML=`
      <div class="uf-row"><span class="uf-lb">方向</span>
        <button class="uf-btn primary" data-d="t">简体 → 繁体</button>
        <button class="uf-btn" data-d="s">繁体 → 简体</button></div>
      <div class="uf-grid">
        <div class="uf-field"><label>原文</label><textarea id="stIn" rows="8" placeholder="输入中文"></textarea></div>
        <div class="uf-field"><label>结果</label><textarea id="stOut" rows="8" readonly></textarea></div>
      </div>
      <div class="uf-row"><button class="uf-btn" data-a="cp">复制结果</button>
        <button class="uf-btn" data-a="sw">交换</button>
        <button class="uf-btn" data-a="clr">清空</button></div>
      <p class="uf-tip">内置常用字对照表，覆盖日常与数码类文本。需要完整转换建议用专业工具。</p>`;
    let dir=true;
    const a=root.querySelector("#stIn"), b=root.querySelector("#stOut");
    const run=()=>{ b.value=U.s2t(a.value,dir); };
    a.addEventListener("input",run);
    root.querySelectorAll("[data-d]").forEach(x=>x.onclick=()=>{
      dir = x.dataset.d==="t";
      root.querySelectorAll("[data-d]").forEach(y=>y.classList.toggle("primary",y.dataset.d===x.dataset.d));
      run();});
    root.querySelectorAll("[data-a]").forEach(x=>x.onclick=()=>{
      const t=x.dataset.a;
      if(t==="cp")U.copy(b.value,"已复制");
      else if(t==="clr"){a.value="";b.value="";}
      else if(t==="sw"){a.value=b.value;run();}
    });
  }
};
