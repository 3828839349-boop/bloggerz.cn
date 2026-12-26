/* ============================================================
   内置视频（来自 B 站外链播放器 iframe 参数）
   点卡片 → 站内弹窗播放（B 站官方 iframe），不跳走
   ============================================================ */
window.MY_VIDEOS = [
  {
    bv: "BV1DRJSztEbM", aid: 115257091689047, cid: 32591185343,
    t: "Win11 26H2 测评报告", dur: "7:00", v: "Vol.01", hot: true,
    d: "Windows 11 26H2 版本实测", desc: "测评报告"
  },
  {
    bv: "BV1mwjE6rE1b", aid: 116780882200439, cid: 39258688768,
    t: "什么，360出良心之作了？下", dur: "4:17", v: "Vol.02",
    d: "360 系列 · 下篇", desc: "360 良心之作"
  },
  {
    bv: "BV1bNTM64E2C", aid: 116826969213751, cid: 39477772622,
    t: "什么，360出新产品了？上", dur: "7:13", v: "Vol.03",
    d: "360 系列 · 上篇", desc: "360 新产品"
  },
  {
    bv: "BV19ANn6bEPR", aid: 116895453808614, cid: 39823934117,
    t: "千问", dur: "2:19", v: "Vol.04",
    d: "AI 助手体验", desc: "千问 AI"
  },
  {
    bv: "BV1n8KK6BEC8", aid: 116941440157970, cid: 40077494817,
    t: "安装 Windows 11", dur: "12:22", v: "Vol.05",
    d: "Win11 安装全流程", desc: "Win11 安装教程"
  },
];

/* 生成外链播放器地址（与 B 站「分享-嵌入代码」一致） */
window.biliEmbed = function (v) {
  return "//player.bilibili.com/player.html?isOutside=true&aid=" + v.aid +
    "&bvid=" + v.bv + "&cid=" + v.cid + "&p=1";
};
