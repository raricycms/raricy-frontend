// 测试列表页面
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllTests } from '../../services/dataService'

export default function TestsList() {
  const [tests, setTests] = useState([])

  useEffect(() => {
    const allTests = getAllTests()
    setTests(allTests)
  }, [])

  return (
    <section className="tests-list-section">
      <div className="container">
        <h1 className="page-title">测试列表</h1>
        <p className="page-description">通过这些测试，了解更多关于自己的信息</p>

        <div className="tests-grid">
          {tests.map(test => (
            <div key={test.id} className="test-card">
              <h2 className="test-card-title">{test.title}</h2>
              <p className="test-card-description">{test.description}</p>
              <div className="test-card-info">
                <span className="question-count">{test.questions.length} 个问题</span>
              </div>
              <Link to={`/tests/${test.id}`} className="test-start-btn">
                开始测试
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}