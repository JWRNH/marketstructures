'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface DiagramData {
  src: string
  alt: string
  title: string
  description: string
}

interface DiagramComparisonProps {
  diagrams: DiagramData[]
}

export default function DiagramComparison({ diagrams }: DiagramComparisonProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isComparing, setIsComparing] = useState(false)
  const [compareIndex, setCompareIndex] = useState(1)

  const nextDiagram = () => {
    setCurrentIndex((prev) => (prev + 1) % diagrams.length)
    setCompareIndex((prev) => (prev + 1) % diagrams.length)
  }

  const previousDiagram = () => {
    setCurrentIndex((prev) => (prev - 1 + diagrams.length) % diagrams.length)
    setCompareIndex((prev) => (prev - 1 + diagrams.length) % diagrams.length)
  }

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">
          Diagram Comparison
        </h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsComparing(!isComparing)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 
              transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            {isComparing ? 'Single View' : 'Compare View'}
          </button>
          <div className="flex gap-2">
            <button
              onClick={previousDiagram}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextDiagram}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className={`grid ${isComparing ? 'grid-cols-2' : 'grid-cols-1'} gap-8`}>
        <motion.div
          key={`diagram-${currentIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <Image
              src={diagrams[currentIndex].src}
              alt={diagrams[currentIndex].alt}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
            />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {diagrams[currentIndex].title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {diagrams[currentIndex].description}
          </p>
        </motion.div>

        {isComparing && (
          <motion.div
            key={`diagram-${compareIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src={diagrams[compareIndex].src}
                alt={diagrams[compareIndex].alt}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
              {diagrams[compareIndex].title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {diagrams[compareIndex].description}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
