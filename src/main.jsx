// 应用入口文件：挂载 React 根节点，并配置路由与页面结构
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

// 布局与页面：采用“根布局 + 子页面”形式，便于扩展新路由
import RootLayout from './layouts/RootLayout.jsx'
import Home from './pages/Home.jsx'

// 使用 BrowserRouter 进行前端路由控制：
// - 顶层渲染 RootLayout（包含头部/底部与 <Outlet />）
// - 子路由对应各功能页面，新增页面仅需添加一个 <Route>
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}> 
          {/* index = 首页，仅保留主页 */}
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
