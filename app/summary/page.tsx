'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import MarketStructuresQuiz from '../components/MarketStructuresQuiz'
import MarketStructureComparison from '../components/MarketStructureComparison'
import EconomicSimulator from '../components/EconomicSimulator'
import MarketDemandAnalysis from '../components/MarketDemandAnalysis'

const marketStructures = [
  {
    title: "Perfect Competition",
    characteristics: ["Many buyers and sellers", "Homogeneous products"],
    href: "/perfect-competition",
  },
  {
    title: "Monopoly",
    characteristics: ["Single seller", "High barriers to entry"],
    href: "/monopoly",
  },
  {
    title: "Monopolistic Competition",
    characteristics: ["Many sellers", "Differentiated products"],
    href: "/monopolistic-competition",
  },
  {
    title: "Oligopoly",
    characteristics: ["Few large firms", "Interdependent decision-making"],
    href: "/oligopoly",
  },
  {
    title: "Contestable Markets",
    characteristics: ["Low barriers to entry/exit", "Potential competition"],
    href: "/contestable-markets",
  },
]

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}

export default function SummaryPage() {
  const [activeTab, setActiveTab] = useState('comparison')

  return (
    <motion.div 
      className="min-h-screen pt-16 pb-12 flex flex-col items-center bg-gray-50 dark:bg-gray-900"
      initial="hidden"
      animate="visible"
      variants={fadeInVariants}
      transition={{ duration: 0.5 }}
    >
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.section variants={fadeInVariants}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-gray-900 dark:text-gray-100 mb-8">
            Market Structures Summary
          </h1>
          <p className="text-xl text-center text-gray-700 dark:text-gray-300 mb-8">
            Explore and interact with various market structures to deepen your understanding of economic concepts.
          </p>
        </motion.section>

        <motion.section 
          variants={fadeInVariants}
          className="mb-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketStructures.map((structure) => (
              <motion.div
                key={structure.title}
                variants={fadeInVariants}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{structure.title}</h3>
                  <ul className="list-disc list-inside mb-4 text-gray-700 dark:text-gray-300">
                    {structure.characteristics.map((char, i) => (
                      <li key={i}>{char}</li>
                    ))}
                  </ul>
                  <Link href={structure.href} className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-300">
                    Read More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section 
          variants={fadeInVariants}
          className="mb-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <div className="flex flex-wrap border-b border-gray-200 dark:border-gray-700">
              <button
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'comparison'
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setActiveTab('comparison')}
              >
                Comparison Tool
              </button>
              <button
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'quiz'
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setActiveTab('quiz')}
              >
                Quiz
              </button>
              <button
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'simulator'
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setActiveTab('simulator')}
              >
                Economic Simulator
              </button>
              <button
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'demand'
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setActiveTab('demand')}
              >
                Demand Analysis
              </button>
            </div>
            <div className="p-6">
              {activeTab === 'comparison' && <MarketStructureComparison />}
              {activeTab === 'quiz' && <MarketStructuresQuiz />}
              {activeTab === 'simulator' && <EconomicSimulator />}
              {activeTab === 'demand' && <MarketDemandAnalysis />}
            </div>
          </div>
        </motion.section>

        <motion.section 
          variants={fadeInVariants}
          className="text-center"
        >
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Explore Further</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
            Dive deeper into each market structure to understand their unique characteristics and economic impacts.
          </p>
          <Link href="/" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-indigo-700 transition-colors duration-300">
            Start Exploring
          </Link>
        </motion.section>
      </main>
    </motion.div>
  )
}
