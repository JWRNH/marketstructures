'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface Question {
  question: string
  options: string[]
  correctAnswer: number
}

const questions: Question[] = [
  {
    question: "Which market structure is characterized by many buyers and sellers with homogeneous products?",
    options: ["Monopoly", "Oligopoly", "Perfect Competition", "Monopolistic Competition"],
    correctAnswer: 2
  },
  {
    question: "In which market structure does a single firm dominate the entire market?",
    options: ["Perfect Competition", "Oligopoly", "Monopolistic Competition", "Monopoly"],
    correctAnswer: 3
  },
  {
    question: "Which market structure features few large firms with interdependent decision-making?",
    options: ["Oligopoly", "Monopoly", "Perfect Competition", "Contestable Markets"],
    correctAnswer: 0
  },
  {
    question: "In which market structure do firms sell differentiated products but have many competitors?",
    options: ["Perfect Competition", "Monopolistic Competition", "Oligopoly", "Contestable Markets"],
    correctAnswer: 1
  },
  {
    question: "Which market structure is characterized by low barriers to entry and exit?",
    options: ["Monopoly", "Oligopoly", "Contestable Markets", "Perfect Competition"],
    correctAnswer: 2
  }
]

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}

const MarketStructuresQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const handleAnswerClick = (selectedOption: number) => {
    setSelectedAnswer(selectedOption)
    
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }

    setTimeout(() => {
      setSelectedAnswer(null)
      const nextQuestion = currentQuestion + 1
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion)
      } else {
        setShowScore(true)
      }
    }, 1000)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowScore(false)
    setSelectedAnswer(null)
  }

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6"
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Market Structures Quiz</h2>
      {showScore ? (
        <motion.div
          className="text-center"
          variants={fadeInVariants}
        >
          <p className="text-xl mb-4 text-gray-700 dark:text-gray-300">
            You scored {score} out of {questions.length}
          </p>
          <button
            onClick={resetQuiz}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-300"
          >
            Retry Quiz
          </button>
        </motion.div>
      ) : (
        <>
          <p className="mb-4 text-gray-700 dark:text-gray-300">Question {currentQuestion + 1} of {questions.length}</p>
          <p className="text-lg mb-4 text-gray-800 dark:text-gray-200">{questions[currentQuestion].question}</p>
          <div className="space-y-2">
            {questions[currentQuestion].options.map((option, index) => (
              <motion.button
                key={index}
                variants={fadeInVariants}
                onClick={() => handleAnswerClick(index)}
                className={`w-full text-left p-2 rounded-md transition-colors duration-300 ${
                  selectedAnswer === null
                    ? 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                    : selectedAnswer === index
                    ? index === questions[currentQuestion].correctAnswer
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                    : index === questions[currentQuestion].correctAnswer
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}
                disabled={selectedAnswer !== null}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </>
      )}
    </motion.div>
  )
}

export default MarketStructuresQuiz
