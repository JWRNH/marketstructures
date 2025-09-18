import Image from 'next/image'
import { motion } from 'framer-motion'

interface DiagramCardProps {
  title: string
  description: string
  imageSrc: string
  altText: string
}

export default function DiagramCard({ title, description, imageSrc, altText }: DiagramCardProps) {
  return (
    <motion.div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 transition-all duration-300 ease-in-out"
      whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <h3 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-gray-100">{title}</h3>
      <div className="relative w-full h-[500px] mb-6">
        <Image
          src={imageSrc}
          alt={altText}
          fill
          className="object-contain"
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={100}
        />
      </div>
      <p className="text-lg text-gray-600 dark:text-gray-400">{description}</p>
    </motion.div>
  )
}
