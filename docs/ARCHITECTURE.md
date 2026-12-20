# Only3UI 架构与 AI4Paper 前端重构说明

## 1. 现状诊断（基于 AI4Paper 源码审阅）

审阅 AI4Paper 现有 `Glass.swift`、`AI4PaperApp.swift`、`ChatView.swift`、`ReaderView.swift`、`LibraryView.swift`、`Panels.swift`、`Article.html`、`Answer.html` 后，重构聚焦于以下结构性改进：

1. **三层视觉层级明确分离**
   - 底层环境层（`--o3-canvas`）：微弱冷灰蓝基底 + 局部环境光晕，确保边缘玻璃产生细腻色相承接。
   - 浮动控制层（Liquid Glass）：侧栏轨、顶部操作胶囊、阅读器悬浮模式条、输入坞（Composer）、引文操作浮条（`quoteBar`）、弹窗/弹出层与通知卡片。
   - 阅读内容层（`--o3-paper`）：PDF、连续重排正文、双语点线译文、表格和数学公式保持纯色高对比背景，避免在密集文字下堆叠多层模糊。

2. **光学引擎三档适配**
   - **Tier 1 — WebGL2 折射透镜**：复用 `bilalgursen/liquid-glass`（MIT）共享 WebGL2 上下文 + DOM 快照采样，提供真实边缘折射、饱和度提升、按压闪光、弹性拉伸与液滴合并动画，避免多控件耗尽 WebGL 上下文。
   - **Tier 2 — SVG SDF 实时 DOM 折射**：基于 `samasante/liquid-glass`（MIT）生成圆角矩形有向距离场（SDF）置换贴图，通过 3 通道 `feDisplacementMap` 实现实时 DOM 色散放大镜（`GlassSvgLens`）及 Chromium 下的实时玻璃表面。
   - **Tier 3 — 系统材质与无障碍实色回退**：`engine="material"`、`prefers-reduced-transparency: reduce` 或 WebGL2 不可用时无缝回退至 CSS `backdrop-filter` 或高对比纯色边框表面；`prefers-reduced-motion: reduce` 下冻结弹簧动画并保留即时切换反馈。

3. **AI4Paper 核心交互打磨**
   - 阅读模式切换（`PDF / 重排 / 双语 / 译文`）保持固定轨道，支持按住拖动折射透镜预览位置、松手提交。
   - 公式区支持单符号（如 `α`、`ℒ_MTP`）和整式两种引用粒度，既可点击唤出浮动 `quoteBar`，也可直接拖入底部 `ComposerBar`。
   - 长对话上下文环（`GlassContextRing`）与模型/推理强度菜单、联网策略（自动/联网/离线）和 `@会话` 授权引用整合为统一底坞。
   - 书库与模型设置使用同一套 Token 与圆角体系，可由 `tokens/only3ui-swiftui.swift` 同步回 macOS SwiftUI 端参考使用。

## 2. 目录结构

- `src/core/`：三层光学核心（WebGL2 引擎、DOM 快照、SVG SDF 置换、控件运行时、预设与 `Only3UIProvider`）
- `src/components/`：按动词命名的可复用 Liquid Glass 组件库
- `src/app/ai4paper/`：完整的 AI4Paper 桌面端前端重构预览
- `src/app/gallery/`：组件素材库交互展厅（含扁平高对比折射测试背景与 SwiftUI 映射）
- `src/app/lab/`：光学参数实验室与三层 Design Tokens 查看器
- `tokens/`：`tokens.json` 单一真源及自动生成的 CSS / SwiftUI / WebView 样式文件
- `scripts/generate-tokens.mjs`：Token 生成脚本
