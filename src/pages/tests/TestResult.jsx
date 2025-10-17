// 测试结果页面
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getTestById } from '../../services/dataService'

export default function TestResult() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [result, setResult] = useState(null)
  const [testTitle, setTestTitle] = useState('')
  const [error, setError] = useState(null)

  const dimensionNameMap = {
    visual: '视觉学习',
    auditory: '听觉学习',
    kinesthetic: '动觉学习'
  }

  useEffect(() => {
    loadTestResult()
  }, [id])

  const loadTestResult = () => {
    try {
      const savedResult = localStorage.getItem(`test_${id}_result`)
      
      if (savedResult) {
        const parsedResult = JSON.parse(savedResult)
        setResult(parsedResult.result)
        setTestTitle(parsedResult.testTitle)
      } else {
        setError('未找到测试结果，请先完成测试')
      }
    } catch (err) {
      console.error('加载测试结果失败:', err)
      setError('加载测试结果失败，请重试')
    }
  }

  const getDimensionDisplayName = (dimension) => {
    return dimensionNameMap[dimension] || dimension
  }

  const handleRetakeTest = () => {
    try {
      localStorage.removeItem(`test_${id}_result`)
      navigate(`/tests/${id}`)
    } catch (err) {
      console.error('清除测试结果失败:', err)
    }
  }

  const handleBackToTests = () => {
    navigate('/tests')
  }

  if (error || !result) {
    return (
      <section className="test-result-section">
        <div className="container">
          <p className="error">{error}</p>
          <button className="back-btn" onClick={handleBackToTests}>
            返回测试列表
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="test-result-section">
      <div className="container">
        <div className="result-container">
          <h1 className="result-title">测试结果</h1>
          <h2 className="test-name">{testTitle}</h2>
          
          <div className="result-content">
            <div className="result-card">
              <h3 className="result-type">{result.type}</h3>
              <p className="result-description">{result.description}</p>
              
              {/* 如果有维度得分（学习风格测试），显示详细得分 */}
              {result.dimensionScores && (
                <div className="dimension-scores">
                  <h4>详细得分</h4>
                  <div className="score-bars">
                    {Object.entries(result.dimensionScores).map(([dimension, score]) => (
                      <div key={dimension} className="score-bar-item">
                        <span className="dimension-name">
                          {getDimensionDisplayName(dimension)}
                        </span>
                        <div className="score-bar">
                          <div 
                            className="score-fill" 
                            style={{ width: `${score * 100 / 4}%` }}
                          />
                        </div>
                        <span className="score-value">{score}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* 如果有总分（性格测试），显示总分 */}
              {result.score !== undefined && (
                <div className="total-score">
                  <p>总分: <strong>{result.score}</strong></p>
                </div>
              )}
            </div>
          </div>

          <div className="result-actions">
            <button className="retake-btn" onClick={handleRetakeTest}>
              再次测试
            </button>
            <button className="back-to-list-btn" onClick={handleBackToTests}>
              查看更多测试
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}