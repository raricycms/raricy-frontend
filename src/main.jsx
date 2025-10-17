// 应用入口文件：挂载 React 根节点，并配置路由与页面结构
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

// 布局与页面：采用"根布局 + 子页面"形式，便于扩展新路由
import RootLayout from './layouts/RootLayout.jsx'
import Home from './pages/Home.jsx'

// 文章相关页面
import ArticlesList from './pages/articles/ArticlesList.jsx'
import ArticleDetail from './pages/articles/ArticleDetail.jsx'

// 测试相关页面
import TestsList from './pages/tests/TestsList.jsx'
import TestDetail from './pages/tests/TestDetail.jsx'
import TestResult from './pages/tests/TestResult.jsx'

// 调查相关页面
import SurveysList from './pages/surveys/SurveysList.jsx'

// 使用 BrowserRouter 进行前端路由控制：
// - 顶层渲染 RootLayout（包含头部/底部与 <Outlet />）
// - 子路由对应各功能页面，新增页面仅需添加一个 <Route>
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}> 
          {/* 首页 */}
          <Route index element={<Home />} />
          
          {/* 文章相关路由 */}
          <Route path="articles" element={<ArticlesList />} />
          <Route path="articles/:id" element={<ArticleDetail />} />
          
          {/* 测试相关路由 */}
          <Route path="tests" element={<TestsList />} />
          <Route path="tests/:id" element={<TestDetail />} />
          <Route path="tests/:id/result" element={<TestResult />} />
          
          {/* 调查相关路由 */}
          <Route path="surveys" element={<SurveysList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
