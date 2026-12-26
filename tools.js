/* ===== 下载和工具数据（链接指向官方或原作者站点） ===== */
const RES_GROUPS = [
  { id:"sys",  title:"系统与硬件工具", en:"SYSTEM & HARDWARE", items:[
    {n:"CPU-Z",              d:"查看 CPU、主板、内存参数的经典硬件检测工具", u:"https://www.cpuid.com/softwares/cpu-z.html"},
    {n:"Dism++",             d:"折腾 Windows 系统的全能工具", u:"https://www.chuyu.me/zh-Hans/"},
    {n:"Everything",         d:"全盘文件秒搜神器", u:"https://www.voidtools.com/"},
    {n:"GPU-Z",              d:"查看显卡型号与详细参数的工具", u:"https://www.techpowerup.com/gpuz/"},
    {n:"Microsoft PowerToys",d:"官方出品的 Windows 效率增强套件", u:"https://learn.microsoft.com/windows/powertoys/"},
    {n:"QuickLook",          d:"空格键快速预览文件的开源工具", u:"https://quicklook.app/"},
    {n:"Rufus",              d:"制作 U 盘启动盘的开源小工具", u:"https://rufus.ie/zh_CN/"},
    {n:"TrafficMonitor",     d:"任务栏网速监控小工具", u:"https://github.com/zhongyang219/TrafficMonitor"},
    {n:"图吧工具箱",          d:"硬件检测与装机工具大合集", u:"https://www.tbtools.club/"}
  ]},
  { id:"browser", title:"浏览器与扩展", en:"BROWSERS & EXTENSIONS", items:[
    {n:"Adblock",       d:"老牌浏览器广告拦截扩展", u:"https://getadblock.com/"},
    {n:"AdGuard",       d:"系统级广告拦截与隐私保护", u:"https://adguard.com/zh_cn/adguard-windows/overview.html"},
    {n:"Chrome",        d:"谷歌浏览器", u:"https://www.google.cn/chrome/"},
    {n:"Firefox",       d:"火狐浏览器", u:"https://www.firefox.com.cn/"},
    {n:"Supermium",     d:"支持 Win7、XP 等老系统的现代内核浏览器", u:"https://github.com/win32ss/supermium"},
    {n:"uBlock Origin", d:"高效开源的广告拦截扩展", u:"https://ublockorigin.com/"},
    {n:"篡改猴",         d:"用户脚本管理器，给浏览器无限扩展的可能", u:"https://www.tampermonkey.net/"}
  ]},
  { id:"dl", title:"下载与传输", en:"DOWNLOAD & SHARE", items:[
    {n:"FastCopy",    d:"Windows 下最快的文件复制工具，拷贝大文件必备", u:"https://fastcopy.jp/"},
    {n:"IDM",         d:"老牌多线程下载器", u:"https://www.internetdownloadmanager.com/"},
    {n:"LocalSend",   d:"免费开源的跨设备局域网传输工具", u:"https://localsend.org/"},
    {n:"qBittorrent", d:"免费开源的 BT 下载客户端", u:"https://www.qbittorrent.org/"},
    {n:"哔哩哔哩下载站", d:"唧唧 Down，B 站视频下载工具，可以下载视频和封面", u:"https://www.jijidown.com/"}
  ]},
  { id:"media", title:"影音与创作", en:"MEDIA & DESKTOP", items:[
    {n:"foobar2000",       d:"老牌音频播放器，界面与功能高度可定制", u:"https://www.foobar2000.org/"},
    {n:"HandBrake",        d:"开源视频转码工具", u:"https://handbrake.fr/"},
    {n:"NVIDIA Broadcast", d:"NVIDIA 推出的麦克风降噪与虚拟背景，需要 RTX 显卡", u:"https://www.nvidia.cn/geforce/broadcasting/broadcast-app/"},
    {n:"OBS Studio",       d:"开源录屏与直播推流软件", u:"https://obsproject.com/zh-cn"},
    {n:"PotPlayer",        d:"全能视频播放器", u:"https://potplayer.daum.net/"},
    {n:"Rainmeter",        d:"桌面美化仪表盘，小组件自由定制", u:"https://www.rainmeter.net/"},
    {n:"ScreenToGif",      d:"录屏并直接编辑输出 GIF 的开源小工具", u:"https://www.screentogif.com/"},
    {n:"Wallpaper Engine", d:"Steam 动态壁纸引擎（小红车）", u:"https://store.steampowered.com/app/431960/"}
  ]},
  { id:"game", title:"游戏与远程", en:"GAME & REMOTE", items:[
    {n:"NetLimiter",  d:"按程序限制网速、管理网络流量的工具", u:"https://www.netlimiter.com/"},
    {n:"Radmin VPN",  d:"免费的虚拟局域网工具，和朋友异地联机玩游戏", u:"https://www.radmin-vpn.com/"},
    {n:"RayLink",     d:"高清流畅的远程控制软件，设计行业常用", u:"https://www.raylink.live/"},
    {n:"UU远程",       d:"网易出品的免费远程控制软件，支持 4K 高帧率", u:"https://uu.163.com/"},
    {n:"连控",         d:"免费的远程桌面软件，支持 4K 高帧画面", u:"https://space.bilibili.com/3546801776888637"},
    {n:"向日葵",       d:"国民级远程控制软件，手机电脑互控", u:"https://oray.com/"},
    {n:"游戏加加",      d:"游戏优化工具，实时显示帧率、CPU / 显卡状态", u:"https://www.yxjiajia.com/"}
  ]},
  { id:"clean", title:"卸载工具与安全软件", en:"CLEANUP & SECURITY", items:[
    {n:"7-Zip",           d:"老牌开源压缩工具", u:"https://www.7-zip.org/"},
    {n:"Bandizip",        d:"快速免费的压缩软件", u:"https://www.bandisoft.com/bandizip/"},
    {n:"Geek Uninstaller",d:"干净利落的单文件卸载工具，顺带清理残留", u:"https://geekuninstaller.com/"},
    {n:"Revo 卸载工具",     d:"第三方卸载工具，可以清理残留文件和注册表", u:"https://www.revouninstaller.com/"},
    {n:"Wise Duplicate Finder", d:"查找并清理重复文件，释放磁盘空间", u:"https://www.wisecleaner.com/wise-duplicate-finder.html"},
    {n:"火绒安全",          d:"轻量干净的安全软件", u:"https://www.huorong.cn/"}
  ]},
  { id:"mat", title:"素材网站", en:"MATERIALS", items:[
    {n:"Mixkit",   d:"免费可商用的视频、音乐、音效与插画素材", u:"https://mixkit.co/"},
    {n:"Pixabay",  d:"免费可商用的图片、视频、音乐素材库，支持中文", u:"https://pixabay.com/zh/"},
    {n:"Pexels",   d:"免费高清图片与视频素材库，中文界面", u:"https://www.pexels.com/zh-cn/"},
    {n:"猫啃网",    d:"免费可商用的中文字体下载站", u:"https://www.maoken.com/"},
    {n:"Unsplash", d:"高质量免费图片素材库，摄影作品为主", u:"https://unsplash.com/"}
  ]},
  { id:"ai", title:"AI 助手", en:"AI ASSISTANTS", items:[
    {n:"ChatGPT",  d:"OpenAI 出品的 AI 对话助手，综合能力强", u:"https://chatgpt.com/"},
    {n:"Gemini",   d:"Google 的 AI 助手，与谷歌生态深度整合", u:"https://gemini.google.com/"},
    {n:"Grok",     d:"xAI 推出的 AI 助手，风格幽默、实时联网", u:"https://grok.com/"},
    {n:"DeepSeek", d:"深度求索出品的国产 AI 助手，推理能力强", u:"https://www.deepseek.com/"},
    {n:"豆包",      d:"字节跳动旗下的 AI 助手，功能全面", u:"https://www.doubao.com/"},
    {n:"千问",      d:"阿里通义千问，工作学习全场景 AI 助手", u:"https://www.qianwen.com/"},
    {n:"文心一言",   d:"百度推出的 AI 助手，中文场景表现出色", u:"https://yiyan.baidu.com/"}
  ]},
  { id:"share", title:"我的分享", en:"MY SHARES", empty:"这里还空着，等我整理好第一批分享就放上来。", items:[]}
];
