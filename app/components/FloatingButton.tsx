'use client'

import { Book } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function FloatingButton() {
  return (
    <motion.div
      className="fixed bottom-4 right-4 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Link href="/summary">
        <motion.button
          className="bg-indigo-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: ['0px 0px 0px rgba(0,0,0,0.2)', '0px 0px 15px rgba(79,70,229,0.5)', '0px 0px 0px rgba(0,0,0,0.2)'],
          }}
          transition={{
            boxShadow: {
              duration: 1,
              repeat: Infinity,
              repeatType: 'reverse',
            },
          }}
        >
          <Book className="w-6 h-6" />
          <span className="ml-2 hidden group-hover:inline">Summary</span>
          <span className="sr-only">View Market Structures Summary</span>
        </motion.button>
      </Link>
      <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        View Market Structures Summary
      </div>
    </motion.div>
  )
}
