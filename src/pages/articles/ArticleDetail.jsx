// 文章详情页面
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getArticleById } from '../../services/dataService'

export default function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // 查找文章
    const foundArticle = getArticleById(id)
    
    if (foundArticle) {
      setArticle(foundArticle)
      setLoading(false)
    } else {
      setError('文章未找到')
      setLoading(false)
    }
  }, [id])

  if (loading) {
    return (
      <section className="article-detail-section">
        <div className="container">
          <p className="loading">加载中...</p>
        </div>
      </section>
    )
  }

  if (error || !article) {
    return (
      <section className="article-detail-section">
        <div className="container">
          <p className="error">{error}</p>
          <Link to="/articles" className="back-link">返回文章列表</Link>
        </div>
      </section>
    )
  }

  // 将文章内容按换行符分割，用于渲染
  const contentParagraphs = article.content.split('\n\n').filter(p => p.trim())

  return (
    <section className="article-detail-section">
      <div className="container">
        <div className="article-detail-container">
          {/* 文章标题和元信息 */}
          <div className="article-header">
            <h1 className="article-title">{article.title}</h1>
            <div className="article-meta">
              <span className="article-category">{article.category}</span>
              <span className="article-date">{article.publishDate}</span>
              <span className="article-author">作者: {article.author}</span>
            </div>
            <div className="article-tags">
              {article.tags.map(tag => (
                <span key={tag} className="article-tag">{tag}</span>
              ))}
            </div>
          </div>

          {/* 文章内容 */}
          <div className="article-content">
            {contentParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* 返回按钮 */}
          <div className="article-actions">
            <Link to="/articles" className="back-link">
              ← 返回文章列表
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}