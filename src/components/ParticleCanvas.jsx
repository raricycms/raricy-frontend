import { useEffect, useRef } from 'react'

// 轻量粒子背景：独立于页面内容，适合作为装饰性动效层
// - 自动适配容器尺寸变化
// - 页面不可见时暂停动画，节省性能
export default function ParticleCanvas({ className = '', darkMode = true }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: null, y: null, inside: false })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    const g = 0.01
    let wind = 0
    let t = 0
    let lastTs = 0
    // 不限制帧率：按 requestAnimationFrame 节奏推进，物理随 dt 缩放
    // 速度整体缩放（>1 稍微更快些）
    const speedScale = 3
    // 正弦运动速度缩放（<1 放慢；=1 原速；>1 加快）
    const oscSpeedScale = 1.1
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
      constructor(x, y, dx, dy, r, f, color) {
        this.x = x; this.y = y; this.dx = dx; this.dy = dy; this.r = r; this.f = f; this.color = color
        this.v = Math.sqrt(dx**2 + dy**2)
        // 实时鼠标向量与距离（供外部使用）
        this.mouseVecX = 0 // 粒子→鼠标 的 X 轴矢量分量（未归一化）
        this.mouseVecY = 0 // 粒子→鼠标 的 Y 轴矢量分量（未归一化）
        this.mouseDist2 = Infinity // 与鼠标的距离平方，用于无开方的阈值判断
        this.mouseDist = Infinity // 与鼠标的欧氏距离（开方后），仅在需要时计算
        this.mouseDirX = 0 // 指向鼠标的方向单位向量 X 分量
        this.mouseDirY = 0 // 指向鼠标的方向单位向量 Y 分量

        // 鼠标悬停时的横向正弦目标参数（随机）
        this.oscAmp = (Math.random() * 0.06 + 0.02) * canvas.width // 振幅 A（像素）
        this.oscOmega = (Math.random() * 0.6 + 0.2) * Math.PI // 角频率 ω（rad/s），更慢
        this.oscPhase = Math.random() * Math.PI * 2 // 相位 φ（rad）
        this.oscSpeedJitter = 0.8 + Math.random() * 0.4 // 个体速度微差（0.8x ~ 1.2x）
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()
      }
      update(mx, my, dtScale, globalTime) {
        if (this.x - this.r > canvas.width) this.x = 0
        if (this.x + this.r < 0) this.x = canvas.width
        if (this.y > canvas.height) {
          this.y = 0
          this.x = Math.random() * 60 - 30 + this.x
        }
        // 加速度/外力按 dtScale 缩放，保证不同帧率下速度一致
        this.dy += g * dtScale
        this.dx += wind * (Math.random() - 0.2) * dtScale
        this.dx -= this.dx * Math.abs(this.dx) * this.f * dtScale
        this.dy -= this.dy * Math.abs(this.dy) * this.f * dtScale
        if (!isCoarsePointer && mouseRef.current.inside) {
          // 让 x 围绕鼠标做近似正弦震荡：目标 x = mx + A * sin(ωt + φ)
          if (mx != null) {
            // 频率有效值：避免外部将 oscSpeedScale 设为 0 导致无振荡
            const oscScale = Math.max(0.01, oscSpeedScale) * this.oscSpeedJitter
            const omegaEff = this.oscOmega * oscScale
            const targetX = mx + this.oscAmp * Math.sin(globalTime * omegaEff + this.oscPhase)
            const springK = 0.001 // 弹性系数（跟随强度），更柔和
            this.dx += (targetX - this.x) * springK * dtScale
          }
        }
        this.v = Math.sqrt(this.dx**2 + this.dy**2)
        
        // 计算与鼠标的矢量与距离（位移前的位置）
        if (mx == null || my == null) {
          this.mouseVecX = 0
          this.mouseVecY = 0
          this.mouseDist2 = Infinity
          this.mouseDist = Infinity
          this.mouseDirX = 0
          this.mouseDirY = 0
        } else {
          const vx = mx - this.x
          const vy = my - this.y
          const d2 = vx * vx + vy * vy
          this.mouseVecX = vx
          this.mouseVecY = vy
          this.mouseDist2 = d2
          if (d2 > 0) {
            const inv = 1 / Math.sqrt(d2)
            this.mouseDirX = vx * inv
            this.mouseDirY = vy * inv
            this.mouseDist = d2 * inv
          } else {
            this.mouseDirX = 0
            this.mouseDirY = 0
            this.mouseDist = 0
          }
        }
        // 位置积分按 dtScale（以及 speedScale）缩放
        const integ = dtScale * speedScale
        this.x += this.dx * integ; this.y += this.dy * integ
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
        const r = Math.random() * 2.4 + 2
        // 初始生成：若鼠标已在画布上，则在其附近带宽内随机，否则全宽随机
        let x
        if (!isCoarsePointer && mouseRef.current.inside && mouseRef.current.x != null) {
          const centerX = mouseRef.current.x
          const band = Math.max(120, canvas.width * 0.2)
          const half = band * 0.5
          const minX = Math.max(r, centerX - half)
          const maxX = Math.min(canvas.width - r, centerX + half)
          x = minX + Math.random() * Math.max(1, maxX - minX)
        } else {
          x = Math.random() * (canvas.width - r * 2) + r
        }
        const y = Math.random() * (canvas.height - r * 2) + r
        const f = Math.random() * 0.001 + 0.001
        const dx = (Math.random() - 0.8) * 1
        const dy = (Math.random() + 2 ) * 1
        // 根据darkMode属性设置粒子颜色
        const particleColor = darkMode ? 
          'rgba(255,255,255,0.5)' : // 深色背景下使用白色粒子
          'rgba(0,0,0,0.3)'; // 浅色背景下使用深色粒子
        particlesRef.current.push(new Particle(x, y, dx, dy, r, f, particleColor))
      }
    }

    // 动画循环：清屏 + 更新所有粒子
    function animate(ts) {
      rafRef.current = requestAnimationFrame(animate)
      if (typeof ts !== 'number') return
      if (!lastTs) lastTs = ts
      const dt = Math.min(0.05, (ts - lastTs) / 1000)
      lastTs = ts
      t += dt
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      wind += Math.random() * 0.001 - 0.0005
      wind = Math.max(-0.01, Math.min(0.01, wind))
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      // 将 dt 映射为以 60fps 为基线的缩放：dtScale = dt * 60
      const dtScale = dt * 60
      particlesRef.current.forEach((p) => p.update(mx, my, dtScale, t))
    }

    // 监听整个文档的鼠标移动，根据相对 canvas 的坐标判断是否在画布内
    function onDocMove(e) {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height
      mouseRef.current.inside = inside
      if (inside) {
        mouseRef.current.x = x
        mouseRef.current.y = y
      } else {
        mouseRef.current.x = null
        mouseRef.current.y = null
      }
    }
    function onDocLeave() {
      mouseRef.current.inside = false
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
    if (!isCoarsePointer) {
      document.addEventListener('mousemove', onDocMove)
      document.addEventListener('mouseleave', onDocLeave)
    }
    document.addEventListener('visibilitychange', onVisibility)

    // 清理监听与动画帧
    return () => {
      window.removeEventListener('resize', resizer)
      if (!isCoarsePointer) {
        document.removeEventListener('mousemove', onDocMove)
        document.removeEventListener('mouseleave', onDocLeave)
      }
      document.removeEventListener('visibilitychange', onVisibility)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} />
}

