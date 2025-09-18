'use client'

import { useState } from 'react'
import Link from 'next/link'
import TypingAnimation from './components/TypingAnimation'
import { motion } from 'framer-motion'

export default function Home() {
  const [isExpanded, setIsExpanded] = useState(false)

  const marketStructures = [
    { name: "Monopoly", href: "/monopoly" },
    { name: "Perfect Competition", href: "/perfect-competition" },
    { name: "Oligopoly", href: "/oligopoly" },
    { name: "Monopolistic Competition", href: "/monopolistic-competition" },
    { name: "Contestable Markets", href: "/contestable-markets" }
  ]

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 bg-[rgb(var(--background))]">
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-content mb-8">
        Market Structures
      </h1>
      
      {/* Red section - Presentation text */}
      <div className="mb-6">
        <TypingAnimation />
      </div>

      {/* Green section - Expandable content */}
      <div className="max-w-3xl w-full">
        <button
          className={`w-full text-left bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 transition-all duration-300 ease-in-out 
            ${isExpanded ? 'shadow-xl transform hover:scale-[1.02]' : 'hover:shadow-lg hover:scale-[1.01]'}`}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          aria-controls="expanded-content"
        >
          <div className="text-content sm:text-lg">
            Market structures describe the competitive environment within which firms operate. 
            These structures influence how prices are set, the efficiency of resource allocation, 
            and the behavior of firms within the market.
          </div>

          <div
            id="expanded-content"
            className={`overflow-hidden transition-all duration-300 ease-in-out mt-4
              ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
          >
            <p className="text-content mb-4">
              Market structures determine pricing strategies, efficiency, and resource allocation. Key examples include:
            </p>
            <ul className="space-y-2">
              {marketStructures.map((structure) => (
                <li key={structure.href} className="text-content">
                  <Link 
                    href={structure.href}
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors duration-200"
                  >
                    {structure.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex justify-center">
            <svg
              className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </button>
      </div>
    </div>
  )
}
