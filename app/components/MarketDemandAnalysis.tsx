'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}

const MarketDemandAnalysis: React.FC = () => {
  const [income, setIncome] = useState(50000)
  const [priceOfGood, setPriceOfGood] = useState(100)
  const [priceOfSubstitute, setPriceOfSubstitute] = useState(120)
  const [consumerTaste, setConsumerTaste] = useState(5)

  const calculateDemand = () => {
    // This is a simplified demand function for illustration purposes
    return Math.round(
      (income / 1000) * 
      (100 / priceOfGood) * 
      (priceOfSubstitute / 100) * 
      (consumerTaste / 5)
    )
  }

  const chartData = {
    labels: ['Current Demand'],
    datasets: [
      {
        label: 'Quantity Demanded',
        data: [calculateDemand()],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Market Demand Analysis',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Quantity Demanded',
        },
      },
    },
  }

  return (
    <motion.div
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Market Demand Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Average Income ($)</label>
          <input
            type="range"
            min="20000"
            max="100000"
            step="1000"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: ${income.toLocaleString()}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price of Good ($)</label>
          <input
            type="range"
            min="50"
            max="200"
            step="5"
            value={priceOfGood}
            onChange={(e) => setPriceOfGood(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: ${priceOfGood}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price of Substitute Good ($)</label>
          <input
            type="range"
            min="50"
            max="200"
            step="5"
            value={priceOfSubstitute}
            onChange={(e) => setPriceOfSubstitute(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: ${priceOfSubstitute}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Consumer Taste (1-10)</label>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={consumerTaste}
            onChange={(e) => setConsumerTaste(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: {consumerTaste}</span>
        </div>
      </div>
      <div className="mb-4">
        <Bar data={chartData} options={options} />
      </div>
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Estimated Quantity Demanded: {calculateDemand()} units
        </p>
      </div>
    </motion.div>
  )
}

export default MarketDemandAnalysis
