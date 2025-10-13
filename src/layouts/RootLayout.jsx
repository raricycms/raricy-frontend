import { NavLink, Outlet, Link } from 'react-router-dom'

// 根布局：应用的公共框架
// - Header：品牌 + 主导航
// - <Outlet />：渲染当前路由对应的子页面
// - Footer：底部版权与标语
export default function RootLayout() {
  return (
    <div className="app-root">
      {/* 站点头部：吸顶、轻量背景与导航 */}
      <header className="site-header">
        <div className="container header-inner">
          {/* 品牌区域：回到首页 */}
          <Link to="/" className="brand" aria-label="Raricy.com 首页">
            <span className="brand-mark" aria-hidden>R</span>
            <span className="brand-text">Raricy · 智明阁</span>
          </Link>
          {/* 主导航：NavLink 可自动标记激活态 */}
          <nav className="site-nav" aria-label="主导航">
            <NavLink to="/story" className="nav-link">故事</NavLink>
            <NavLink to="/game" className="nav-link">游戏</NavLink>
            <NavLink to="/blog" className="nav-link">博客</NavLink>
            <NavLink to="/tools" className="nav-link">工具</NavLink>
          </nav>
        </div>
      </header>

      {/* 子页面出口 */}
      <main>
        <Outlet />
      </main>

      {/* 站点底部 */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="small">© {new Date().getFullYear()} Raricy.com</span>
          <span className="small">你是不是正在找清醒温柔的网站？也许就在这里。</span>
        </div>
      </footer>
    </div>
  )
}

