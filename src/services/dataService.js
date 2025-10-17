// 数据服务模块 - 从文件夹读取多个JSON文件

// 动态导入所有文章文件
const articlesModules = import.meta.glob('../data/articles/*.json', { eager: true })

// 动态导入所有测试文件
const testsModules = import.meta.glob('../data/tests/*.json', { eager: true })

// 获取所有文章数据
export const getAllArticles = () => {
  const articles = []
  Object.values(articlesModules).forEach(module => {
    articles.push(module.default)
  })
  // 按发布日期排序（最新的在前）
  return articles.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
}

// 获取所有测试数据
export const getAllTests = () => {
  const tests = []
  Object.values(testsModules).forEach(module => {
    tests.push(module.default)
  })
  // 按ID排序
  return tests.sort((a, b) => parseInt(a.id) - parseInt(b.id))
}

// 根据ID获取单个文章
export const getArticleById = (id) => {
  const articles = getAllArticles()
  return articles.find(article => article.id === id)
}

// 根据ID获取单个测试
export const getTestById = (id) => {
  const tests = getAllTests()
  return tests.find(test => test.id === id)
}

// 根据分类获取文章
export const getArticlesByCategory = (category) => {
  const articles = getAllArticles()
  if (category === 'all') return articles
  return articles.filter(article => article.category === category)
}

// 搜索文章
export const searchArticles = (searchTerm) => {
  const articles = getAllArticles()
  if (!searchTerm) return articles
  
  const term = searchTerm.toLowerCase()
  return articles.filter(article => 
    article.title.toLowerCase().includes(term) ||
    article.content.toLowerCase().includes(term) ||
    article.tags.some(tag => tag.toLowerCase().includes(term))
  )
}