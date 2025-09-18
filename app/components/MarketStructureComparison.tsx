'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const marketStructures = [
  {
    name: "Perfect Competition",
    characteristics: [
      "Many buyers and sellers",
      "Homogeneous products",
      "Perfect information available to all market participants",
      "No barriers to entry or exit",
      "Firms are price takers"
    ]
  },
  {
    name: "Monopoly",
    characteristics: [
      "Single seller dominates the market",
      "High barriers to entry prevent competition",
      "No close substitutes for the product",
      "Price maker with significant market power",
      "Inefficient allocation of resources"
    ]
  },
  {
    name: "Monopolistic Competition",
    characteristics: [
      "Many sellers and buyers",
      "Differentiated products through branding or quality",
      "Low barriers to entry and exit",
      "Firms engage in non-price competition (e.g., advertising)",
      "Independent pricing strategies"
    ]
  },
  {
    name: "Oligopoly",
    characteristics: [
      "Few large firms dominate the market",
      "High barriers to entry",
      "Products can be homogeneous or differentiated",
      "Interdependent decision-making among firms",
      "Price stickiness due to fear of price wars"
    ]
  },
  {
    name: "Contestable Markets",
    characteristics: [
      "Low barriers to entry and exit",
      "Potential competition influences pricing and efficiency",
      "Threat of entry prevents supernormal profits",
      "Efficient allocation of resources",
      "No significant sunk costs"
    ]
  }
]

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}

const MarketStructureComparison: React.FC = () => {
  const [selectedStructure, setSelectedStructure] = useState(marketStructures[0].name)

  return (
    <motion.div
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Market Structure Comparison</h2>
      <div className="mb-4 flex flex-wrap gap-2">
        {marketStructures.map(structure => (
          <motion.button
            key={structure.name}
            onClick={() => setSelectedStructure(structure.name)}
            className={`px-4 py-2 rounded-full text-sm md:text-base ${
              selectedStructure === structure.name
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {structure.name}
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedStructure}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4"
        >
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">{selectedStructure}</h3>
          <ul className="list-disc list-inside space-y-2">
            {marketStructures.find(s => s.name === selectedStructure)?.characteristics.map((char, index) => (
              <li key={index} className="text-gray-700 dark:text-gray-300 text-sm md:text-base">{char}</li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

export default MarketStructureComparison
