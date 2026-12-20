# Only3UI

面向 macOS 原生阅读与 AI 对话工作台的 **Liquid Glass 前端组件素材库**，以及基于该组件库重新设计的 **[AI4Paper](https://github.com/lljjcc426/ai4paper)** 桌面端前端界面。

> 本仓库完全独立构建与维护，未修改 `lljjcc426/ai4paper` 原仓库或本机代码。

## 核心内容

默认首页直接进入 **液态玻璃动效组件素材库**，所有 AI4Paper 页面均由该素材库中的组件拆分构建并支持单独预览：

1. **液态玻璃动效 UI 组件素材库（`src/components/` & `src/app/gallery/`，默认入口）**
   - 按 6 大分类浏览与复制用法：`按钮与操作`、`导航与切换`、`表单与输入`、`卡片与容器`、`浮层与反馈`、`动效与光学`。
   - **按钮与操作**：`GlassButton`（6 变体 + 按压光闪 + 弹性拉伸 + loading）、`GlassActionButton`（异步液滴合并）、`GlassSlideToConfirm`（WebGL2 速度拉伸滑动确认轨道，带高光扫过与弹簧回弹）、`GlassButtonGroup`（共享玻璃主体工具栏）。
   - **导航与切换**：`GlassSegments`（固定轨道拖拽折射透镜）、`GlassTabs`（胶囊透镜 / 滑动下划线双模式）、`GlassDock`（macOS 悬停弹簧放大坞）。
   - **表单与输入**：`GlassInput` / `GlassSearchInput`（清除按钮与抖动校验）、`GlassSelect`（弹性展开下拉菜单）、`GlassSwitch`、`GlassSlider`（独立 WebGL2 透镜运行时 + `GlassCounter` 鼓轮计数）、`GlassStepper`、`GlassCheckbox`。
   - **卡片与容器**：`GlassCard`、`GlassPanel`、`GlassAccordion`（玻璃瓦片分离展开 + 模糊转清晰）、`GlassCarousel`（卡片转盘缩放淡出）、`GlassSplitPane`（可拖拽分栏分隔条）、`GlassDrawer`（侧滑检查器抽屉）。
   - **浮层与反馈**：`GlassPopover`、`GlassMenu`、`GlassTooltip`、`GlassDialog`、`GlassToastProvider`、`GlassContextRing`、`GlassProgress`（确定/流光进度条）、`GlassBadge`、`GlassRefractiveBadge`（WebGL2 折射徽章）、`GlassChip`、`GlassAvatar`。
   - **动效与光学**：`GlassSwap`（逐字模糊切换）、`o3-text-shimmer`（扫光文字）、`GlassSvgLens`（零快照实时 DOM SDF 放大镜）。

2. **AI4Paper 拆分模块预览（`src/app/ai4paper/AI4PaperDecomposed.tsx`）**
   - 直接复用上述 Only3UI 组件，支持单独预览每一部分，也可切到「完整工作台」查看组合效果：
     - 侧栏与项目树（`SidebarRail`）
     - 对话与思考流（`ChatPane` + `GlassAccordion` + `GlassProgress` + 离线 KaTeX）
     - 浮动输入坞（`ComposerBar` + `GlassChip` + `GlassContextRing`）
     - 阅读器与引文条（`ReaderPane` + 粘性毛玻璃栏 + `GlassSvgLens`）
     - 书库与卡片（`LibrarySheet`）
     - 模型设置弹窗（`SettingsSheet` + `GlassDialog` + `GlassSwitch` + `GlassActionButton`）
     - 完整工作台组合（`AI4PaperShell`）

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
