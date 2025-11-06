'use client'

import { useState } from 'react'
import styles from './page.module.css'

const questions = [
  {
    id: 1,
    left: { label: 'Luxury Car', emoji: '🚗' },
    right: { label: 'Family', emoji: '👶' }
  },
  {
    id: 2,
    left: { label: 'Money', emoji: '💰' },
    right: { label: 'Love', emoji: '❤️' }
  },
  {
    id: 3,
    left: { label: 'Career Success', emoji: '📈' },
    right: { label: 'Personal Freedom', emoji: '🦅' }
  },
  {
    id: 4,
    left: { label: 'Fame', emoji: '⭐' },
    right: { label: 'Privacy', emoji: '🏡' }
  },
  {
    id: 5,
    left: { label: 'Adventure', emoji: '🏔️' },
    right: { label: 'Stability', emoji: '⚓' }
  },
  {
    id: 6,
    left: { label: 'Knowledge', emoji: '📚' },
    right: { label: 'Experience', emoji: '🌍' }
  },
  {
    id: 7,
    left: { label: 'Power', emoji: '👑' },
    right: { label: 'Happiness', emoji: '😊' }
  }
]

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const handleChoice = (choice: 'left' | 'right') => {
    const newAnswers = [...answers, choice]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
      }, 300)
    } else {
      setTimeout(() => {
        setShowResults(true)
      }, 300)
    }
  }

  const resetSurvey = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (showResults) {
    return (
      <div className={styles.container}>
        <div className={styles.results}>
          <h1 className={styles.resultsTitle}>your desires revealed</h1>
          <p className={styles.resultsSubtitle}>here's what you chose</p>

          <div className={styles.resultsList}>
            {questions.map((q, index) => (
              <div key={q.id} className={styles.resultItem}>
                <span className={styles.resultEmoji}>
                  {answers[index] === 'left' ? q.left.emoji : q.right.emoji}
                </span>
                <span className={styles.resultLabel}>
                  {answers[index] === 'left' ? q.left.label : q.right.label}
                </span>
              </div>
            ))}
          </div>

          <button className={styles.resetButton} onClick={resetSurvey}>
            take again
          </button>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>what do you want</h1>
        <p className={styles.subtitle}>discover what you truly desire in life • 45 seconds</p>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
        </div>
        <p className={styles.questionNumber}>{currentQuestion + 1} of {questions.length}</p>
      </div>

      <div className={styles.choices}>
        <button
          className={styles.choice}
          onClick={() => handleChoice('left')}
        >
          <div className={styles.choiceEmoji}>{question.left.emoji}</div>
          <div className={styles.choiceLabel}>{question.left.label}</div>
          <div className={styles.choiceButton}>I prefer left</div>
        </button>

        <button
          className={styles.choice}
          onClick={() => handleChoice('right')}
        >
          <div className={styles.choiceEmoji}>{question.right.emoji}</div>
          <div className={styles.choiceLabel}>{question.right.label}</div>
          <div className={styles.choiceButton}>I prefer right</div>
        </button>
      </div>
    </div>
  )
}
