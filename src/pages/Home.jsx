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
          </div>
        </div>
      </section>

      {/* 探索区域 */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="features-header">
            <h2 className="features-title">探索</h2>
            <p className="features-subtitle">以下是此网站的核心内容。</p>
          </div>

          <div className="features-grid">
            <div className="feature-card content-type-1">
              <div className="feature-card-body">
                <div className="feature-icon">📝</div>
                <h4 className="feature-card-title">文章/故事</h4>
                <p className="feature-card-text">学习与分享。</p>
                <a href="/articles" className="feature-btn">开始阅读</a>
              </div>
            </div>

            <div className="feature-card content-type-2">
              <div className="feature-card-body">
                <div className="feature-icon">🧪</div>
                <h4 className="feature-card-title">测试/测评</h4>
                <p className="feature-card-text">认识你自己</p>
                <a href="/tests" className="feature-btn">开始测试</a>
              </div>
            </div>

            <div className="feature-card content-type-3">
              <div className="feature-card-body">
                <div className="feature-icon">📊</div>
                <h4 className="feature-card-title">问卷调查</h4>
                <p className="feature-card-text">感谢您的付出</p>
                <a href="/surveys" className="feature-btn">参与调查</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 渐变过渡区域 - 添加自然的渐变 */}
      {/*<div className="gradient-transition"></div>*/}
      
      {/* 其他链接区域 */}
      <section className="other-links-section">
        <div className="container">
          <div className="other-links-content">
            <h2 className="other-links-title">其它链接</h2>
            <div className="link-card smart-mountain-card">
              <a href="https://raricy.com" target="_blank" rel="noopener noreferrer" className="smart-mountain-link">
                <h3>聪明山</h3>
                <p>访问我们的主网站</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

