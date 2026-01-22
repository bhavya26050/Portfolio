"use client"

import { useEffect, useState } from "react"
import { useInView } from "react-intersection-observer"
import { motion, useSpring, useTransform } from "framer-motion"

interface AnimatedCounterProps {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}

export function AnimatedCounter({ 
  value, 
  duration = 2, 
  suffix = "", 
  prefix = "",
  className = ""
}: AnimatedCounterProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hasAnimated, setHasAnimated] = useState(false)
  const motionValue = useSpring(0, { duration: duration * 1000, bounce: 0 })
  const rounded = useTransform(motionValue, (latest) => Math.round(latest))
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (inView && !hasAnimated) {
      motionValue.set(value)
      setHasAnimated(true)
    }
  }, [inView, value, motionValue, hasAnimated])

  useEffect(() => {
    return rounded.on("change", (latest) => setDisplayValue(latest))
  }, [rounded])

  return (
    <span ref={ref} className={`tabular-nums font-bold ${className}`}>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  )
}
