import { useEffect, useRef } from 'react'

// 轻量粒子背景：独立于页面内容，适合作为装饰性动效层
// - 自动适配容器尺寸变化
// - 页面不可见时暂停动画，节省性能
export default function ParticleCanvas({ className = '' }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: null, y: null })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // 简易防抖：限制 resize 回调触发频率
    const debounce = (fn, wait = 250) => {
      let t
      return (...args) => {
        clearTimeout(t)
        t = setTimeout(() => fn.apply(null, args), wait)
      }
    }

    // 画布随父容器自适应
    function resize() {
      const parent = canvas.parentElement
      canvas.width = parent.clientWidth
      canvas.height = parent.clientHeight
      init()
    }

    // 简单粒子：边界反弹 + 位置更新
    class Particle {
      constructor(x, y, dx, dy, r, color) {
        this.x = x; this.y = y; this.dx = dx; this.dy = dy; this.r = r; this.color = color
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()
      }
      update() {
        if (this.x - this.r > canvas.width) this.x = 0
        if (this.x + this.r < 0) this.x = canvas.width
        if (this.y > canvas.height) { this.y = 0; this.x = Math.random() * canvas.width }
        this.x += this.dx; this.y += this.dy
        this.draw()
      }
    }

    // 初始化粒子群：根据当前尺寸随机分布
    function init() {
      particlesRef.current = []
      // 桌面/移动端不同粒子数量：桌面 150，手机 80
      const isMobile = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches
      const num = isMobile ? 80 : 150
      for (let i = 0; i < num; i++) {
        const r = Math.random() * 2.5 + 1
        const x = Math.random() * (canvas.width - r * 2) + r
        const y = Math.random() * (canvas.height - r * 2) + r
        const dx = (Math.random() - 1) * 1
        const dy = (Math.random() + 2 ) * 1
        particlesRef.current.push(new Particle(x, y, dx, dy, r, 'rgba(255,255,255,0.5)'))
      }
    }

    // 动画循环：清屏 + 更新所有粒子
    function animate() {
      rafRef.current = requestAnimationFrame(animate)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particlesRef.current.forEach((p) => p.update())
    }

    function onMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
    }
    function onLeave() {
      mouseRef.current.x = null
      mouseRef.current.y = null
    }
    // 页面可见性：不可见暂停，返回时恢复
    function onVisibility() {
      if (document.hidden) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
      } else if (!rafRef.current) {
        animate()
      }
    }

    resize()
    animate()
    const resizer = debounce(resize)
    window.addEventListener('resize', resizer)
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseout', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    // 清理监听与动画帧
    return () => {
      window.removeEventListener('resize', resizer)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseout', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} />
}

