import { cn } from '@/lib/cn'

export function GlassSkeleton({ className }: { className?: string }) {
  return <div className={cn('o3-skeleton rounded-[10px]', className)} aria-hidden="true" />
}

export function GlassSkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'o3-material-surface flex w-full max-w-[300px] flex-col gap-3 rounded-[20px] p-4',
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <GlassSkeleton className="size-10 shrink-0 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <GlassSkeleton className="h-3.5 w-3/4 rounded-full" />
          <GlassSkeleton className="h-2.5 w-1/2 rounded-full" />
        </div>
      </div>
      <GlassSkeleton className="h-3 w-full rounded-full" />
      <GlassSkeleton className="h-3 w-5/6 rounded-full" />
    </div>
  )
}
