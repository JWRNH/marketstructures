'use client'

import { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface LightbulbButtonProps {
  summary: string
}

export default function LightbulbButton({ summary }: LightbulbButtonProps) {
  const [isTooltipVisible, setTooltipVisible] = useState(false)

  return (
    <div className="relative inline-block">
      <motion.button
        onClick={() => setTooltipVisible(!isTooltipVisible)}
        className="p-2 rounded-full transition-colors duration-300 hover:bg-yellow-100 dark:hover:bg-yellow-900 
          focus:outline-none focus:ring-2 focus:ring-yellow-400"
        whileHover={{ 
          scale: 1.1,
          filter: "brightness(1.2)",
          transition: { duration: 0.2 }
        }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: isTooltipVisible 
            ? "0 0 15px rgba(250, 204, 21, 0.5)" 
            : "0 0 0 rgba(250, 204, 21, 0)"
        }}
        aria-label="Show diagram explanation"
      >
        <Lightbulb className="w-5 h-5 text-yellow-500" />
      </motion.button>
      <AnimatePresence>
        {isTooltipVisible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute z-50 w-64 p-4 mt-2 text-sm text-gray-900 bg-white rounded-xl shadow-lg 
              dark:bg-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700
              transform origin-top"
          >
            {summary}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
