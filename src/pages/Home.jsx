// 主页：保留简洁的 Hero（粒子背景 + 标题/副标题）
import { useMemo, useState, useEffect } from 'react'
import ParticleCanvas from '../components/ParticleCanvas.jsx'
// import LightbulbIcon from '../components/LightbulbIcon.jsx'; //不再需要

export default function Home() {
  // 动态副标题轮播：每 2.4s 在短语间切换
  const titles = useMemo(() => ['探索', '创作', '阅读', '思考'], [])
  const subtitles = useMemo(() => ['让界面发光', '让智慧发光', '让世界发光', '为自己发光'], [])
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % titles.length), 2400)
    return () => clearInterval(id)
  }, [titles.length])

  return (
    <>
      {/* Hero：渐变背景 + 粒子层 + 文字 */}
      <section className="hero-section" id="home">
        <ParticleCanvas className="hero-canvas" />
        <div className="container hero-content">
          <div className="hero-grid">
            <div className="hero-text">
              <h1 className="hero-title">智慧河</h1>
              <p className="hero-sub">{titles[idx]} · {subtitles[idx]}</p>
              <p className="hero-desc">欢迎来到 Raricy.com 的主页。</p>
            </div>
            {/* 
            <div className="hero-visual" aria-hidden="true">
              <LightbulbIcon className="lightbulb" />
            </div>
             */}
          </div>
        </div>
      </section>
    </>
  )
}

