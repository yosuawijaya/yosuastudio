'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  color?: string
  className?: string
  animated?: boolean
}

const ProgressBar = ({ 
  value, 
  max = 100, 
  label, 
  color = 'from-neon-blue to-neon-purple',
  className = '',
  animated = true
}: ProgressBarProps) => {
  const [progress, setProgress] = useState(0)
  const percentage = Math.min((value / max) * 100, 100)

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => setProgress(percentage), 100)
      return () => clearTimeout(timer)
    } else {
      setProgress(percentage)
    }
  }, [percentage, animated])

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <div className="flex justify-between items-center">
          <span className="text-white font-medium">{label}</span>
          <span className="text-neon-blue font-bold">{value}%</span>
        </div>
      )}
      <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${color} rounded-full`}
        />
      </div>
    </div>
  )
}

export default ProgressBar




