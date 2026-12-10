# 冬夜极光粒子圣诞树 · 给高思璐

基于 LeiBox「冬夜极光粒子圣诞树」组件的定制版：星核苏醒 → 螺旋彗星 → 绽放 → 抽升成树 → 逐层点亮 → 手写签名，约 11 秒开场，之后无限庆典循环（极光流动、飘雪、烟花、树体自转）。

在线地址：https://swording-k.github.io/aurora-christmas-tree/

## 定制了什么

- **祝福语**：中文「高思璐，圣诞节快乐」逐字亮起，英文 *Merry Christmas* 用手写体逐笔描出，底部一行小字「高思璐，天天开心」。
- **完全离线**：three.js、opentype.js、Great Vibes 手写字体、中文衬线字体全部放在 `vendor/`，不依赖任何 CDN，GitHub Pages 直接打开就能跑。
- **手机可用**：竖屏改成加宽视场角取景（组件原本在手机上会被松林剪影挡黑，已修）。
- **底部字幕压暗**：让祝福语在亮处也读得清，随祝福一起淡入。

## 改祝福语

只改 `config.js`，保存刷新即可，不用重新构建：

```js
window.AURORA = {
  title: "高思璐 · 圣诞快乐",        // 浏览器标签页
  script: "Merry Christmas",        // 手写体英文，只认拉丁字符，留空则不显示
  name: "高思璐",                    // 收礼人名字：放大 + 最先亮起
  line1: "，圣诞节快乐",              // 跟在名字后面（一起构成主祝福行）
  line2: "高思璐，天天开心",          // 副祝福（签名下方，小字）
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
- 右下角悬停出现胶囊：重播 / 暂停 / 画质（标准 15 万 ↔ 极致 30 万）/ 代码层。

## 文件结构

```
index.html          页面与动画（Three.js 场景、着色器、时间轴）
config.js           祝福语与效果开关
vendor/three/       three@0.160.0（本地内联依赖）
vendor/opentype.module.js   手写体字形解析
vendor/fonts/       Great Vibes 手写体、Noto Serif SC 中文子集
```

## 许可

- 动画组件来源：LeiBox（leibox.pantoria.cn）
- three.js：MIT
- Great Vibes：SIL Open Font License 1.1
- Noto Serif SC：SIL Open Font License 1.1（仅打包了本页用到的字形子集）