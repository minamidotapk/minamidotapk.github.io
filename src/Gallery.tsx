import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'

export type Design = { src: string; title: string }

export default function Gallery({ designs, start = 0 }: { designs: Design[]; start?: number }) {
  const total = designs.length
  const trackRef = useRef<HTMLDivElement>(null)
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pending = useRef<number | null>(null) // slide a button click is scrolling to
  const settledRef = useRef(start)
  const swipeX = useRef(0)
  const [active, setActive] = useState(start)
  const [settled, setSettled] = useState(start)
  const [status, setStatus] = useState('')
  const [view, setView] = useState<number | null>(null)

  const offsetOf = (i: number) => {
    const t = trackRef.current!
    const r = t.children[i].getBoundingClientRect()
    const tr = t.getBoundingClientRect()
    return r.left + r.width / 2 - (tr.left + tr.width / 2)
  }

  const nearest = () => {
    let best = 0
    for (let i = 1; i < total; i++) if (Math.abs(offsetOf(i)) < Math.abs(offsetOf(best))) best = i
    return best
  }

  const goTo = (i: number) => {
    const dx = offsetOf(i)
    setActive(i)
    if (Math.abs(dx) < 1) return // already there: no scroll, so no scrollend would clear pending
    pending.current = i
    trackRef.current!.scrollBy({ left: dx }) // smoothness comes from CSS, which respects reduced motion
  }

  const step = (dir: number) => goTo(Math.min(total - 1, Math.max(0, (pending.current ?? nearest()) + dir)))

  useEffect(() => {
    const t = trackRef.current!
    const settle = () => {
      pending.current = null
      const i = nearest()
      // move focus off a control before it becomes disabled
      if (i === 0 && document.activeElement === prevRef.current) nextRef.current?.focus()
      if (i === total - 1 && document.activeElement === nextRef.current) prevRef.current?.focus()
      setActive(i)
      setSettled(i)
      if (i !== settledRef.current) {
        settledRef.current = i
        setStatus(`Slide ${i + 1} of ${total}: ${designs[i].title}`)
      }
    }
    const hasScrollEnd = 'onscrollend' in window
    let frame = 0
    let timer = 0
    const onScroll = () => {
      if (!hasScrollEnd) {
        clearTimeout(timer)
        timer = window.setTimeout(settle, 120)
      }
      if (pending.current !== null || frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setActive(nearest())
      })
    }
    t.addEventListener('scroll', onScroll, { passive: true })
    if (hasScrollEnd) t.addEventListener('scrollend', settle)
    return () => {
      t.removeEventListener('scroll', onScroll)
      t.removeEventListener('scrollend', settle)
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [designs, total])

  // open centered on the start slide; 'instant' overrides the CSS smooth scrolling for this jump
  useEffect(() => {
    trackRef.current!.scrollBy({ left: offsetOf(start), behavior: 'instant' })
  }, [start])

  useEffect(() => {
    const d = dialogRef.current!
    if (view !== null && !d.open) d.showModal()
  }, [view])

  const show = (dir: number) => setView((v) => (v === null ? v : (v + dir + total) % total))

  // light-dismiss fallback where <dialog closedby> is unsupported (Safari)
  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype || e.target !== e.currentTarget) return
    const r = e.currentTarget.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close()
  }

  const onSwipeEnd = (e: PointerEvent) => {
    const dx = e.clientX - swipeX.current
    if (Math.abs(dx) > 50) show(dx < 0 ? 1 : -1)
  }

  const current = view === null ? null : designs[view]

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label="Design portfolio">
      <div className="carousel-controls">
        <button ref={prevRef} type="button" className="round" onClick={() => step(-1)} disabled={settled === 0} aria-label="Previous slide">
          ‹
        </button>
        <button ref={nextRef} type="button" className="round" onClick={() => step(1)} disabled={settled === total - 1} aria-label="Next slide">
          ›
        </button>
      </div>

      <div className="track" ref={trackRef} tabIndex={0} role="group" aria-label="Slides">
        {designs.map((d, i) => (
          <div
            key={d.src}
            className={i === active ? 'slide is-active' : 'slide'}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
          >
            <button type="button" onClick={() => setView(i)}>
              <img src={`designs/${d.src}`} alt={d.title} loading="lazy" decoding="async" />
            </button>
          </div>
        ))}
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">{status}</p>

      <nav className="markers" aria-label="Choose a slide">
        {designs.map((d, i) => (
          <button
            key={d.src}
            type="button"
            aria-label={`Go to slide ${i + 1}: ${d.title}`}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </nav>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current?.title ?? 'Design viewer'}
        {...({ closedby: 'any' } as object)}
        onClose={() => setView(null)}
        onClick={onDialogClick}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') show(-1)
          if (e.key === 'ArrowRight') show(1)
        }}
      >
        {current && (
          <>
            <form method="dialog">
              <button className="round close" aria-label="Close">✕</button>
            </form>
            <figure>
              <img
                src={`designs/${current.src}`}
                alt={current.title}
                onPointerDown={(e) => (swipeX.current = e.clientX)}
                onPointerUp={onSwipeEnd}
                draggable={false}
              />
              <figcaption className="lb-count">{view! + 1} / {total}</figcaption>
            </figure>
            <button type="button" className="round lb-prev" onClick={() => show(-1)} aria-label="Previous design">‹</button>
            <button type="button" className="round lb-next" onClick={() => show(1)} aria-label="Next design">›</button>
          </>
        )}
      </dialog>
    </section>
  )
}
