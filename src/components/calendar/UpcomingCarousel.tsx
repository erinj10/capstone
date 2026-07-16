import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'

export interface UpcomingCarouselItem {
  id: string
  title: string
  subtitle: string
  meta: string
  badge: string
  accent: string
}

interface UpcomingCarouselProps {
  title: string
  subtitle: string
  items: UpcomingCarouselItem[]
}

export default function UpcomingCarousel({ title, subtitle, items }: UpcomingCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startXRef = useRef(0)

  const safeItems = useMemo(() => items.slice(0, 6), [items])
  const total = safeItems.length

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total)
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    startXRef.current = event.clientX
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setDragOffset(event.clientX - startXRef.current)
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const delta = event.clientX - startXRef.current
    if (Math.abs(delta) > 50) {
      goTo(activeIndex + (delta < 0 ? 1 : -1))
    }
    setDragging(false)
    setDragOffset(0)
  }

  if (!safeItems.length) return null

  return (
    <section className="rounded-[24px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_80px_-24px_rgba(17,24,39,0.2)] backdrop-blur-xl">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => goTo(activeIndex - 1)} className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:bg-slate-100" aria-label="Previous card">
            ←
          </button>
          <button type="button" onClick={() => goTo(activeIndex + 1)} className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:bg-slate-100" aria-label="Next card">
            →
          </button>
        </div>
      </div>

      <div
        className="relative h-64 overflow-visible touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          setDragging(false)
          setDragOffset(0)
        }}
        style={{ cursor: dragging ? 'grabbing' : 'grab' }}
      >
        <div className="absolute inset-0 flex items-center justify-center [perspective:1400px] [transform-style:preserve-3d]">
          {safeItems.map((item, index) => {
            const offset = ((index - activeIndex + total) % total)
            const normalized = offset > total / 2 ? offset - total : offset
            const angle = normalized * 64
            const depth = normalized === 0 ? 0 : normalized < 0 ? -220 : 220
            const x = normalized * 174
            const opacity = normalized === 0 ? 1 : 0.58
            const scale = normalized === 0 ? 1 : 0.82
            const active = normalized === 0

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`absolute left-1/2 top-1/2 flex h-44 w-56 flex-col justify-between rounded-[24px] border border-white/70 p-4 text-left text-white shadow-[0_20px_50px_-24px_rgba(17,24,39,0.45)] transition-all duration-700 ease-out ${active ? 'ring-2 ring-amber-300/70' : ''}`}
                style={{
                  transform: `translate(-50%, -50%) translateX(${x + dragOffset * 0.3}px) translateZ(${depth}px) rotateY(${angle}deg) scale(${scale})`,
                  opacity,
                  background: `linear-gradient(135deg, ${item.accent})`,
                }}
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80">{item.badge}</p>
                  <h4 className="mt-3 text-lg font-semibold">{item.title}</h4>
                  <p className="mt-2 text-sm text-white/90">{item.subtitle}</p>
                </div>
                <div className="flex items-center justify-between text-sm text-white/85">
                  <span>{item.meta}</span>
                  <span>{active ? '●' : '◌'}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {safeItems.map((item, index) => (
          <button key={item.id} type="button" onClick={() => setActiveIndex(index)} className={`h-2.5 rounded-full transition-all ${index === activeIndex ? 'w-6 bg-slate-900' : 'w-2.5 bg-slate-300'}`} aria-label={`Go to ${item.title}`} />
        ))}
      </div>
      <p className="mt-3 text-center text-xs font-medium uppercase tracking-[0.24em] text-slate-500">Swipe, drag, or tap a card to rotate</p>
    </section>
  )
}
