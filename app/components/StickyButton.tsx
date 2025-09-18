'use client'

import { useState } from 'react'
import { Book } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

export default function StickyButton() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className="fixed bottom-4 right-4 z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href="/summary">
        <motion.div
          className="flex items-center bg-indigo-600 text-white rounded-full shadow-lg overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            backgroundColor: isHovered ? '#4F46E5' : '#4338CA',
          }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="p-3"
            animate={{
              rotate: isHovered ? 360 : 0,
            }}
            transition={{ duration: 0.5 }}
          >
            <Book className="w-6 h-6" />
          </motion.div>
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="pr-4 whitespace-nowrap"
              >
                View Summary
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </Link>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-full right-0 mb-2 p-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm rounded-lg shadow-lg max-w-xs"
          >
            Click to view a summary of all market structures!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
