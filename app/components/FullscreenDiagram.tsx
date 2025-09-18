'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Maximize2, Minimize2, X } from 'lucide-react'

interface FullscreenDiagramProps {
  src: string
  alt: string
  title: string
  description: string
}

export default function FullscreenDiagram({ src, alt, title, description }: FullscreenDiagramProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toggleFullscreen = () => setIsFullscreen(!isFullscreen)

  return (
    <>
      <button
          onClick={toggleFullscreen}
          className="absolute bottom-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
          aria-label="View fullscreen"
        >
          <Maximize2 className="w-6 h-6 text-gray-800 dark:text-gray-200" />
        </button>
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
          >
            <div className="relative w-full h-full max-w-7xl max-h-screen p-4">
              <Image
                src={src}
                alt={alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
              <button
                onClick={toggleFullscreen}
                className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
                aria-label="Close fullscreen"
              >
                <X className="w-6 h-6 text-gray-800 dark:text-gray-200" />
              </button>
              <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">{title}</h3>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                  {description}
                  This diagram provides valuable insights into the market structure being discussed. It visually represents key economic concepts and relationships, helping to illustrate the unique characteristics and dynamics of this particular market form. By studying this diagram, one can gain a deeper understanding of how various factors interact and influence market outcomes in this context.
                </p>
                <button
                  onClick={toggleFullscreen}
                  className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-300"
                >
                  View Fullscreen
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
