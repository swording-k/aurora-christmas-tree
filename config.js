/* =====================================================================
   冬夜极光粒子圣诞树 · 个性化配置
   改完这里保存、刷新页面即可，不需要重新构建。
   ===================================================================== */
window.AURORA = {
  /* 浏览器标签页标题 */
  title: "璐璐宝 · 圣诞快乐",

  /* 手写体英文（Great Vibes 字体，只支持拉丁字符；
     留空 "" 就只显示中文祝福） */
  script: "Merry Christmas",

  /* 收礼人的名字：字号最大、最先亮起 */
  name: "璐璐宝",

  /* 名字后面的祝福，跟名字同一行（前面留一个逗号） */
  line1: "，圣诞节快乐",

  /* 副祝福：默认顶部横排大字；"side" = 右侧竖排，"bottom" = 底部小字 */
  line2: "璐璐宝，天天开心",
  line2Place: "top",

  /* 左右两个吊挂拍立得轮播的照片；换图直接替换 assets/photos/ 里的文件，
     或在这里改路径。留空数组 [] 就不要相框 */
  photos: [
    "assets/photos/photo-1.jpg",
    "assets/photos/photo-2.jpg",
    "assets/photos/photo-3.jpg",
    "assets/photos/photo-4.jpg",
    "assets/photos/photo-5.jpg",
  ],

  /* 背景音乐：音乐盒版《铃儿响叮当》，75 秒循环
     src 留空 "" 就没有音乐；volume 0~1；autoplay 是否尝试自动播放 */
  music: {
    src: "assets/christmas-music.m4a",
    volume: 0.4,
    autoplay: true,
  },

  /* 动态效果开关 */
  effects: {
    fireworks: true,   // 烟花（8.85 秒后开始，循环绽放）
    snow: true,        // 飘雪
    aurora: 1,         // 极光强度倍数：0 = 关闭，1 = 默认，1.5 = 更浓
    codeLayer: false,  // 左侧代码氛围层，默认关闭
  },

  /* 粒子画质："std" 15 万粒子（流畅优先）/ "ultra" 30 万粒子（画质优先） */
  quality: "std",
};