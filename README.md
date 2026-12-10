# 冬夜极光粒子圣诞树 · 给璐璐宝

基于 LeiBox「冬夜极光粒子圣诞树」组件的定制版：星核苏醒 → 螺旋彗星 → 绽放 → 抽升成树 → 逐层点亮 → 手写签名，约 11 秒开场，之后无限庆典循环（极光流动、飘雪、烟花、树体自转）。

在线地址：https://swording-k.github.io/aurora-christmas-tree/

## 定制了什么

- **祝福语**：「璐璐宝」最大字号单独先亮，后半句「，圣诞节快乐」跟着逐字亮起，英文 *Merry Christmas* 用手写体逐笔描出，底部一行小字「璐璐宝，天天开心」。
- **照片**：左右两幅吊挂拍立得（细绳 + 轻微摆动 + 缓慢推镜），各轮播 5 张照片，错开相位交替淡入。
- **背景音乐**：音乐盒版《铃儿响叮当》75 秒无缝循环，默认 0.4 音量淡入；首次点击画面即播放，左下角 ♪ 按钮和 HUD 里都能开关，切到后台自动暂停。
- **完全离线**：three.js、opentype.js、Great Vibes 手写字体、中文衬线字体全部放在 `vendor/`，不依赖任何 CDN，GitHub Pages 直接打开就能跑。
- **手机可用**：竖屏改成加宽视场角取景（组件原本在手机上会被松林剪影挡黑，已修）。
- **右竖排副祝福**：`line2` 竖排在画面右侧，与底部主祝福呼应（想回到底部横排把 `line2Place` 改成 `"bottom"`）。
- **底部字幕压暗**：让祝福语在亮处也读得清，随祝福一起淡入。

## 改祝福语

只改 `config.js`，保存刷新即可，不用重新构建：

```js
window.AURORA = {
  title: "璐璐宝 · 圣诞快乐",        // 浏览器标签页
  script: "Merry Christmas",        // 手写体英文，只认拉丁字符，留空则不显示
  name: "璐璐宝",                    // 收礼人名字：字号最大 + 最先亮起
  line1: "，圣诞节快乐",              // 跟在名字后面（一起构成主祝福行）
  line2: "璐璐宝，天天开心",          // 副祝福（默认竖排在画面右侧，大字）
  line2Place: "side",               // "side" 右侧竖排大字 / "bottom" 底部横排小字
  photos: [                         // 吊挂相框轮播的照片，留空 [] 则没有相框
    "assets/photos/photo-1.jpg",
    "assets/photos/photo-2.jpg",
  ],
  music: {                          // 背景音乐，src 留空则没有音乐
    src: "assets/christmas-music.m4a",
    volume: 0.4,                    // 0~1
    autoplay: true,                 // 是否尝试自动播放（浏览器多半会拦，等首次点击）
  },
  effects: {
    fireworks: true,                // 烟花
    snow: true,                     // 飘雪
    aurora: 1,                      // 极光浓度 0~1.5
    codeLayer: false,               // 左侧代码氛围层
  },
  quality: "std",                   // std 15 万粒子 / ultra 30 万粒子
};
```

注意：`script` 用 Great Vibes 手写字体渲染，只支持英文等拉丁字符。写中文会不显示（程序会自动跳过，只留中文祝福）。

## 换照片

直接替换 `assets/photos/photo-1.jpg` ~ `photo-5.jpg`（建议长边 640~960px、竖构图 3:4，单张 100KB 以内）。想加减张数就改 `config.js` 里的 `photos` 数组，顺序就是轮播顺序。

## 换音乐

把音频放到 `assets/`（m4a / mp3 都行），再改 `music.src`。当前这首是音乐盒版《铃儿响叮当》（公版旋律），75 秒循环。

## 本地预览

模块化脚本不能用 `file://` 直接双击打开，起个静态服务即可：

```bash
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080
```

## 部署到 GitHub Pages

仓库是纯静态站点，不需要构建：

1. 推到 GitHub 仓库（默认分支 `main`）。
2. Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`，保存。
3. 等 1 分钟左右，访问 `https://<用户名>.github.io/<仓库名>/`。

之后每次改完 `config.js` 提交推送，Pages 会自动重新部署。

## 交互

- 拖动旋转，滚轮缩放；聚焦画布后空格暂停、R 重播。
- 右下角悬停出现胶囊：重播 / 暂停 / 音乐 / 画质（标准 15 万 ↔ 极致 30 万）/ 代码层。手机上胶囊常驻右上角。
- 左下角 ♪ 按钮：没开音乐时呼吸闪烁，点一下开始播放。

## 文件结构

```
index.html          页面与动画（Three.js 场景、着色器、时间轴）
config.js           祝福语与效果开关
vendor/three/       three@0.160.0（本地内联依赖）
vendor/opentype.module.js   手写体字形解析
vendor/fonts/       Great Vibes 手写体、Noto Serif SC 中文子集（400 / 600 两档，覆盖全部用到的汉字）
assets/photos/      吊挂相框轮播的照片
assets/christmas-music.m4a   背景音乐
```

## 许可

- 动画组件来源：LeiBox（leibox.pantoria.cn）
- three.js：MIT
- Great Vibes：SIL Open Font License 1.1
- Noto Serif SC：SIL Open Font License 1.1（仅打包了本页用到的字形子集）
- 背景音乐：AI 生成的音乐盒编曲，《铃儿响叮当》原曲为公有领域