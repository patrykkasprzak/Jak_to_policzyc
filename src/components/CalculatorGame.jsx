import { useEffect, useRef, useState } from 'react'
import { generateMathProblem } from '../utils/mathProblems.js'

const OPERATIONS = [
  { value: 'add', label: 'Dodawanie' },
  { value: 'subtract', label: 'Odejmowanie' },
  { value: 'multiply', label: 'Mnożenie' },
  { value: 'divide', label: 'Dzielenie' },
  { value: 'power', label: 'Potęgowanie' },
  { value: 'root', label: 'Pierwiastkowanie' },
]

const TOTAL_QUESTIONS = 10

function CalculatorGame() {
  const [selectedOps, setSelectedOps] = useState(['add', 'subtract'])
  const [timeOption, setTimeOption] = useState('0')
  const [customTime, setCustomTime] = useState('')
  const [setupError, setSetupError] = useState('')

  const [stage, setStage] = useState('setup')
  const [timeLimit, setTimeLimit] = useState(0)
  const [questionNumber, setQuestionNumber] = useState(0)
  const [problem, setProblem] = useState(null)
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState({ text: '', type: '' })
  const [timeLeft, setTimeLeft] = useState(0)
  const [isLocked, setIsLocked] = useState(false)

  const inputRef = useRef(null)
  const timeLimitRef = useRef(0)

  const toggleOperation = (value) => {
    setSelectedOps((prev) =>
      prev.includes(value) ? prev.filter((op) => op !== value) : [...prev, value],
    )
  }

  const showQuestion = (number) => {
    setQuestionNumber(number)
    setProblem(generateMathProblem(selectedOps))
    setAnswer('')
    setFeedback({ text: '', type: '' })
    setTimeLeft(timeLimitRef.current)
    setIsLocked(false)
  }

  const startGame = () => {
    if (selectedOps.length === 0) {
      setSetupError('Wybierz przynajmniej jedno działanie!')
      return
    }
    setSetupError('')

    let limit = timeOption === 'custom' ? parseInt(customTime, 10) : parseInt(timeOption, 10)
    if (Number.isNaN(limit) || limit <= 0) limit = 0
    setTimeLimit(limit)
    timeLimitRef.current = limit

    setScore(0)
    setStage('active')
    showQuestion(1)
  }

  const processResult = (isCorrect, isTimeout) => {
    setIsLocked(true)
    if (isCorrect) {
      setScore((s) => s + 1)
      setFeedback({ text: 'Dobrze!', type: 'feedback-correct' })
    } else if (isTimeout) {
      setFeedback({ text: `Czas minął! Poprawna odpowiedź: ${problem.answer}`, type: 'feedback-wrong' })
    } else {
      setFeedback({ text: `Źle. Poprawna odpowiedź: ${problem.answer}`, type: 'feedback-wrong' })
    }
  }

  const checkAnswer = () => {
    if (isLocked || !problem) return
    const userAnswer = answer.trim().replace(',', '.')
    processResult(userAnswer === problem.answer, false)
  }

  useEffect(() => {
    if (stage !== 'active' || timeLimit === 0 || isLocked) return
    if (timeLeft <= 0) {
      processResult(false, true)
      return
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearTimeout(timer)
  }, [stage, timeLimit, isLocked, timeLeft])

  useEffect(() => {
    if (stage !== 'active' || !isLocked) return
    const timer = setTimeout(() => {
      if (questionNumber >= TOTAL_QUESTIONS) {
        setStage('summary')
      } else {
        showQuestion(questionNumber + 1)
      }
    }, 2500)
    return () => clearTimeout(timer)
  }, [isLocked])

  useEffect(() => {
    if (stage === 'active' && !isLocked) inputRef.current?.focus()
  }, [stage, isLocked, problem])

  return (
    <section id="gra-kalkulator" className="game-section">
      <h2>Kalkulator</h2>

      {stage === 'setup' && (
        <div id="game-setup">
          <div className="game-config">
            <div className="config-group">
              <label>Wybierz działania w grze:</label>
              <div className="checkbox-group">
                {OPERATIONS.map((op) => (
                  <label key={op.value}>
                    <input
                      type="checkbox"
                      checked={selectedOps.includes(op.value)}
                      onChange={() => toggleOperation(op.value)}
                    />{' '}
                    {op.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="config-group">
              <label htmlFor="time-limit">Czas na odpowiedź:</label>
              <div className="time-input-row">
                <select
                  id="time-limit"
                  value={timeOption}
                  onChange={(e) => {
                    setTimeOption(e.target.value)
                    if (e.target.value !== 'custom') setCustomTime('')
                  }}
                >
                  <option value="0">Nieograniczony</option>
                  <option value="20">20 sekund</option>
                  <option value="15">15 sekund</option>
                  <option value="10">10 sekund</option>
                  <option value="custom">Własny...</option>
                </select>
                {timeOption === 'custom' && (
                  <input
                    type="number"
                    id="custom-time"
                    placeholder="Wpisz sekundy"
                    min="1"
                    autoFocus
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="game-instructions">
            <h3>Jak wpisywać wyniki?</h3>
            <ul>
              <li>Ułamki zwykłe wpisuj używając ukośnika, np. <code>1/2</code></li>
              <li>Pierwiastki kwadratowe zapisuj jako "sqrt", np. √3 wpisz jako <code>sqrt(3)</code></li>
              <li>Pierwiastki sześcienne i wyższych stopni zapisuj potęgą, np. ∛8 jako <code>8^(1/3)</code></li>
            </ul>
          </div>

          {setupError && <p className="feedback-wrong">{setupError}</p>}
          <button className="btn-primary" onClick={startGame}>Rozpocznij grę</button>
        </div>
      )}

      {stage === 'active' && problem && (
        <div id="game-active">
          <div className="game-header">
            <span>Pytanie: {questionNumber}/{TOTAL_QUESTIONS}</span>
            {timeLimit > 0 && <span>Czas: {timeLeft}s</span>}
          </div>
          <div className="equation-display">{problem.question}</div>
          <input
            ref={inputRef}
            type="text"
            id="answer-input"
            placeholder="Twój wynik..."
            autoComplete="off"
            value={answer}
            disabled={isLocked}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') checkAnswer()
            }}
          />
          <button id="submit-answer-btn" className="btn-primary" disabled={isLocked} onClick={checkAnswer}>
            Sprawdź
          </button>
          <div id="feedback-message" className={feedback.type}>{feedback.text}</div>
        </div>
      )}

      {stage === 'summary' && (
        <div id="game-summary">
          <h3>Koniec gry!</h3>
          <p>Twój wynik: {score} / {TOTAL_QUESTIONS}</p>
          <button className="btn-primary" onClick={() => setStage('setup')}>Zagraj ponownie</button>
        </div>
      )}
    </section>
  )
}

export default CalculatorGame
