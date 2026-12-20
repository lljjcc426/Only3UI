# Only3UI

面向 macOS / iOS 风格的通用 **Liquid Glass 动效 UI 组件素材库**，采用苹果原生中性灰阶与系统语义色（`#007AFF` / `#34C759` / `#FF9500` / `#FF3B30`），不局限于单一项目，可复用于任意 React 应用。仓库同时包含基于该组件库拆分的 **[AI4Paper](https://github.com/lljjcc426/ai4paper)** 桌面端模块预览。

> 本仓库完全独立构建与维护，未修改 `lljjcc426/ai4paper` 原仓库或本机代码。

## 组件素材库（默认首页，`src/components/`）

按 **7 大分类** 组织，共 **26 组交互展台**，覆盖常用控件、通用小组件、浮层与动效原语：

- **按钮与操作**：`GlassButton`（6 种变体 + 按压光闪 + 弹性拖拽 pull + loading）、`GlassActionButton`（异步液滴合并）、`GlassSlideToConfirm`（WebGL2 速度拉伸滑轨 + 弹簧回弹）、`GlassButtonGroup`（共享玻璃主体工具栏）
- **导航与切换**：`GlassSegments`（拖拽折射透镜）、`GlassTabs`（胶囊透镜 / 下划线双模式）、`GlassBreadcrumb`（Finder 风格路径胶囊）、`GlassDock`（macOS 悬停放大坞）
- **表单与输入**：`GlassInput` / `GlassSearchInput`（清除按钮与抖动校验）、`GlassOtpInput`（6 位验证码输入，支持粘贴与自动跳转）、`GlassColorPalette`（Apple 系统强调色盘）、`GlassSelect`（弹性展开选择器）、`GlassSwitch`、`GlassSlider`（独立 WebGL2 透镜运行时 + `GlassCounter` 鼓轮滚数）、`GlassStepper`、`GlassCheckbox`
- **卡片与容器**：`GlassCard`（WebGL2 弯曲斜边折射 + `forceMaterial` 原生实时模糊，保留持久 1px 镜面高光环与多层阴影）、`GlassCarousel`（半透明转盘卡片）、`GlassAccordion`（分离展开与模糊转清晰）、`GlassSplitPane`（可拖拽分栏分隔条）、`GlassDrawer`（实时模糊侧滑检查器抽屉）
- **通用小组件**：`GlassMediaPlayer`（控制中心播放卡片）、`GlassDateReel`（惯性滚轮时间选择器）、`GlassSkeleton` / `GlassSkeletonCard`（中性磨砂骨架屏）、`GlassFloatingBar`（多选上下文底部悬浮条）
- **浮层与反馈**：`GlassCommandPalette`（支持 `⌘K` 的 Spotlight 命令面板）、`GlassPopover`、`GlassMenu`、`GlassTooltip`、`GlassDialog`、`GlassToastProvider`、`GlassAlertBanner`（内联语义提示横幅）、`GlassProgress`、`GlassContextRing`、`GlassBadge`、`GlassRefractiveBadge`（流动折射字幕徽章）、`GlassChip`、`GlassAvatar`
- **动效与光学**：`GlassTiltCard`（3D 透视倾角 + 光标追踪镜面高光）、`GlassSwap`（逐字模糊切换）、`o3-stagger-in`（阶梯弹性入场重播）、`o3-text-shimmer`（扫光文字）、`GlassSvgLens`（实时 DOM SDF 放大镜）

## AI4Paper 拆分预览（`src/app/ai4paper/`）

直接复用上述组件，拆分为可单独预览的 6 个模块与完整工作台：侧栏与项目树、对话与思考流、浮动输入坞、阅读器与引文条、书库与卡片、模型设置弹窗、完整工作台。

## 光学与色彩体系（`tokens/` & `src/app/lab/`）

- 单一真源 `tokens/tokens.json` 经 `npm run tokens` 自动生成 `tokens/tokens.css` 与 `tokens/only3ui-swiftui.swift`。
- 浅色基底 `#F5F5F7`、深色石墨 `#141416` / `#1C1C1E`、主强调色 `#007AFF` / `#0A84FF`，减少透明度与减弱动态效果均内置明确回退。

## 快速运行

```bash
npm install
npm run dev
npm run build
```

## 开源致谢

详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

- **[bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)**（MIT）：WebGL2 折射渲染器、弹簧物理、`GlassLayer`、`GlassLens`、`GlassCounter`、`GlassSlideToConfirm`、`GlassBadge` 及控件运行时。
- **[samasante/liquid-glass](https://github.com/samasante/liquid-glass)**（MIT）：圆角矩形 SDF `<feDisplacementMap>` 置换贴图生成器。

## License

MIT — 见 [LICENSE](./LICENSE)。
