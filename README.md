# Only3UI

面向 macOS / iOS 风格的通用 **Liquid Glass 动效 UI 组件素材库**，采用苹果原生中性灰阶与系统语义色（`#007AFF` / `#34C759` / `#FF9500` / `#FF3B30`），不局限于单一项目，可复用于任意 React 应用。

仓库已将 **3 套 MIT 开源液态玻璃组件库（`src/vendor/`）** 的物理渲染与动效引擎直接**融合进 `src/components/`**（重复组件保留原版质感与动效，统一使用 Only3UI 的苹果原生视觉样式与无障碍回退），并参考现有素材扩充了天气、统计、日历、控制中心、音频迷你条、通知堆叠、定价卡与分页等通用组件。

> 本仓库完全独立构建与维护，未修改 `lljjcc426/ai4paper` 原仓库或本机代码。

## 视图结构

1. **组件素材库（默认首页，`src/components/`）**：统一融合与扩充后的主素材库，按 7 大分类组织，共 **39 组交互展台**，覆盖基础控件、融合原版动效组件、桌面小组件、浮层与光学/粒子球组件。
2. **原版对照（`src/app/upstream/` & `src/vendor/`）**：原样保留 3 个 MIT 开源项目源码与许可证文件（22 组未改动演示），方便与融合组件逐项对照。
3. **AI4Paper 拆分预览（`src/app/ai4paper/`）**：复用 Only3UI 组件拆分为 6 个独立模块预览与完整工作台。
4. **光学实验室（`src/app/lab/`）**：实时调节折射强度、边缘倒角、雾化模糊与色散等参数。

## 融合与扩充后的组件清单（`src/components/`）

- **按钮与操作**：`GlassButton`、`GlassActionButton`（融合原版 WebGL2 液滴合并与可选 `sweep` 波纹）、`GlassSlideToConfirm`（融合原版速度拉伸滑轨与 `mirror`）、`GlassButtonGroup`（另有 `GlassNativeButton`、`GlassNativeButtonGroup` 导出）
- **导航与切换**：`GlassSegments`、`GlassTabs`、`GlassPagination`（新增）、`GlassBreadcrumb`、`GlassDock`
- **表单与输入**：`GlassInput` / `GlassSearchInput`、`GlassSearch`（融合原版液滴分裂与异步层）、`GlassFieldInput` / `GlassInputError`（融合原版抖动校验）、`GlassOtpInput`、`GlassColorPalette`、`GlassSelect`（融合原版拉伸颈部下拉）、`GlassSwitch`、`GlassSlider`（含 `GlassCounter`）、`GlassStepper`、`GlassCheckbox`
- **卡片与容器**：`GlassCard`（另有 `GlassLiveCard`）、`GlassCarousel`（融合原版弹簧与景深模糊）、`GlassAccordion`（融合原版分离瓦片）、`GlassSplitPane`、`GlassDrawer`
- **通用小组件**：`GlassMediaPlayer`、`GlassMusicMiniBar`（新增）、`GlassWeatherWidget`（新增）、`GlassStatsWidget`（新增）、`GlassCalendarWidget`（新增）、`GlassControlCenter`（新增）、`GlassNotificationStack`（新增）、`GlassPricingCard`（新增）、`GlassDateReel`（融合原版惯性滚轮 + `GlassFullDateReel`）、`GlassSkeleton` / `GlassSkeletonCard`、`GlassFloatingBar`
- **浮层与反馈**：`GlassCommandPalette`（`⌘K`）、`GlassPopover`（另有 `GlassUnfoldPopover*`）、`GlassDropdownMenu`（居中变形下拉）、`GlassMenu`（另有 `GlassGrowMenu*` 子菜单）、`GlassTooltip`、`GlassDialog`（另有 `GlassNativeDialog*` / `createConfirm`）、`GlassToastProvider`（融合原版 `GlassToaster` 与 `gatherPage` 涟漪）、`GlassAlertBanner`、`GlassProgress`、`GlassContextRing`、`GlassBadge`、`GlassRefractiveBadge`、`GlassChip`、`GlassAvatar`
- **动效与光学**：`GlassParticleOrb` & `GlassOrbBadge`（深海冰蓝纯球体 3D 粒子球，内核/外壳统一弹性拉伸回弹 + 6 状态色效）、`GlassTiltCard`、`GlassSwap`、`o3-stagger-in`、`o3-text-shimmer`、`GlassSvgLens`、`GlassLoupe`（封装 `samasante/liquid-glass`）

## 目录布局

```text
src/
  core/              # Only3UI 共享光学核心、无障碍 Context 与主题预设
  components/        # 统一融合与扩充后的组件导出（Apple 原生色板 + tokens）
  vendor/            # 3 套 MIT 开源库原样源码与许可证归档
    liquid-glass/
    samasante-liquid-glass/
    rdev-liquid-glass/
  app/
    gallery/         # 组件素材库展台（39 组）
    upstream/        # 原版对照展台（22 组）
    ai4paper/        # AI4Paper 拆分预览与工作台
    lab/             # 光学实验室
tokens/              # tokens.json -> npm run tokens 生成 CSS / SwiftUI / WebView
```

## 快速运行

```bash
npm install
npm run dev
npm run build
```

## 开源致谢

详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

- **[bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)**（MIT，含 glimm / Distortion Waves / glisse 上游致谢）
- **[samasante/liquid-glass](https://github.com/samasante/liquid-glass)**（MIT）
- **[rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react)**（MIT）

## License

MIT — 见 [LICENSE](./LICENSE)。
