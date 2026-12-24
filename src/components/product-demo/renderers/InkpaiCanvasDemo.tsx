import { useCallback, useEffect, useRef, type PointerEvent } from 'react'
import { INKPAI_TEMPLATES } from '../../../data/inkpaiTemplates'

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

export function InkpaiCanvasDemo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const blockRef = useRef<HTMLDivElement>(null)
  const currentPos = useRef({ x: 0, y: 0 })
  const targetPos = useRef({ x: 0, y: 0 })
  const velocity = useRef({ vx: 0, vy: 0 })
  const bounds = useRef({ minX: 0, maxX: 0, minY: 0, maxY: 0 })
  const isDragging = useRef(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const dragStartTarget = useRef({ x: 0, y: 0 })
  const lastPointer = useRef({ x: 0, y: 0, time: 0 })
  const ready = useRef(false)
  const visible = useRef(true)
  const reduceMotion = useRef(false)

  const apply = useCallback(() => {
    const { x, y } = currentPos.current
    if (gridRef.current) {
      gridRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
    }
  }, [])

  const measure = useCallback(() => {
    const grid = gridRef.current
    const container = containerRef.current
    if (!grid || !container) return
    const cw = container.clientWidth
    const ch = container.clientHeight
    const block = blockRef.current
    if (!block) return
    const gw = grid.offsetWidth
    const gh = grid.offsetHeight
    if (cw <= 0 || ch <= 0 || gw <= 0 || gh <= 0) return
    const maxY = 6
    const minY = Math.min(maxY, ch - gh - 6)
    const x = (cw - block.offsetWidth) / 2 - block.offsetLeft
    bounds.current = { minX: x, maxX: x, minY, maxY }
    if (!ready.current) {
      currentPos.current = { x, y: maxY }
      targetPos.current = { x, y: maxY }
      ready.current = true
    }
    currentPos.current = { x, y: clamp(currentPos.current.y, minY, maxY) }
    targetPos.current = { x, y: clamp(targetPos.current.y, minY, maxY) }
    apply()
  }, [apply])

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    measure()
    const container = containerRef.current
    const grid = gridRef.current
    const observer = new ResizeObserver(measure)
    if (container) observer.observe(container)
    if (grid) observer.observe(grid)
    const view = container
      ? new IntersectionObserver(([entry]) => {
          visible.current = entry.isIntersecting
        })
      : null
    if (container && view) view.observe(container)

    let frame = 0
    let last = performance.now()
    const render = (now: number) => {
      frame = requestAnimationFrame(render)
      const dt = Math.min((now - last) / 16.67, 3)
      last = now
      if (!visible.current || !ready.current) return
      const b = bounds.current
      if (!isDragging.current) {
        if (Math.abs(velocity.current.vy) > 0.01) {
          velocity.current.vy *= Math.pow(0.94, dt)
          targetPos.current.y += velocity.current.vy * dt
        } else {
          velocity.current.vy = 0
        }
        const clamped = clamp(targetPos.current.y, b.minY, b.maxY)
        if (clamped !== targetPos.current.y) {
          targetPos.current.y = clamped
          velocity.current.vy = 0
        }
      }
      const lerp = 1 - Math.pow(1 - (isDragging.current ? 0.35 : 0.14), dt)
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerp
      currentPos.current.x = targetPos.current.x
      apply()
    }
    frame = requestAnimationFrame(render)

    // 滚轮：区域内还能继续滚动时滚动画布，到顶或到底后交还给页面
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      const b = bounds.current
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? container?.clientHeight ?? 1 : 1
      const dy = event.deltaY * unit
      const next = clamp(targetPos.current.y - dy, b.minY, b.maxY)
      if (next === targetPos.current.y) return
      event.preventDefault()
      velocity.current.vy = 0
      targetPos.current.y = next
    }
    container?.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      view?.disconnect()
      container?.removeEventListener('wheel', onWheel)
    }
  }, [apply, measure])

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    event.preventDefault()
    event.stopPropagation()
    isDragging.current = true
    dragStart.current = { x: event.clientX, y: event.clientY }
    dragStartTarget.current = { ...targetPos.current }
    lastPointer.current = { x: event.clientX, y: event.clientY, time: performance.now() }
    velocity.current = { vx: 0, vy: 0 }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    event.stopPropagation()
    const b = bounds.current
    const dy = event.clientY - dragStart.current.y
    const wanted = dragStartTarget.current.y + dy
    const next = clamp(wanted, b.minY, b.maxY)
    // 手机上拖到顶或到底后，多出的位移交给页面滚动
    if (event.pointerType !== 'mouse') {
      const overflow = wanted - next
      if (overflow !== 0) window.scrollBy(0, -overflow)
      if (overflow !== 0) {
        dragStart.current.y += overflow
        dragStartTarget.current.y = next
      }
    }
    const now = performance.now()
    const dt = Math.max(now - lastPointer.current.time, 1)
    const vy = ((event.clientY - lastPointer.current.y) / dt) * 14
    velocity.current.vy = velocity.current.vy * 0.25 + vy * 0.75
    lastPointer.current = { x: event.clientX, y: event.clientY, time: now }
    targetPos.current.y = clamp(dragStartTarget.current.y + (event.clientY - dragStart.current.y), b.minY, b.maxY)
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return
    isDragging.current = false
    if (performance.now() - lastPointer.current.time > 80) velocity.current.vy = 0
    if (reduceMotion.current) velocity.current.vy = 0
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <div
      ref={containerRef}
      className="inkpai-canvas"
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDragStart={(event) => event.preventDefault()}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
      }}
    >
      <div className="inkpai-canvas__glow inkpai-canvas__glow--a" />
      <div className="inkpai-canvas__glow inkpai-canvas__glow--b" />
      <div ref={gridRef} className="inkpai-canvas__grid">
        {[0, 1, 2].map((copy) => (
          <div key={copy} ref={copy === 1 ? blockRef : undefined} className="inkpai-canvas__block">
            {INKPAI_TEMPLATES.map((item, index) => (
              <article key={item.id} className="inkpai-canvas__card">
                <img
                  src={'/templates/inkpai/' + item.id + '.webp'}
                  alt=""
                  width={480}
                  height={480}
                  loading={copy === 1 && index < 6 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="inkpai-canvas__photo"
                />
                <p className="inkpai-canvas__title">{item.title}</p>
                <p className="inkpai-canvas__subtitle">{item.subtitle}</p>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
