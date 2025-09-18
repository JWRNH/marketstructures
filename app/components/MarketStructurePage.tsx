'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useAnimation, motion } from 'framer-motion'
import { useMediaQuery } from 'react-responsive'
import LightbulbButton from './LightbulbButton'
import FullscreenDiagram from './FullscreenDiagram'

interface ContentSection {
  title: string
  items: string[]
}

interface DiagramData {
  src: string
  alt: string
  title: string
  description: string
  summary: string
}

interface MarketStructurePageProps {
  title: string
  definition: string
  content: ContentSection[]
  diagrams: {
    [key: string]: DiagramData
  }
}

const ContentBox = ({ title, items, sectionIndex }: ContentSection & { sectionIndex: number }) => {
  const controls = useAnimation()

  useEffect(() => {
    controls.start({ opacity: 1, y: 0 })
  }, [controls])

  return (
    <motion.div 
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 transition-all duration-300 ease-in-out hover:shadow-lg w-full max-w-[1400px] mx-auto mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
      transition={{ delay: sectionIndex * 0.1 }}
    >
      <h2 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-gray-100">{title}</h2>
      
      <ul className="list-disc pl-6 space-y-4 text-lg text-gray-700 dark:text-gray-300">
        {items.map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="leading-relaxed"
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}


const DiagramSection = ({ diagrams }: { diagrams: { [key: string]: DiagramData } }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      {Object.entries(diagrams).map(([key, diagram]) => (
        <motion.div 
          key={key}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 transition-all duration-300 ease-in-out hover:shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">{diagram.title}</h3>
          <div className="relative w-full aspect-[16/9] mb-6 rounded-xl overflow-hidden">
            <Image
              src={diagram.src}
              alt={diagram.alt}
              layout="fill"
              objectFit="contain"
            />
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300">{diagram.description}</p>
        </motion.div>
      ))}
    </div>
  )
}


export default function MarketStructurePage({ title, definition, content, diagrams }: MarketStructurePageProps) {
  const marketStructures = [
    { name: "Monopoly", href: "/monopoly" },
    { name: "Perfect Competition", href: "/perfect-competition" },
    { name: "Oligopoly", href: "/oligopoly" },
    { name: "Monopolistic Competition", href: "/monopolistic-competition" },
    { name: "Contestable Markets", href: "/contestable-markets" }
  ]

  const isDesktop = useMediaQuery({ query: '(min-width: 1024px)' })
  const controls = useAnimation()

  useEffect(() => {
    controls.start({ opacity: 1, y: 0 })
  }, [controls])

  // Convert diagrams object to array for the comparison component
  const diagramsArray = Object.entries(diagrams).map(([key, value]) => ({
    ...value,
    title: key.charAt(0).toUpperCase() + key.slice(1).replace('-', ' ')
  }))

  return (
    <div className="min-h-screen pt-16 pb-12 flex flex-col items-center bg-gray-50 dark:bg-gray-900">
      <main className="flex-grow w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-extrabold text-gray-900 dark:text-gray-100 sm:text-6xl md:text-7xl">
              {title}
            </h1>
          </motion.div>
          
          <motion.div
            className="mb-12 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out w-full max-w-[1400px] mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Definition</h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">{definition}</p>
          </motion.div>

          <div className="space-y-12 max-w-[1400px] mx-auto">
            {content.map((section, index) => (
              <ContentBox 
                key={index} 
                {...section} 
                sectionIndex={index} 
              />
            ))}
          </div>

          <DiagramSection diagrams={diagrams} />
          
        </div>
      </main>
      <footer className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <nav className="flex flex-wrap justify-center space-x-4">
          {marketStructures.map((structure) => (
            <motion.div
              key={structure.href}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={structure.href}
                className={`text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 
                  transition-colors duration-200 ${structure.name === title ? 'font-bold' : ''}`}
              >
                {structure.name}
              </Link>
            </motion.div>
          ))}
        </nav>
      </footer>
    </div>
  )
}
