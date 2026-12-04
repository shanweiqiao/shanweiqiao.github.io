# 单韦乔 · 个人主页

本分支维护 Astro 源码。主导航包含主页、项目和爱好。侧栏天气沿用信息板的 Navfolio 主题，固定城市定义在 `src/data/weather-cities.ts`。

使用 Node.js 22.12 或更高版本和 Bun 安装锁定依赖并构建。

```sh
bun install --frozen-lockfile --ignore-scripts
bun run build
```

GitHub Pages 从 `master` 分支发布 `dist/` 的内容。部署时保留生成的 `.nojekyll`。
