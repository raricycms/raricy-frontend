// 顶栏组件：包含导航链接
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <nav className="header-nav">
      <Link to="/" className="nav-link">首页</Link>
      <Link to="/articles" className="nav-link">文章</Link>
      <Link to="/tests" className="nav-link">测试</Link>
      <Link to="/surveys" className="nav-link">调查</Link>
    </nav>
  )
}