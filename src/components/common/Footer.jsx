// 底栏组件：包含版权信息和导航链接
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <div className="footer-nav">
      <span className="small">© {new Date().getFullYear()} Raricy.com</span>
      <span className="small">你是不是正在找聪明山的网站？不在这儿哦。</span>
    </div>
  )
}