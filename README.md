# Only3UI

面向 macOS / iOS 风格的通用 **Liquid Glass 动效 UI 组件素材库**，采用苹果原生中性灰阶与系统语义色（`#007AFF` / `#34C759` / `#FF9500` / `#FF3B30`），不局限于单一项目，可复用于任意 React 应用。仓库同时包含 **3 套完整迁入的 MIT 开源液态玻璃组件库（`src/vendor/`）**，以及基于 Only3UI 封装组件拆分的 **[AI4Paper](https://github.com/lljjcc426/ai4paper)** 桌面端模块预览。

> 本仓库完全独立构建与维护，未修改 `lljjcc426/ai4paper` 原仓库或本机代码。

## 视图结构

1. **组件素材库（默认首页，`src/components/`）**：按 7 大分类组织，共 26 组 Only3UI 封装交互展台，接入统一主题、无障碍「减少透明度 / 减弱动态」开关与苹果原生色板。
2. **开源原版库（`src/app/upstream/` & `src/vendor/`）**：原样迁入 3 个 MIT 开源项目并保留许可证文件，共 **22 组交互展台**：
   - **`bilalgursen/liquid-glass`**（41 文件，[docs](https://liquidglass.onemorethink.dev/docs)）：`GlassButton`、`GlassActionButton`（含 `sweepPage` 波纹）、`GlassTabs`、`GlassCounter`、`GlassSlideToConfirm`、`GlassCard`（live 折射）、`GlassButtonGroup`、`GlassBadge`、`GlassDropdownMenu`、`GlassPopover`、`GlassMenu`（含子菜单）、`GlassSelect`、`GlassDialog` / `createConfirm`、`GlassToaster`（含 `gatherPage` 涟漪）、`GlassInput` / `GlassInputError`、`GlassSearch`（多分类液滴分裂与异步层）、`GlassAccordion`（tiles）、`GlassDateReel`、`GlassCarousel`、`controls/`（`Switch`、`RangeSlider`、`Checkbox`）。
   - **`samasante/liquid-glass`**：零依赖 SVG SDF `Glass`（`refract` 面板与 `glassValue` 无重渲染放大镜），附带 WebGL 视频/Canvas 透镜引擎。
   - **`rdev/liquid-glass-react`**：`LiquidGlass`（`standard` / `polar` / `prominent` / `shader` 四种模式、鼠标弹性位移与边缘色差）。
3. **AI4Paper 拆分预览（`src/app/ai4paper/`）**：复用 Only3UI 组件拆分为 6 个独立模块预览与完整工作台。
4. **光学实验室（`src/app/lab/`）**：实时调节折射强度、边缘倒角、雾化模糊与色散等参数。

## 组件素材库清单（`src/components/`）

- **按钮与操作**：`GlassButton`、`GlassActionButton`、`GlassSlideToConfirm`、`GlassButtonGroup`
- **导航与切换**：`GlassSegments`、`GlassTabs`、`GlassBreadcrumb`、`GlassDock`
- **表单与输入**：`GlassInput` / `GlassSearchInput`、`GlassOtpInput`、`GlassColorPalette`、`GlassSelect`、`GlassSwitch`、`GlassSlider`（含 `GlassCounter`）、`GlassStepper`、`GlassCheckbox`
- **卡片与容器**：`GlassCard`、`GlassCarousel`、`GlassAccordion`、`GlassSplitPane`、`GlassDrawer`
- **通用小组件**：`GlassMediaPlayer`、`GlassDateReel`、`GlassSkeleton` / `GlassSkeletonCard`、`GlassFloatingBar`
- **浮层与反馈**：`GlassCommandPalette`（`⌘K`）、`GlassPopover`、`GlassMenu`、`GlassTooltip`、`GlassDialog`、`GlassToastProvider`、`GlassAlertBanner`、`GlassProgress`、`GlassContextRing`、`GlassBadge`、`GlassRefractiveBadge`、`GlassChip`、`GlassAvatar`
- **动效与光学**：`GlassTiltCard`、`GlassSwap`、`o3-stagger-in`、`o3-text-shimmer`、`GlassSvgLens`

## 目录布局

```text
src/
  core/              # Only3UI 封装的 WebGL2 / SVG 折射核心与无障碍层
  components/        # Only3UI 通用液态玻璃组件（统一 Apple 原生色板与 tokens）
  vendor/
    liquid-glass/              # bilalgursen/liquid-glass 原样源码 + LICENSE
    samasante-liquid-glass/    # samasante/liquid-glass 原样源码 + LICENSE
    rdev-liquid-glass/         # rdev/liquid-glass-react 原样源码 + LICENSE
  app/
    gallery/         # 组件素材库展台
    upstream/        # 开源原版库展台（22 组交互演示 + 按仓库筛选）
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
