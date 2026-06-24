预览链接 https://laozhupeiqia.github.io/canvas-perspective/
# x/z, y/z — 3D Projection on Canvas 2D

**一个公式的 3D 渲染 · One Formula, One 3D Engine**

纯 HTML + Canvas 2D，没有 WebGL、Three.js 或任何第三方库。
Pure HTML + Canvas 2D. No WebGL, no Three.js, no libraries.

```
screenX = x / z
screenY = y / z
```

透视投影的本质就是**除以 z**——远处的物体变小。
The essence of perspective projection: **divide by z** — things far away appear smaller.

---

![screenshot](img/画布3D.png)

---

## 模型 · Models

| 模型 Model | 顶点 Vertices | 边 Edges | 说明 Note |
|---|---|---|---|
| 立方体 Cube | 8 | 12 | 手动定义 |
| 金字塔 Pyramid | 5 | 8 | 手动定义 |
| 球体 Sphere | 176 | 336 | 程序化 UV 球体 |
| 小企鹅 Penguin | 384 | 1344 | 从三视图图片自动提取轮廓生成 |

小企鹅模型通过 Python 分析三视图图片生成：边缘检测 → 逐行扫描轮廓 → 高斯平滑 → 生成环形顶点网格。
The penguin model was generated from reference images via Python: edge detection → contour scanning → Gaussian smoothing → ring-vertex mesh generation.

---

## 渲染管线 · Pipeline

```
3D 顶点 (x,y,z)
    ↓
绕 Y 轴旋转 · Rotate around Y
    ↓
Z 轴平移 · Translate along Z
    ↓
透视投影 · Perspective project  →  x' = x/z, y' = y/z
    ↓
屏幕坐标映射 · Map to screen  →  -1..1 → 0..800 px
    ↓
Canvas 2D 画线 · Draw lines
```

核心代码 (renderer.js) 不到 100 行。
Core logic in under 100 lines of JavaScript.

---

## 运行 · Run

**无需构建工具，双击即可运行。**
No build tools needed — just open `index.html` in a browser.

---

## 扩展 · Extend

添加新模型只需定义顶点和边：
Add a new model by defining vertices and edges:

```js
const vs = [{x, y, z}, ...];   // 顶点 vertices
const edges = [[i, j], ...];    // 边 edges
```

然后加到 `renderer.js` 的 `models` 数组即可。
Then add it to the `models` array in `renderer.js`.

---

## 技术栈 · Stack

- HTML5 + CSS3
- Canvas 2D API (`getContext('2d')`, `lineTo`, `stroke`)
- vanilla JavaScript (ES6)
- `requestAnimationFrame` 驱动动画循环
