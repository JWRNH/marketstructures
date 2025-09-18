'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface Firm {
  name: string
  price: number
  quantity: number
  revenue: number
  cost: number
  profit: number
}

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}

const EconomicSimulator: React.FC = () => {
  const [firms, setFirms] = useState<Firm[]>([
    { name: 'Firm A', price: 100, quantity: 1000, revenue: 100000, cost: 80000, profit: 20000 },
    { name: 'Firm B', price: 95, quantity: 1100, revenue: 104500, cost: 85000, profit: 19500 },
    { name: 'Firm C', price: 105, quantity: 900, revenue: 94500, cost: 75000, profit: 19500 },
  ])

  const [marketDemand, setMarketDemand] = useState(3000)

  const updateFirm = (index: number, field: keyof Firm, value: number) => {
    const newFirms = [...firms]
    newFirms[index] = { ...newFirms[index], [field]: value }

    // Recalculate firm's financials
    newFirms[index].revenue = newFirms[index].price * newFirms[index].quantity
    newFirms[index].profit = newFirms[index].revenue - newFirms[index].cost

    // Adjust market share based on price
    const totalPriceInverse = newFirms.reduce((sum, firm) => sum + (1 / firm.price), 0)
    newFirms.forEach(firm => {
      firm.quantity = Math.round((1 / firm.price / totalPriceInverse) * marketDemand)
      firm.revenue = firm.price * firm.quantity
      firm.profit = firm.revenue - firm.cost
    })

    setFirms(newFirms)
  }

  return (
    <motion.div
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Economic Simulator</h2>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Market Demand</label>
        <input
          type="range"
          min="1000"
          max="5000"
          value={marketDemand}
          onChange={(e) => setMarketDemand(Number(e.target.value))}
          className="w-full"
        />
        <span className="text-sm text-gray-500 dark:text-gray-400">Total Demand: {marketDemand}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {firms.map((firm, index) => (
          <motion.div
            key={firm.name}
            variants={fadeInVariants}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow"
          >
            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">{firm.name}</h3>
            <div className="space-y-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
                <input
                  type="number"
                  value={firm.price}
                  onChange={(e) => updateFirm(index, 'price', Number(e.target.value))}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Quantity</label>
                <span>{firm.quantity}</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Revenue</label>
                <span>${firm.revenue.toLocaleString()}</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Cost</label>
                <input
                  type="number"
                  value={firm.cost}
                  onChange={(e) => updateFirm(index, 'cost', Number(e.target.value))}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Profit</label>
                <span className={firm.profit >= 0 ? 'text-green-600' : 'text-red-600'}>
                  ${firm.profit.toLocaleString()}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default EconomicSimulator
