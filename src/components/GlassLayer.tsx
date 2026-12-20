import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react'
import { GlassLayer as WebGLGlassLayer, GlassReveal, GlassStyles, GlassSwap, followGlass, type GlassLayerProps, type GlassMaterial, type GlassOptics } from '@/core/glass-layer'
import { useOnly3UI } from '@/core/provider'
import { createLensMapGenerator, DEFAULT_LENS_PARAMS, DISPERSION_SPREAD, matrixForAxisScale } from '@/core/svg-displacement'

export { GlassReveal, GlassStyles, GlassSwap, followGlass }
export type { GlassMaterial, GlassOptics }

export interface Only3GlassLayerProps extends Omit<GlassLayerProps, 'disabled'> {
  /** Override global engine mode for this specific layer */
  forceMaterial?: boolean
  /** Corner radius in px for Tier-2 SVG SDF displacement mode */
  svgRadius?: number
}

/**
 * Generates an inline SVG displacement filter URI for Tier-2 live-DOM refraction.
 */
function useSvgRefractionFilter(enabled: boolean, width: number, height: number, radius: number, frost: number) {
  const rawId = useId()
  const filterId = `o3-svg-${rawId.replace(/:/g, '')}`
  const [mapUri, setMapUri] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || typeof document === 'undefined') return
    try {
      const w = Math.max(40, Math.min(360, Math.round(width)))
      const h = Math.max(28, Math.min(260, Math.round(height)))
      const gen = createLensMapGenerator(128)
      const uri = gen.generate({
        lensHalfWidth: w / 2,
        lensHalfHeight: h / 2,
        borderRadius: Math.min(radius, Math.min(w, h) / 2),
        depth: 0.42,
        clipToShape: true,
        softEdge: true,
        curvature: 0.45,
        bend: 0.18,
        bendWidth: 0.16,
      })
      gen.dispose()
      setMapUri(uri)
    } catch {
      setMapUri(null)
    }
  }, [enabled, width, height, radius, frost])

  return { filterId, mapUri }
}

/**
 * Only3GlassLayer — bridges the 3-tier optical architecture:
 *   Tier 1 (webgl): Shared WebGL2 refractive lens renderer (bilalgursen/liquid-glass MIT)
 *   Tier 2 (svg):   Live-DOM SDF rounded-rect <feDisplacementMap> refraction (samasante/liquid-glass MIT)
 *   Tier 3 (material / reducedTransparency): Native Apple translucent or solid opaque surface
 */
export function Only3GlassLayer({
  material = 'clear',
  blur = 0,
  tint,
  forceMaterial = false,
  svgRadius = 20,
  optics,
  ...rest
}: Only3GlassLayerProps) {
  const { engine, reducedTransparency, reducedMotion } = useOnly3UI()
  const useWebGL = !forceMaterial && !reducedTransparency && engine === 'webgl'
  const useSvg = !forceMaterial && !reducedTransparency && engine === 'svg'
  const { filterId, mapUri } = useSvgRefractionFilter(useSvg, 220, 64, svgRadius, Math.min(8, blur))

  if (useSvg && mapUri) {
    const scale = 14
    const disp = 0.25 * DISPERSION_SPREAD
    const mat = matrixForAxisScale(scale, scale)
    const svgBackdropStyle: CSSProperties = {
      backdropFilter: `url(#${filterId}) blur(${Math.max(4, blur + 4)}px) saturate(155%)`,
      WebkitBackdropFilter: `blur(${Math.max(6, blur + 6)}px) saturate(160%)`,
    }
    return (
      <>
        <svg className="pointer-events-none fixed h-0 w-0 opacity-0" aria-hidden="true">
          <defs>
            <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
              <feImage href={mapUri} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="o3map" />
              <feDisplacementMap in="SourceGraphic" in2="o3map" scale={scale * (1 + disp)} xChannelSelector="R" yChannelSelector="G" result="rDisp" />
              <feDisplacementMap in="SourceGraphic" in2="o3map" scale={scale} xChannelSelector="R" yChannelSelector="G" result="gDisp" />
              <feDisplacementMap in="SourceGraphic" in2="o3map" scale={scale * (1 - disp)} xChannelSelector="R" yChannelSelector="G" result="bDisp" />
              <feColorMatrix in="rDisp" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rCh" />
              <feColorMatrix in="gDisp" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="gCh" />
              <feColorMatrix in="bDisp" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="bCh" />
              <feBlend in="rCh" in2="gCh" mode="screen" result="rg" />
              <feBlend in="rg" in2="bCh" mode="screen" result="rgb" />
              <feComponentTransfer in="rgb" data-matrix={mat}>
                <feFuncA type="linear" slope="1" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>
        <span
          aria-hidden="true"
          data-only3-tier="svg"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ ...svgBackdropStyle, zIndex: -1 }}
        />
      </>
    )
  }

  return (
    <WebGLGlassLayer
      material={material}
      blur={blur}
      tint={tint}
      optics={optics}
      disabled={!useWebGL}
      pull={reducedMotion ? false : rest.pull}
      swell={reducedMotion ? false : rest.swell}
      {...rest}
    />
  )
}

/**
 * Utility badge reporting the active optical rendering tier for debugging / lab UI.
 */
export function useOpticalTierLabel(): string {
  const { engine, reducedTransparency } = useOnly3UI()
  if (reducedTransparency) return '高对比实色 (减少透明度)'
  if (engine === 'webgl') return 'WebGL2 折射透镜'
  if (engine === 'svg') return 'SVG SDF 实时折射'
  return 'CSS 系统材质'
}
