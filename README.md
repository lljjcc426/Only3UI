# Only3UI

面向 macOS 原生阅读与 AI 对话工作台的 **Liquid Glass 前端组件素材库**，以及基于该组件库重新设计的 **[AI4Paper](https://github.com/lljjcc426/ai4paper)** 桌面端前端界面。

> 本仓库完全独立构建与维护，未修改 `lljjcc426/ai4paper` 原仓库或本机代码。

## 核心内容

1. **AI4Paper 工作台重构预览（`src/app/ai4paper/`）**
   - 浮动液态玻璃侧栏：文件夹、论文项目分组、置顶/分叉/归档/未读标识、实时搜索、模型状态指示点。
   - 对话与流式处理过程：可折叠「处理过程」卡片（耗时、首段文字延迟、检索步骤、缓存命中率、token 统计）、离线 KaTeX 公式渲染、可点击论文页码引文芯片（`P1 第6页` / `P2 第5页`）。
   - 浮动玻璃输入坞（Composer）：`@会话` 跨会话授权引用芯片、论文附件卡、公式/符号引用卡片、拖放接收区、模型与推理强度菜单、联网策略切换、圆形 `GlassContextRing` 上下文窗口仪表环。
   - 克制的阅读器表面：正文保持实底高对比排版，顶部悬浮渐进模糊工具栏；支持 `PDF` / `重排` / `双语`（灰色点线中文）/ `译文` 四档拖拽滑镜切换、PDF 框选截屏引用、图内中文标注开关、双语数据表、可点击/拖动的公式与单个符号、可选 SVG SDF 折射放大镜。
   - 书库与模型设置面板：网格/列表切换、排序、搜索、`PDF / AI 重排 / AI 翻译` 版本徽章；ChatGPT Codex CLI 与多供应商 API 设置弹窗、`工具与记忆` 跨会话隔离开关与连接测试液滴按钮。

2. **可复用 Liquid Glass 组件素材库（`src/components/`）**
   - `Only3GlassLayer`：统一桥接三层渲染引擎（WebGL2 / SVG SDF / 系统材质）
   - `GlassButton`、`GlassButtonGroup`、`GlassActionButton`（异步液滴合并）
   - `GlassSegments`（弹性拖拽折射透镜切换器）
   - `GlassCard`、`GlassPanel`、`GlassBadge`、`GlassShortcut`
   - `GlassInput`、`GlassSearchInput`（清除按钮与抖动校验）
   - `GlassSwitch`、`GlassSlider`（独立 WebGL2 透镜运行时 + `GlassCounter` 鼓轮计数）
   - `GlassCheckbox`、`GlassPopover`、`GlassMenu`、`GlassDialog`、`GlassToastProvider`
   - `GlassContextRing`、`GlassSvgLens`（零快照实时 DOM SDF 放大镜）

3. **光学实验室与三层 Design Tokens（`tokens/` & `src/app/lab/`）**
   - 单一真源 `tokens/tokens.json`，通过 `npm run tokens` 自动生成：
     - `tokens/tokens.css`（Web 浅色 / 深色 / 减少透明度变量）
     - `tokens/only3ui-swiftui.swift`（macOS 15–26 SwiftUI 对等 Token 与 `.only3Glass()` 修饰符参考）
     - `tokens/only3ui-webview.css`（可对接 AI4Paper `Article.html` / `Answer.html` 的排版主题）

## 快速运行

```bash
npm install
npm run dev
```

构建生产包与生成 Tokens：

```bash
npm run build
```

## 开源致谢

详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

- **[bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)**（MIT）：共享 WebGL2 折射渲染器、弹簧物理、`GlassLayer`、`GlassLens`、`GlassCounter` 及控件透镜运行时。
- **[samasante/liquid-glass](https://github.com/samasante/liquid-glass)**（MIT）：圆角矩形 SDF `<feDisplacementMap>` 置换贴图生成器，用于实时 DOM 折射模式与 `GlassSvgLens` 放大镜。
- **[rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react)**：色散与 SVG 置换参数参考。
- **Apple SwiftUI Liquid Glass 指南**：材质层级克制原则与无障碍回退策略。

## 数据说明

仓库内的演示论文（除 AI4Paper 公开内置示例 *What Gets Lost in Average Pooling?* 外）、会话记录与模型状态均为合成演示数据，不包含个人 PDF、私密会话或真实 API 密钥。

## License

MIT — 见 [LICENSE](./LICENSE)。
