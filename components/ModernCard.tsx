"use client"

import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ModernCardProps {
  children: React.ReactNode
  className?: string
  title?: string
  description?: string
}

export function ModernCard({ children, className = "", title, description }: ModernCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative ${className}`}
    >
      <Card 
        className="relative dark:bg-gradient-to-br dark:from-gray-900/90 dark:to-gray-800/90 bg-white/90 backdrop-blur-xl border dark:border-gray-700/50 border-gray-200/50 dark:hover:border-blue-500/50 hover:border-blue-400/50 transition-all duration-300 overflow-hidden group h-full shadow-lg dark:hover:shadow-blue-500/20 hover:shadow-blue-400/20"
        style={{
          transform: "translateZ(20px)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Gradient overlay on hover - softer colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Animated border glow */}
        <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-lg opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-500" />

        <div className="relative z-10 h-full">
          {title && (
            <CardHeader>
              <CardTitle className="dark:text-white text-gray-900">{title}</CardTitle>
              {description && (
                <p className="dark:text-gray-400 text-gray-600 text-sm mt-2">{description}</p>
              )}
            </CardHeader>
          )}
          <CardContent className="dark:text-gray-300 text-gray-700">{children}</CardContent>
        </div>

        {/* Subtle spotlight effect */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(400px circle at ${(x.get() + 0.5) * 100}% ${(y.get() + 0.5) * 100}%, rgba(139, 92, 246, 0.3), transparent 50%)`,
            }}
            animate={{
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </Card>
    </motion.div>
  )
}
