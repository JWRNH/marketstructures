'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}

const InteractiveGraph: React.FC = () => {
  const [slope, setSlope] = useState(2)
  const [intercept, setIntercept] = useState(10)

  const generateData = () => {
    const data = []
    for (let x = 0; x <= 10; x++) {
      data.push({ x, y: slope * x + intercept })
    }
    return data
  }

  const chartData = {
    labels: generateData().map(point => point.x.toString()),
    datasets: [
      {
        label: 'Supply Curve',
        data: generateData().map(point => point.y),
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Supply Curve',
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Quantity'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Price'
        }
      }
    }
  }

  return (
    <motion.div
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Interactive Supply Curve</h2>
      <div className="mb-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Slope</label>
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.1"
            value={slope}
            onChange={(e) => setSlope(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Slope: {slope}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Y-Intercept</label>
          <input
            type="range"
            min="0"
            max="20"
            value={intercept}
            onChange={(e) => setIntercept(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Y-Intercept: {intercept}</span>
        </div>
      </div>
      <motion.div
        variants={fadeInVariants}
      >
        <Line data={chartData} options={options} />
      </motion.div>
      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        Equation: P = {slope}Q + {intercept}
      </p>
    </motion.div>
  )
}

export default InteractiveGraph
