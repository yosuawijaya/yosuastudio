'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
}

const Card = ({ 
  children, 
  className = '', 
  hover = true, 
  glass = true 
}: CardProps) => {
  const baseClasses = 'rounded-2xl transition-all duration-300'
  const glassClasses = glass ? 'glass' : ''
  const hoverClasses = hover ? 'card-hover' : ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default Card




