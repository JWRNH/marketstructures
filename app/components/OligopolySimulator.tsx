'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'

interface Firm {
  name: string
  price: number
  marketShare: number
  profit: number
}

const calculateMarketShares = (firms: Firm[], totalDemand: number): Firm[] => {
  const totalPriceInverse = firms.reduce((sum, firm) => sum + (1 / firm.price), 0)
  return firms.map(firm => {
    const marketShare = ((1 / firm.price) / totalPriceInverse) * 100
    const sales = (marketShare / 100) * totalDemand
    const profit = sales * (firm.price - 50) // Assuming cost is 50
    return { ...firm, marketShare, profit }
  })
}

const OligopolySimulator: React.FC = () => {
  const [firms, setFirms] = useState<Firm[]>([
    { name: 'Firm A', price: 100, marketShare: 33.33, profit: 0 },
    { name: 'Firm B', price: 100, marketShare: 33.33, profit: 0 },
    { name: 'Firm C', price: 100, marketShare: 33.33, profit: 0 },
  ])

  const [totalDemand, setTotalDemand] = useState(1000)

  const updateMarketShares = useCallback(() => {
    setFirms(prevFirms => calculateMarketShares(prevFirms, totalDemand))
  }, [totalDemand])

  useEffect(() => {
    updateMarketShares()
  }, [updateMarketShares])

  const handlePriceChange = (index: number, newPrice: number) => {
    setFirms(prevFirms => {
      const newFirms = prevFirms.map((firm, i) => 
        i === index ? { ...firm, price: newPrice } : firm
      )
      return calculateMarketShares(newFirms, totalDemand)
    })
  }

  const handleDemandChange = (newDemand: number) => {
    setTotalDemand(newDemand)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {firms.map((firm, index) => (
          <motion.div
            key={firm.name}
            className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-2">{firm.name}</h3>
            <div className="space-y-2">
              <div>
                <label className="block text-sm font-medium">Price:</label>
                <input
                  type="number"
                  value={firm.price}
                  onChange={(e) => handlePriceChange(index, Number(e.target.value))}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Market Share:</label>
                <p>{firm.marketShare.toFixed(2)}%</p>
              </div>
              <div>
                <label className="block text-sm font-medium">Profit:</label>
                <p>${firm.profit.toFixed(2)}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold mb-2">Total Market Demand</h3>
        <input
          type="range"
          min="500"
          max="2000"
          value={totalDemand}
          onChange={(e) => handleDemandChange(Number(e.target.value))}
          className="w-full"
        />
        <p>Current Demand: {totalDemand} units</p>
      </div>
    </div>
  )
}

export default OligopolySimulator
