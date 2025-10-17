// 根布局组件：定义应用的整体页面结构
import { Outlet, Link } from 'react-router-dom'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'

export default function RootLayout() {
  return (
    <div className="app-root">
      {/* 站点头部：吸顶、轻量背景与导航 */}
      <header className="site-header">
        <div className="container header-inner">
          {/* 品牌区域：回到首页 */}
          <Link to="/" className="brand" aria-label="Raricy.com 首页">
            <img src="/favicon.png" alt="Raricy.com 首页" className="brand-icon" width={40} height={40}/>
            <span className="brand-text">Raricy.com · 智慧河</span>
          </Link>
          {/* 主导航：三个功能链接 */}
          <Header />
        </div>
      </header>

      {/* 子页面出口 */}
      <main className="site-main">
        <Outlet />
      </main>

      {/* 站点底部 */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <Footer />
        </div>
      </footer>
    </div>
  )
}

