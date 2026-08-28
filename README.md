# Centered Focus Carousel

一个基于 **Swiper.js** 实现的响应式「居中焦点轮播」组件。

当前卡片始终处于视觉中心并保持完整尺寸，前后卡片通过缩放与局部露出形成层级关系。组件采用统一的 `16:9` 图片比例、底部渐变遮罩、文字叠加、左右导航和可拖动进度条，适合企业官网、项目案例、新闻推荐、产品精选、品牌故事等需要突出重点内容的场景。

---

## 效果特点

- 当前卡片居中显示并保持最大尺寸
- 前后卡片缩小，保留部分可见区域
- 支持鼠标拖动与触摸滑动
- 支持上一项 / 下一项按钮
- 支持键盘方向键操作
- 支持可拖动 Scrollbar 进度条
- 使用 `loop` 实现循环轮播
- 图片统一采用 `16:9` 比例
- 图片使用 `object-fit: cover` 自动裁切
- 图片底部加入渐变遮罩，提高文字可读性
- 标题最多显示两行，避免不同文案破坏卡片高度
- PC、平板、手机共用同一套 HTML 结构
- Swiper 文件全部本地化，无 CDN 依赖
- 支持 `prefers-reduced-motion`，减少不必要的动画

---

## 适用场景

这个组件不适合一次展示大量信息，它更适合「**一次突出一个重点内容，同时让用户感知前后还有更多内容**」的页面区域。

典型场景包括：

- 企业官网首页精选内容
- 新闻 / Journal / Blog 推荐
- Featured Projects 项目案例
- Featured Products 重点产品
- 区域解决方案
- 品牌故事
- 服务能力展示
- Portfolio 作品集
- 活动专题
- 视觉型 Landing Page

如果内容本身依赖大图表达，这种布局通常比普通等宽多卡片轮播更有视觉重点。

---

## 技术栈

- HTML5
- CSS3
- JavaScript
- Swiper.js

项目不需要 npm、构建工具、打包器或在线 CDN，下载后即可直接运行。

---

## 项目结构

```text
centered-focus-carousel/
├─ index.html
├─ README.md
├─ css/
│  └─ style.css
├─ js/
│  └─ main.js
├─ images/
│  ├─ 01.svg
│  ├─ 02.svg
│  ├─ 03.svg
│  ├─ 04.svg
│  ├─ 05.svg
│  └─ 06.svg
└─ assets/
   └─ vendor/
      └─ swiper/
         ├─ swiper-bundle.min.css
         └─ swiper-bundle.min.js
```

### 文件职责

| 文件 | 作用 |
| --- | --- |
| `index.html` | 轮播结构、卡片内容与资源引用 |
| `css/style.css` | 布局、缩放、渐变、导航和响应式样式 |
| `js/main.js` | Swiper 初始化与交互配置 |
| `images/` | 示例 SVG 图片，可替换为真实项目图片 |
| `assets/vendor/swiper/` | 本地 Swiper CSS / JS |

---

## 快速使用

无需安装依赖。

直接打开：

```text
index.html
```

即可预览。

如果用于正式项目，也可以部署到任意静态服务器、GitHub Pages、WordPress 主题目录或其他 Web 项目中。

---

# 核心实现原理

## 1. `slidesPerView: 'auto'`

每个 Slide 的宽度由 CSS 控制，而不是让 Swiper 自动平均分配。

```js
slidesPerView: 'auto'
```

这样可以自由定义主卡片宽度，并让左右卡片自然露出。

---

## 2. `centeredSlides: true`

```js
centeredSlides: true
```

当前 Slide 始终保持在轮播区域中心，是整个布局成立的基础。

---

## 3. 当前卡片与普通卡片使用不同缩放比例

默认 Slide：

```css
.focus-swiper .swiper-slide {
  transform: scale(0.86);
}
```

当前 Slide：

```css
.focus-swiper .swiper-slide-active {
  transform: scale(1);
}
```

最终形成：

```text
上一张       当前张        下一张
较小          最大          较小
```

这里没有使用复杂的 3D Coverflow，而是通过简单的二维缩放建立视觉层级，因此更适合企业网站和内容型页面。

---

## 4. 负 Margin 收紧视觉间距

卡片缩小以后，Slide 原有的布局宽度仍然存在，如果完全依赖默认间距，两侧卡片之间会显得过于松散。

项目通过：

```css
margin: 0 -18px;
```

适当收紧 Slide 之间的视觉距离。

这个参数和 `scale()` 是一组需要配合调整的值。

---

## 5. 使用 `aspect-ratio` 固定图片比例

```css
.focus-swiper .swiper-slide {
  aspect-ratio: 16 / 9;
}
```

图片再通过：

```css
.focus-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

保证不同尺寸图片都能稳定填充卡片。

### 推荐图片尺寸

建议始终准备 `16:9` 图片，例如：

```text
1920 × 1080
1600 × 900
1440 × 810
1200 × 675
```

正式项目中优先推荐 `1600 × 900` 或 `1920 × 1080`。

---

## 6. 渐变遮罩保证文字可读性

文字直接覆盖在图片底部，如果图片本身较亮，白色文字容易失去对比度。

因此卡片通过伪元素增加渐变：

```css
.focus-card::after {
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.01) 0%,
    rgba(0, 0, 0, 0.28) 38%,
    rgba(0, 0, 0, 0.84) 100%
  );
}
```

顶部基本不受影响，底部逐渐变暗，比直接降低整张图片亮度更自然。

---

## 7. 标题限制为两行

```css
.focus-card h2 {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
```

这样可以避免标题长度差异影响整个组件的视觉节奏。

---

# Swiper 配置

项目当前配置：

```js
new Swiper(swiperEl, {
  slidesPerView: 'auto',
  centeredSlides: true,
  loop: true,
  speed: 650,
  grabCursor: true,
  watchSlidesProgress: true,

  keyboard: {
    enabled: true,
    onlyInViewport: true
  },

  navigation: {
    prevEl,
    nextEl
  },

  scrollbar: {
    el: scrollbarEl,
    draggable: true,
    hide: false
  }
});
```

配置保持克制，没有加入不必要的模块。

如果后续项目需要自动轮播，再单独加入 `autoplay` 即可；当前版本默认由用户主动切换，更适合新闻、案例和内容阅读场景。

---

# 响应式设计

项目没有为手机端重新建立第二套 DOM，而是让同一个轮播组件根据屏幕宽度调整尺寸。

## 大屏幕

核心参数：

```css
--slide-width: 840px;
--slide-scale: 0.86;
```

适合大屏企业官网，主卡片具有较强的视觉中心感。

---

## 中等屏幕

在 `1376px` 以下：

```css
--slide-width: 523px;
```

同时缩小标题、按钮和内容间距，避免简单等比例缩放造成界面过密。

---

## 手机端

在 `719px` 以下：

```css
--slide-width: calc(100vw - 40px);
```

也就是让当前卡片比屏幕宽度少 `40px`。

这样会自然形成左右留白，并让上一张 / 下一张卡片露出一部分：

```text
│上一张│  当前卡片  │下一张│
```

这种处理不仅是视觉效果，也是一种交互提示——用户无需看到文字说明，就能理解当前区域可以横向滑动。

---

# 关键参数

如果需要快速调整视觉效果，优先修改下面几个变量：

```css
:root {
  --slide-width: 840px;
  --slide-scale: 0.86;
  --radius: 10px;
}
```

### `--slide-width`

控制桌面端当前卡片的基础宽度。

建议范围：

```text
760px ~ 900px
```

---

### `--slide-scale`

控制非当前卡片的缩放比例。

建议范围：

```text
0.84 ~ 0.90
```

数值越小，主次关系越强；数值越大，整体越平缓。

推荐：

```css
--slide-scale: 0.86;
```

---

### Slide 负间距

```css
margin: 0 -18px;
```

如果修改 `--slide-width` 或 `--slide-scale`，建议同步观察这里。

原则是：

> 缩放比例负责视觉层级，负 Margin 负责视觉节奏。

不要为了让卡片靠得更近而使用过大的负值，否则不同屏幕尺寸下容易出现重叠感。

---

# 内容结构

每张卡片保持统一结构：

```html
<article class="swiper-slide">
  <a class="focus-card" href="#">
    <img src="images/01.svg" alt="">

    <div class="focus-card__content">
      <div class="focus-card__meta">
        <span>案例</span>
        <time datetime="2026-08-28">2026.08.28</time>
      </div>

      <h2>这里填写标题</h2>
    </div>
  </a>
</article>
```

新增内容时，复制一整个 `<article class="swiper-slide">...</article>` 即可。

不需要修改 JavaScript 中的数量配置。

---

# 替换图片

将真实图片放入：

```text
images/
```

例如：

```text
images/project-01.jpg
images/project-02.jpg
images/project-03.jpg
```

然后修改：

```html
<img
  src="images/project-01.jpg"
  alt="项目案例说明"
  width="1600"
  height="900"
>
```

当前 SVG 仅作为无文字演示占位图使用，可以全部替换。

---

# 本地化 Swiper

项目没有使用：

```html
https://cdn.jsdelivr.net/...
```

而是直接加载本地文件：

```html
<link
  rel="stylesheet"
  href="assets/vendor/swiper/swiper-bundle.min.css"
>
```

```html
<script src="assets/vendor/swiper/swiper-bundle.min.js"></script>
```

这种方式更适合长期保存、GitHub 演示、企业网站和离线开发环境，不会因为第三方 CDN 不可访问而导致轮播失效。

---

# 可访问性处理

项目保留了一些基础可访问性设计：

- Section 使用 `aria-label`
- 卡片链接提供 `aria-label`
- 图片提供 `alt`
- 日期使用 `<time>` 元素
- 导航按钮提供明确的 `aria-label`
- 支持键盘方向键控制
- `:focus-visible` 提供清晰焦点状态
- 支持 `prefers-reduced-motion`

对于正式生产项目，如果卡片内容来自 CMS，建议同时保证后台图片替代文本和链接标题填写完整。

---

# 维护建议

这个组件的长期维护重点不是继续增加功能，而是保持结构简单。

建议遵循以下原则：

1. **HTML 只维护内容。**
   新增卡片时复制 Slide，不要在 JavaScript 中维护另一份数据。

2. **CSS 负责尺寸和视觉。**
   卡片宽度、缩放、圆角、间距统一在 CSS 中控制。

3. **JavaScript 只负责轮播行为。**
   不把样式逻辑写入 JS，避免以后修改响应式布局时相互影响。

4. **Swiper 保持本地化。**
   如果未来升级 Swiper，建议同时替换 CSS 和 JS，不要混用不同版本。

5. **不要过度增加特效。**
   这个布局的价值来自清晰的视觉主次，而不是复杂动画。

---

# 可扩展方向

在不改变现有架构的前提下，可以继续加入：

- 自动播放 `autoplay`
- 当前页 / 总页数
- 自定义 Progress Bar
- 视频卡片
- WordPress 动态内容
- 产品 / 新闻 / 案例 API 数据
- 点击打开详情页
- Fancybox / Lightbox 大图预览
- 根据分类生成不同轮播区块

建议按实际项目需求增加，不需要一次全部加入。

---

# 设计思路总结

这个组件可以概括为：

```text
Swiper
  ↓
slidesPerView: auto
  ↓
centeredSlides
  ↓
16:9 Card
  ↓
Inactive scale(0.86)
  ↓
Active scale(1)
  ↓
Negative Margin
  ↓
Gradient Overlay
  ↓
Text Overlay
  ↓
Navigation + Scrollbar
```

它的核心不是「做一个轮播」，而是建立一种明确的内容优先级：

> **当前内容是视觉焦点，前后内容只负责提示还有更多内容。**

因此，这种布局非常适合作为企业网站和视觉型页面中的 Featured Content 组件长期复用。
