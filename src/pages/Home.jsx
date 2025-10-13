// 主页：包含 Hero（粒子背景）与 Features（四卡入口）
import { useMemo, useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ParticleCanvas from '../components/ParticleCanvas.jsx'
import FeatureCard from '../components/FeatureCard.jsx'

export default function Home() {
  const navigate = useNavigate()

  // 动态副标题轮播：每 2.4s 在四个短语间切换
  const titles = useMemo(() => ['探索故事', '玩点游戏', '读写博客', '小巧工具'], [])
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % titles.length), 2400)
    return () => clearInterval(id)
  }, [titles.length])

  return (
    <>
      {/* Hero：渐变背景 + 粒子层 + 文字与 CTA */}
      <section className="hero-section" id="home">
        <ParticleCanvas className="hero-canvas" />
        <div className="container hero-content">
          <div className="hero-grid">
            <div className="hero-text">
              <h1 className="hero-title">智明阁</h1>
              <p className="hero-sub">{titles[idx]} · 让界面发光</p>
              <p className="hero-desc">欢迎来到 Raricy.com 的主页。在这里你可以进入网站的大部分页面。</p>
              <div className="hero-cta">
                <a className="btn btn-custom" href="#features">开始探索</a>
                <Link className="btn btn-ghost" to="/blog">阅读博客</Link>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="lightbulb">💡</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features：四个栏目入口，统一卡片组件，支持点击与键盘 Enter/Space */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">栏目</h2>
            <p className="section-desc">以下是本站的核心内容</p>
          </div>

          <div className="features-grid">
            <FeatureCard
              kind="story"
              icon="📘"
              title="故事 / 短篇"
              text="一些原创故事与短篇，也有生成式小品。"
              onClick={() => navigate('/story')}
              to="/story"
              cta="开始阅读"
            />
            <FeatureCard
              kind="game"
              icon="🎮"
              title="小游"
              text="一些前端小游戏，类型多样，部分 powered by AI。"
              onClick={() => navigate('/game')}
              to="/game"
              cta="开始游玩"
            />
            <FeatureCard
              kind="blog"
              icon="📝"
              title="博客 / 文章"
              text="技术、生活与想法分享。"
              onClick={() => navigate('/blog')}
              to="/blog"
              cta="阅读文章"
            />
            <FeatureCard
              kind="tool"
              icon="🛠️"
              title="工具箱"
              text="常用小工具合辑：Base 编码、正则测试等，助你更高效。"
              onClick={() => navigate('/tools')}
              to="/tools"
              cta="打开工具箱"
            />
          </div>
        </div>
      </section>
    </>
  )
}

