// 测试详情页面 - 答题界面
import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getTestById } from '../../services/dataService'

export default function TestDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [test, setTest] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    // 查找测试
    const foundTest = getTestById(id)
    
    if (foundTest) {
      setTest(foundTest)
      setLoading(false)
    } else {
      setError('测试未找到')
      setLoading(false)
    }
  }, [id])

  // 处理选项选择
  const handleOptionSelect = (optionId) => {
    const newAnswers = {
      ...answers,
      [currentQuestion?.id]: optionId
    }
    setAnswers(newAnswers)
  }

  const currentQuestion = test?.questions?.[currentQuestionIndex];
  const isCurrentQuestionAnswered = answers[currentQuestion?.id] !== undefined;

  // 处理下一步
  const handleNext = () => {
    if (currentQuestionIndex < test.questions.length - 1) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setIsAnimating(false)
      }, 150)
    }
  }

  // 处理上一步
  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex - 1)
        setIsAnimating(false)
      }, 150)
    }
  }

  // 提交测试
  const handleSubmit = () => {
    // 计算结果
    const result = calculateResult(test, answers)
    
    // 保存结果到localStorage
    localStorage.setItem(`test_${test.id}_result`, JSON.stringify({
      testId: test.id,
      testTitle: test.title,
      answers,
      result,
      completedAt: new Date().toISOString()
    }))
    
    // 跳转到结果页面
    navigate(`/tests/${test.id}/result`)
  }

  // 计算测试结果
  const calculateResult = (test, userAnswers) => {
    // 检查是否有复杂得分结构（如学习风格测试）
    const firstQuestion = test.questions[0]
    const firstOption = firstQuestion?.options[0]
    
    // 学习风格测试的得分计算（多维度）
    if (firstOption && firstOption.score && typeof firstOption.score === 'object') {
      const dimensionScores = { visual: 0, auditory: 0, kinesthetic: 0 }
      
      // 计算每个维度的得分
      Object.entries(userAnswers || {}).forEach(([questionId, optionId]) => {
        const question = test.questions.find(q => q.id === questionId)
        const selectedOption = question?.options.find(opt => opt.id === optionId)
        
        if (selectedOption && selectedOption.score) {
          Object.entries(selectedOption.score).forEach(([dimension, score]) => {
            dimensionScores[dimension] += score
          })
        }
      })
      
      // 找出最高分的维度
      let highestDimension = 'visual'
      Object.entries(dimensionScores).forEach(([dimension, score]) => {
        if (score > dimensionScores[highestDimension]) {
          highestDimension = dimension
        }
      })
      
      return {
        type: test.scoringRules[highestDimension],
        description: test.scoringRules.description[highestDimension],
        dimensionScores
      }
    }
    
    // 普通测试的得分计算（单一维度）
    let totalScore = 0
    Object.entries(userAnswers || {}).forEach(([questionId, optionId]) => {
      const question = test.questions.find(q => q.id === questionId)
      const selectedOption = question?.options.find(opt => opt.id === optionId)
      
      if (selectedOption && typeof selectedOption.score === 'number') {
        totalScore += selectedOption.score
      }
    })
    
    // 根据总分确定结果
    let resultType = ''
    let resultDescription = ''
    
    for (const [key, rule] of Object.entries(test.scoringRules || {})) {
      const [min, max] = rule.range
      if (totalScore >= min && totalScore <= max) {
        resultType = rule.result || key
        resultDescription = rule.description
        break // 找到匹配的规则后立即退出循环
      }
    }
    
    return {
      score: totalScore,
      type: resultType,
      description: resultDescription
    }
  }

  if (loading) {
    return (
      <section className="test-detail-section">
        <div className="container">
          <p className="loading">加载中...</p>
        </div>
      </section>
    )
  }

  if (error || !test) {
    return (
      <section className="test-detail-section">
        <div className="container">
          <p className="error">{error}</p>
          <button className="back-btn" onClick={() => navigate('/tests')}>
            返回测试列表
          </button>
        </div>
      </section>
    )
  }

  const currentAnswer = answers[currentQuestion?.id]
  const isLastQuestion = currentQuestionIndex === test.questions.length - 1

  return (
    <section className="test-detail-section">
      <div className="container">
        <div className="test-container">
          {/* 测试标题 */}
          <div className="test-header">
            <h1 className="test-title">{test.title}</h1>
          </div>

          {/* 免责声明 */}
          {test.disclaimer && (
            <div className="disclaimer-section">
              <div className="disclaimer-content">
                <strong>重要提示：</strong>
                {test.disclaimer}
              </div>
            </div>
          )}

          {/* 问题内容 - 黑色卡片布局 */}
          <div className={`question-card ${isAnimating ? 'fade-out' : 'fade-in'}`}>
            {/* 进度信息 */}
            <div className="question-card-progress">
              {currentQuestionIndex + 1} / {test.questions.length}
            </div>
            
            <h2 className="question-text">{currentQuestion.text}</h2>
            <div className="options-container">
              {currentQuestion.options.map(option => (
                <button
                  key={option.id}
                  className={`option-btn ${currentAnswer === option.id ? 'selected' : ''}`}
                  onClick={() => handleOptionSelect(option.id)}
                >
                  <span className="option-radio">
                    <span className="radio-outer">
                      <span className="radio-inner"></span>
                    </span>
                  </span>
                  <span className="option-text">{option.text}</span>
                </button>
              ))}
            </div>
            
            {/* 操作按钮 */}
            <div className="question-card-actions">
              <Link to="/tests" className="back-to-list-btn">
                查看更多测试
              </Link>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                {currentQuestionIndex > 0 && (
                  <button className="prev-btn" onClick={handlePrevious}>
                    上一题
                  </button>
                )}
                
                {isLastQuestion ? (
                  <button 
                    className="submit-btn" 
                    onClick={handleSubmit}
                    disabled={!isCurrentQuestionAnswered}
                  >
                    提交测试
                  </button>
                ) : (
                  <button 
                    className="next-btn" 
                    onClick={handleNext}
                    disabled={!isCurrentQuestionAnswered}
                  >
                    下一题
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}