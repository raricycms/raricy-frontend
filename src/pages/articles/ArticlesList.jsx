// 文章列表页面
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllArticles, getArticlesByCategory, searchArticles } from '../../services/dataService'

export default function ArticlesList() {
  const [articles, setArticles] = useState([])
  const [category, setCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // 加载文章数据
  useEffect(() => {
    const allArticles = getAllArticles()
    setArticles(allArticles)
  }, [])

  // 获取所有分类
  const categories = ['all', ...new Set(articles.map(article => article.category))]

  // 过滤文章
  const filteredArticles = articles.filter(article => {
    const matchesCategory = category === 'all' || article.category === category
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.content.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="articles-list-section">
      <div className="container">
        <h1 className="page-title">文章列表</h1>
        
        {/* 搜索和分类筛选 */}
        <div className="filter-container">
          <input 
            type="text" 
            placeholder="搜索文章..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="category-filter">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`category-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat === 'all' ? '全部' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* 文章列表 */}
        <div className="articles-grid">
          {filteredArticles.length > 0 ? (
            filteredArticles.map(article => (
              <article key={article.id} className="article-card">
                <div className="article-card-header">
                  <h2 className="article-card-title">
                    <Link to={`/articles/${article.id}`}>{article.title}</Link>
                  </h2>
                  <div className="article-meta">
                    <span className="article-category">{article.category}</span>
                    <span className="article-date">{article.publishDate}</span>
                    <span className="article-author">{article.author}</span>
                  </div>
                </div>
                <p className="article-excerpt">
                  {article.content.substring(0, 100)}...
                </p>
                <div className="article-tags">
                  {article.tags.map(tag => (
                    <span key={tag} className="article-tag">{tag}</span>
                  ))}
                </div>
                <Link to={`/articles/${article.id}`} className="article-read-more">
                  阅读全文 →
                </Link>
              </article>
            ))
          ) : (
            <p className="no-articles">暂无符合条件的文章</p>
          )}
        </div>
      </div>
    </section>
  )
}