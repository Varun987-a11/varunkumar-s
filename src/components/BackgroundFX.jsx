import { useEffect, useRef, useState } from 'react'

export default function BackgroundFX() {
  const canvasRef = useRef(null)
  const glowRef = useRef(null)
  const [progress, setProgress] = useState(0)

  // Subtle ambient constellation canvas
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W = 0
    let H = 0
    let dots = []
    let animId
    const pointer = { x: -1000, y: -1000, active: false }

    function onMouseMove(e) {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }
    function onMouseOut() {
      pointer.active = false
    }

    function initDots() {
      dots = []
      const count = Math.min(Math.floor(window.innerWidth / 24), 52)
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.2 + 0.5,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          alpha: Math.random() * 0.3 + 0.08,
        })
      }
    }

    function resize() {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      initDots()
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0) d.x = W
        if (d.x > W) d.x = 0
        if (d.y < 0) d.y = H
        if (d.y > H) d.y = 0

        if (pointer.active) {
          const dx = pointer.x - d.x
          const dy = pointer.y - d.y
          const dist = Math.hypot(dx, dy)
          if (dist < 140 && dist > 0) {
            const force = (140 - dist) / 140
            ctx.beginPath()
            ctx.moveTo(d.x, d.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.14 * force})`
            ctx.lineWidth = 0.9
            ctx.stroke()
          }
        }

        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(125, 211, 252, ${d.alpha})`
        ctx.fill()

        for (let j = i + 1; j < dots.length; j++) {
          const d2 = dots[j]
          const dist = Math.hypot(d.x - d2.x, d.y - d2.y)
          if (dist < 115) {
            ctx.beginPath()
            ctx.moveTo(d.x, d.y)
            ctx.lineTo(d2.x, d2.y)
            ctx.strokeStyle = `rgba(129, 140, 248, ${0.07 * (1 - dist / 115)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseout', onMouseOut)
    window.addEventListener('resize', resize)
    resize()
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseout', onMouseOut)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // Cursor spotlight glow
  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let currentX = targetX
    let currentY = targetY
    let animId

    function onMove(e) {
      targetX = e.clientX
      targetY = e.clientY
    }

    function animate() {
      currentX += (targetX - currentX) * 0.12
      currentY += (targetY - currentY) * 0.12
      glow.style.left = `${currentX}px`
      glow.style.top = `${currentY}px`
      animId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    animate()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  // Top scroll progress bar
  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="bg-grid" />
      <div className="ambient-mesh" />
      <div className="cursor-glow" ref={glowRef} />
      <canvas id="bg-canvas" ref={canvasRef} />
      <div id="progress-bar" style={{ width: `${progress}%` }} />
    </>
  )
}
