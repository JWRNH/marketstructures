'use client'

import React, { useState, useEffect } from 'react'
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

const MarketEquilibriumSimulator: React.FC = () => {
  const [demandIntercept, setDemandIntercept] = useState(100)
  const [demandSlope, setDemandSlope] = useState(-2)
  const [supplyIntercept, setSupplyIntercept] = useState(20)
  const [supplySlope, setSupplySlope] = useState(2)
  const [equilibriumPrice, setEquilibriumPrice] = useState(0)
  const [equilibriumQuantity, setEquilibriumQuantity] = useState(0)

  useEffect(() => {
    const newEquilibriumQuantity = (demandIntercept - supplyIntercept) / (supplySlope - demandSlope)
    const newEquilibriumPrice = demandIntercept + demandSlope * newEquilibriumQuantity
    setEquilibriumQuantity(Math.round(newEquilibriumQuantity * 100) / 100)
    setEquilibriumPrice(Math.round(newEquilibriumPrice * 100) / 100)
  }, [demandIntercept, demandSlope, supplyIntercept, supplySlope])

  const generateData = () => {
    const data = []
    for (let x = 0; x <= 50; x++) {
      const demandY = Math.max(0, demandIntercept + demandSlope * x)
      const supplyY = Math.max(0, supplyIntercept + supplySlope * x)
      data.push({ x, demandY, supplyY })
    }
    return data
  }

  const chartData = {
    labels: generateData().map(point => point.x.toString()),
    datasets: [
      {
        label: 'Demand',
        data: generateData().map(point => point.demandY),
        borderColor: 'rgb(255, 99, 132)',
        tension: 0.1
      },
      {
        label: 'Supply',
        data: generateData().map(point => point.supplyY),
        borderColor: 'rgb(54, 162, 235)',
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
        text: 'Market Equilibrium',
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
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Market Equilibrium Simulator</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Demand Intercept</label>
          <input
            type="range"
            min="50"
            max="150"
            value={demandIntercept}
            onChange={(e) => setDemandIntercept(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: {demandIntercept}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Demand Slope</label>
          <input
            type="range"
            min="-5"
            max="-0.5"
            step="0.1"
            value={demandSlope}
            onChange={(e) => setDemandSlope(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: {demandSlope}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Supply Intercept</label>
          <input
            type="range"
            min="0"
            max="50"
            value={supplyIntercept}
            onChange={(e) => setSupplyIntercept(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: {supplyIntercept}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Supply Slope</label>
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.1"
            value={supplySlope}
            onChange={(e) => setSupplySlope(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">Value: {supplySlope}</span>
        </div>
      </div>
      <div className="mb-4">
        <Line data={chartData} options={options} />
      </div>
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Equilibrium Price: ${equilibriumPrice}
        </p>
        <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Equilibrium Quantity: {equilibriumQuantity}
        </p>
      </div>
    </motion.div>
  )
}

export default MarketEquilibriumSimulator
