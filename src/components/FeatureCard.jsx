import { Link } from 'react-router-dom'

// 通用功能卡片：图标 + 标题 + 描述 + 行动按钮
// 可点击整卡，同时保留内部 Link 以适配键盘与可达性
export default function FeatureCard({ kind, icon, title, text, to = '#', cta = '了解更多', onClick }) {
  return (
    <article className={`feature-card card-${kind}`} onClick={onClick} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.()}>
      <div className="card-body">
        <div className="feature-icon" aria-hidden>{icon}</div>
        <h4 className="card-title">{title}</h4>
        <p className="card-text">{text}</p>
        <div className="spacer" />
        <Link to={to} className="btn btn-outline small">{cta}</Link>
      </div>
    </article>
  )
}

