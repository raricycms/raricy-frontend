// 问卷调查列表页面 - 暂时显示暂无问卷
import { useNavigate } from 'react-router-dom'

export default function SurveysList() {
  const navigate = useNavigate()

  return (
    <section className="surveys-list-section">
      <div className="container">
        <h1 className="page-title">问卷调查</h1>
        
        <div className="no-surveys-container">
          <div className="no-surveys-icon">📊</div>
          <h2 className="no-surveys-title">暂无问卷</h2>
          <p className="no-surveys-description">
            目前还没有可用的调查问卷，敬请期待后续更新。
          </p>
          <button 
            className="back-to-home-btn"
            onClick={() => navigate('/')}
          >
            返回首页
          </button>
        </div>
      </div>
    </section>
  )
}