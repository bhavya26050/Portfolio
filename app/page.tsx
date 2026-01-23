"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue, useVelocity, useAnimationFrame } from "framer-motion"
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  ArrowRight,
  ChevronDown,
  Loader2,
  Code2,
  Rocket,
  Users,
  Star,
  Award,
  Briefcase,
  GraduationCap,
  Target,
  Zap,
  Trophy,
  Brain,
  Sparkles,
  Terminal,
  Cpu,
  Database,
  Globe,
  Layers,
  Box,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from "next/link"
import { trackResumeDownload } from "./actions/resume"
import CodingStats from "@/components/CodingStats"
import Navigation from "@/components/Navigation"
import { Hero3D } from "@/components/Hero3D"
import { ModernCard } from "@/components/ModernCard"
import { MagneticButton } from "@/components/MagneticButton"
import { AnimatedCounter } from "@/components/AnimatedCounter"
import { BentoGrid, BentoCard } from "@/components/BentoGrid"

// Smooth spring configurations
const smoothSpring = { type: "spring" as const, stiffness: 80, damping: 20, mass: 1 }
const ultraSmoothSpring = { type: "spring" as const, stiffness: 50, damping: 25, mass: 1.5 }

// ENHANCED Interactive Background with VIBRANT colors and DRAMATIC lighting
function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20, mass: 0.5 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 30, damping: 20, mass: 0.5 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [mouseX, mouseY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasSize()

    let animationFrameId: number
    let time = 0

    const drawGrid = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Enhanced animated grid with VIBRANT glow
      const gridSize = 60
      time += 0.002

      // VIBRANT grid with multiple color layers
      ctx.strokeStyle = "rgba(6, 182, 212, 0.15)" // Cyan glow
      ctx.lineWidth = 1.5
      ctx.shadowBlur = 15
      ctx.shadowColor = "rgba(6, 182, 212, 0.5)"

      // Vertical lines with smooth wave
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        for (let y = 0; y < canvas.height; y += 3) {
          const wave = Math.sin(time + x * 0.003 + y * 0.003) * 8
          if (y === 0) {
            ctx.moveTo(x + wave, y)
          } else {
            ctx.lineTo(x + wave, y)
          }
        }
        ctx.stroke()
      }

      // Horizontal lines with smooth wave
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        for (let x = 0; x < canvas.width; x += 3) {
          const wave = Math.sin(time + x * 0.003 + y * 0.003) * 8
          if (x === 0) {
            ctx.moveTo(x, y + wave)
          } else {
            ctx.lineTo(x, y + wave)
          }
        }
        ctx.stroke()
      }

      // Add PURPLE accent grid
      ctx.strokeStyle = "rgba(139, 92, 246, 0.1)"
      ctx.shadowColor = "rgba(139, 92, 246, 0.4)"
      ctx.shadowBlur = 20

      // Diagonal lines for extra depth
      for (let i = 0; i < canvas.width + canvas.height; i += gridSize * 2) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(0, i)
        ctx.stroke()
      }

      animationFrameId = requestAnimationFrame(drawGrid)
    }

    drawGrid()

    const handleResize = () => {
      setCanvasSize()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ENHANCED gradient orbs with DRAMATIC lighting */}
      <motion.div
        className="absolute w-[1200px] h-[1200px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.6) 0%, rgba(59, 130, 246, 0.35) 30%, rgba(6, 182, 212, 0.15) 60%, transparent 80%)",
          filter: "blur(100px)",
          left: "-20%",
          top: "-20%",
        }}
        animate={{
          x: [0, 150, 0],
          y: [0, 200, 0],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[1100px] h-[1100px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.55) 0%, rgba(147, 51, 234, 0.3) 30%, rgba(219, 39, 119, 0.15) 60%, transparent 80%)",
          filter: "blur(100px)",
          right: "-15%",
          top: "10%",
        }}
        animate={{
          x: [0, -200, 0],
          y: [0, 150, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[1300px] h-[1300px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.5) 0%, rgba(219, 39, 119, 0.25) 30%, rgba(244, 114, 182, 0.12) 60%, transparent 80%)",
          filter: "blur(110px)",
          left: "20%",
          bottom: "-30%",
        }}
        animate={{
          x: [0, -180, 0],
          y: [0, -150, 0],
          scale: [1, 1.35, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[1000px] h-[1000px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(34, 211, 238, 0.45) 0%, rgba(6, 182, 212, 0.25) 30%, rgba(20, 184, 166, 0.12) 60%, transparent 80%)",
          filter: "blur(90px)",
          right: "15%",
          bottom: "5%",
        }}
        animate={{
          x: [0, 120, 0],
          y: [0, -120, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Additional ACCENT orbs for depth */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, rgba(59, 130, 246, 0.2) 40%, transparent 70%)",
          filter: "blur(80px)",
          left: "40%",
          top: "30%",
        }}
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* VIBRANT mouse-following gradient */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(167, 139, 250, 0.45) 0%, rgba(139, 92, 246, 0.25) 30%, rgba(168, 85, 247, 0.12) 60%, transparent 80%)",
          filter: "blur(70px)",
          x: smoothMouseX,
          y: smoothMouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Enhanced animated grid canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-60"
      />

      {/* VIBRANT dot pattern with glow */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(6, 182, 212, 1) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          filter: "drop-shadow(0 0 3px rgba(6, 182, 212, 0.5))",
        }}
      />

      {/* DRAMATIC gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/10 via-purple-950/10 to-pink-950/10" />

      {/* Enhanced noise texture */}
      <div 
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}

// Wrap utility for parallax effect
function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

// Ultra-smooth Parallax Text Component
function ParallaxText({ children, baseVelocity = 100 }: { children: string; baseVelocity?: number }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 60,
    stiffness: 300,
    mass: 0.5
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  })

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`)

  const directionFactor = useRef<number>(1)
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000)

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get()

    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap">
      <motion.div className="flex whitespace-nowrap flex-nowrap gap-8" style={{ x }}>
        <span className="block text-7xl font-black uppercase tracking-wider opacity-10 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">{children} </span>
        <span className="block text-7xl font-black uppercase tracking-wider opacity-10 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">{children} </span>
        <span className="block text-7xl font-black uppercase tracking-wider opacity-10 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">{children} </span>
        <span className="block text-7xl font-black uppercase tracking-wider opacity-10 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">{children} </span>
      </motion.div>
    </div>
  )
}

// Ultra-smooth Floating Icons
function FloatingIcon({ icon: Icon, delay = 0, position }: { icon: any; delay?: number; position: { top?: string; left?: string; right?: string; bottom?: string } }) {
  return (
    <motion.div
      className="absolute"
      style={position}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0.12, 0.28, 0.12],
        scale: [1, 1.12, 1],
        y: [0, -20, 0],
        rotate: [0, 180, 360],
      }}
      transition={{ 
        duration: 12,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <Icon className="w-16 h-16 text-purple-400/20 drop-shadow-[0_0_12px_rgba(168,85,247,0.25)]" />
    </motion.div>
  )
}

// Ultra-smooth 3D Rotating Card
function RotatingTechCard({ icon: Icon, name, delay }: { icon: any; name: string; delay: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, rotateY: -90, z: -100 }}
      animate={isInView ? { opacity: 1, rotateY: 0, z: 0 } : {}}
      transition={{ 
        delay, 
        duration: 0.8, 
        type: "spring", 
        stiffness: 80, 
        damping: 18 
      }}
      whileHover={{ 
        rotateY: 10,
        z: 50,
        scale: 1.06,
        transition: { 
          duration: 0.5, 
          type: "spring", 
          stiffness: 200, 
          damping: 15 
        }
      }}
      style={{ transformStyle: "preserve-3d" }}
      className="relative group cursor-pointer"
    >
      <div className="p-6 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-700/50 hover:border-purple-500/60 transition-all duration-500 shadow-xl">
        <motion.div
          whileHover={{ rotate: 360, scale: 1.15 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="mb-4 flex justify-center"
        >
          <Icon className="w-12 h-12 text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.4)]" />
        </motion.div>
        <p className="text-sm font-bold text-gray-200 text-center">{name}</p>
        
        {/* Smooth glow effect */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 -z-10"
        />
      </div>
    </motion.div>
  )
}

// Space-themed Floating Tech Sphere
function FloatingTechSphere({ 
  icon: Icon, 
  name, 
  delay, 
  index,
  total,
  onHover,
  hoveredIndex 
}: { 
  icon: any; 
  name: string; 
  delay: number;
  index: number;
  total: number;
  onHover: (index: number | null) => void;
  hoveredIndex: number | null;
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isHovered, setIsHovered] = useState(false)
  
  // Orbital motion parameters
  const baseAngle = (index / total) * Math.PI * 2
  const orbitRadius = 40 + (index % 3) * 15 // Varied orbit sizes

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0, z: -200 }}
      animate={isInView ? { 
        opacity: 1, 
        scale: 1,
        z: 0,
      } : {}}
      transition={{ 
        delay, 
        duration: 1.2, 
        type: "spring", 
        stiffness: 100, 
        damping: 20 
      }}
      onHoverStart={() => {
        setIsHovered(true)
        onHover(index)
      }}
      onHoverEnd={() => {
        setIsHovered(false)
        onHover(null)
      }}
      className="relative"
    >
      {/* Orbiting particles around the sphere */}
      <motion.div
        className="absolute inset-0"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20 + index * 2,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...Array(5)].map((_, i) => {
          const particleAngle = (i / 5) * Math.PI * 2
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-cyan-400"
              style={{
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) rotate(${particleAngle}rad) translateX(${orbitRadius}px)`,
                boxShadow: "0 0 10px rgba(6, 182, 212, 0.8)",
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            />
          )
        })}
      </motion.div>

      {/* Main sphere container with glassmorphism */}
      <motion.div
        className="relative w-32 h-32 mx-auto cursor-pointer"
        style={{ 
          transformStyle: "preserve-3d",
          perspective: "1000px"
        }}
        animate={{
          y: isHovered ? [0, -10, 0] : [0, -5, 0],
          rotateY: isHovered ? 360 : 0,
        }}
        transition={{
          y: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotateY: {
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }
        }}
        whileHover={{
          scale: 1.2,
          z: 100,
        }}
      >
        {/* Glow effect behind sphere */}
        <motion.div
          className="absolute inset-0 rounded-full blur-2xl"
          style={{
            background: `radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, rgba(139, 92, 246, 0.3) 50%, transparent 70%)`,
          }}
          animate={{
            scale: isHovered ? [1, 1.3, 1] : [1, 1.1, 1],
            opacity: isHovered ? [0.6, 1, 0.6] : [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />

        {/* Glass sphere */}
        <motion.div
          className="relative w-full h-full rounded-full overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(6, 182, 212, 0.3)",
            boxShadow: isHovered 
              ? "0 0 60px rgba(6, 182, 212, 0.6), inset 0 0 30px rgba(139, 92, 246, 0.3)"
              : "0 0 30px rgba(6, 182, 212, 0.3), inset 0 0 20px rgba(139, 92, 246, 0.2)",
          }}
        >
          {/* Rotating gradient inside sphere */}
          <motion.div
            className="absolute inset-0"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              background: "conic-gradient(from 0deg, transparent 0%, rgba(6, 182, 212, 0.3) 50%, transparent 100%)",
            }}
          />

          {/* Icon in center */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              rotateY: isHovered ? [0, 360] : 0,
            }}
            transition={{
              duration: 1,
            }}
          >
            <Icon 
              className="w-12 h-12 text-cyan-300 relative z-10" 
              style={{
                filter: "drop-shadow(0 0 15px rgba(6, 182, 212, 0.8))",
              }}
            />
          </motion.div>

          {/* Shine effect */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)",
                "radial-gradient(circle at 70% 70%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)",
                "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)",
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Grid overlay */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: "10px 10px",
            }}
          />
        </motion.div>

        {/* Particle trail effect */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-cyan-400"
                style={{
                  left: "50%",
                  top: "50%",
                }}
                animate={{
                  x: [0, Math.cos(i * 30 * Math.PI / 180) * 80],
                  y: [0, Math.sin(i * 30 * Math.PI / 180) * 80],
                  scale: [1, 0],
                  opacity: [1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeOut",
                }}
              />
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Tech name label */}
      <motion.div
        className="mt-6 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 10 }}
        transition={{ delay: delay + 0.3 }}
      >
        <motion.p 
          className="text-sm font-bold text-cyan-300 tracking-wider relative"
          animate={isHovered ? {
            scale: 1.1,
            textShadow: [
              "0 0 10px rgba(6, 182, 212, 0.8)",
              "0 0 20px rgba(139, 92, 246, 0.8)",
              "0 0 10px rgba(6, 182, 212, 0.8)",
            ],
          } : {}}
        >
          {name}
          {/* Underline effect */}
          <motion.span
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ transformOrigin: "left" }}
          />
        </motion.p>
      </motion.div>

      {/* Connection indicator */}
      {hoveredIndex !== null && hoveredIndex !== index && Math.abs(hoveredIndex - index) <= 2 && (
        <motion.div
          className="absolute top-1/2 left-1/2 w-1 h-1 rounded-full bg-purple-400"
          initial={{ scale: 0 }}
          animate={{ 
            scale: [1, 2, 1],
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          style={{
            boxShadow: "0 0 20px rgba(139, 92, 246, 0.8)",
          }}
        />
      )}
    </motion.div>
  )
}

// Enhanced Connection Lines with particle effects
function SpaceConnectionLines({ 
  techStack, 
  hoveredIndex 
}: { 
  techStack: any[];
  hoveredIndex: number | null;
}) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    >
      <defs>
        <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(6, 182, 212, 0.8)">
            <animate attributeName="stop-color" 
              values="rgba(6, 182, 212, 0.8); rgba(139, 92, 246, 0.8); rgba(6, 182, 212, 0.8)" 
              dur="3s" 
              repeatCount="indefinite" 
            />
          </stop>
          <stop offset="50%" stopColor="rgba(139, 92, 246, 0.8)">
            <animate attributeName="stop-color" 
              values="rgba(139, 92, 246, 0.8); rgba(236, 72, 153, 0.8); rgba(139, 92, 246, 0.8)" 
              dur="3s" 
              repeatCount="indefinite" 
            />
          </stop>
          <stop offset="100%" stopColor="rgba(236, 72, 153, 0.8)">
            <animate attributeName="stop-color" 
              values="rgba(236, 72, 153, 0.8); rgba(6, 182, 212, 0.8); rgba(236, 72, 153, 0.8)" 
              dur="3s" 
              repeatCount="indefinite" 
            />
          </stop>
        </linearGradient>
        
        <filter id="connectionGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {hoveredIndex !== null && techStack.map((_, idx) => {
        if (Math.abs(idx - hoveredIndex) > 2 || idx === hoveredIndex) return null
        
        // Calculate positions based on grid layout
        const cols = 3
        const rows = Math.ceil(techStack.length / cols)
        
        const hovCol = hoveredIndex % cols
        const hovRow = Math.floor(hoveredIndex / cols)
        const idxCol = idx % cols
        const idxRow = Math.floor(idx / cols)
        
        const x1 = (hovCol + 0.5) / cols * 100
        const y1 = (hovRow + 0.5) / rows * 100
        const x2 = (idxCol + 0.5) / cols * 100
        const y2 = (idxRow + 0.5) / rows * 100

        return (
          <g key={`connection-${hoveredIndex}-${idx}`}>
            <motion.line
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke="url(#connectionGradient)"
              strokeWidth="2"
              filter="url(#connectionGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              exit={{ pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            {/* Animated particles along the line */}
            {[...Array(3)].map((_, i) => (
              <motion.circle
                key={`particle-${i}`}
                r="2"
                fill="rgba(6, 182, 212, 0.9)"
                filter="url(#connectionGlow)"
                initial={{ 
                  cx: `${x1}%`, 
                  cy: `${y1}%`,
                }}
                animate={{
                  cx: [`${x1}%`, `${x2}%`],
                  cy: [`${y1}%`, `${y2}%`],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "linear",
                }}
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)
  const [hoveredTechIndex, setHoveredTechIndex] = useState<number | null>(null) // ADD THIS LINE
  
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Create motion values for cursor at the top level
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const smoothCursorX = useSpring(cursorX, { stiffness: 300, damping: 25 })
  const smoothCursorY = useSpring(cursorY, { stiffness: 300, damping: 25 })

  // Ultra-smooth parallax values
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        setMousePosition({
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        })
        // Update cursor motion values
        cursorX.set(e.clientX - 12)
        cursorY.set(e.clientY - 12)
      })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [cursorX, cursorY])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleDownloadResume = async () => {
    setIsDownloading(true)
    setDownloadProgress(0)
    
    try {
      const result = await trackResumeDownload()

      if (result.success) {
        setDownloadProgress(30)

        if (result.isStatic) {
          const link = document.createElement("a")
          link.href = result.url
          link.download = "Bhavya_Verma_Resume.pdf"
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          
          setDownloadProgress(100)
          
          setTimeout(() => {
            toast({
              title: "✅ Resume Downloaded",
              description: "Your resume has been downloaded successfully.",
            })
          }, 500)
        } else {
          setDownloadProgress(50)
          
          const response = await fetch(result.url)
          if (!response.ok) throw new Error("Download failed")
          
          setDownloadProgress(75)
          
          const blob = await response.blob()
          const url = window.URL.createObjectURL(blob)
          const link = document.createElement("a")
          link.href = url
          link.download = "Bhavya_Verma_Resume.pdf"
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          window.URL.revokeObjectURL(url)
          
          setDownloadProgress(100)
          
          toast({
            title: "✅ Resume Downloaded",
            description: "Your resume has been downloaded successfully.",
          })
        }
      } else {
        toast({
          title: "❌ Download Failed",
          description: result.error || "Failed to download resume. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error downloading resume:", error)
      toast({
        title: "❌ Download Failed",
        description: "An error occurred while downloading the resume. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
      setDownloadProgress(0)
    }
  }

  const workExperience = [
    {
      company: "Growth Say, Delhi",
      role: "Associate Software Intern",
      period: "May 2024 - Jun 2024",
      achievements: [
        "Led front-end development in HTML, CSS & Angular, increasing user engagement by 40%",
        "Debugged and optimized TypeScript codebase, reducing downtime by 50%",
        "Integrated Node.js & MySQL back-end to streamline data flow and improve server performance"
      ],
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-blue-500 to-purple-500"
    },
    {
      company: "ProFreelancer",
      role: "Freelance Full-Stack Developer",
      period: "Dec 2024 - Apr 2025",
      achievements: [
        "Developed e-commerce platform using HTML, CSS, Tailwind CSS & Node.js, handling 1,500+ monthly visitors with average page-load time under 1.8 s",
        "Integrated Stripe API and secured transactions with SSL, achieving a 99.7% transaction success rate and 25%+ online orders",
        "Designed intuitive UI/UX flows that boosted average session duration by 25% and increased online sales revenue by 40% year-over-year"
      ],
      icon: <Rocket className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500"
    }
  ]

  const projects = [
    {
      id: 1,
      title: "AI-Powered Resume Suite",
      subtitle: "Apr 2025 - Apr 2025",
      description: "Engineered an AI Resume Builder leveraging FastAPI & Next.js, enabling unique users to create polished resumes in under 90 seconds.",
      achievements: [
        "Implemented ATS Checker leveraging Scikit-learn and custom parsing logic, boosting candidate pass-rate by 20% across 35 target companies",
        "Created a Skill Analyzer that processed LinkedIn profile data to suggest relevant certification courses for skill improvement"
      ],
      tech: ["FastAPI", "Next.js", "Scikit-learn", "Node.js"],
      metrics: { users: "500+", improvement: "20%", prize: "₹1,10,000" },
      github: "https://github.com/bhavya26050/Techify.git",
      award: "2nd Place in Hackathon - ₹1,10,000 prize",
      category: "AI/ML",
      gradient: "from-blue-500 via-purple-500 to-pink-500"
    },
    {
      id: 2,
      title: "NutriChef Smart Food & Diet Recipe Chatbot",
      subtitle: "May 2025 - Jun 2025",
      description: "Integrated Google Gemini API for natural language understanding to process 20+ dietary and health/goal intents.",
      achievements: [
        "Developed a hybrid recommendation system combining a 15,000+ row CSV dataset with external APIs and personalized suggestions",
        "Designed responsive front-end interface using Tailwind CSS, ensuring smooth performance across desktop and mobile"
      ],
      tech: ["Gemini API", "Next.js", "Tailwind CSS", "Node.js"],
      metrics: { accuracy: "92%", users: "2,000+", rating: "4.8/5" },
      github: "https://github.com/bhavya26050/Recipe_Giver.git",
      category: "AI/Health",
      gradient: "from-green-500 via-teal-500 to-cyan-500"
    },
    {
      id: 3,
      title: "ML-Based Customer Churn Prediction & Chatbot",
      subtitle: "Oct 2024 - Nov 2024",
      description: "Developed an ensemble model (Random Forest, XGBoost, Logistic Regression) with AUC 0.89 and 87% test-set accuracy on a 10k-row banking dataset.",
      achievements: [
        "Optimized inference latency by 20%, enabling faster real-time predictions",
        "Deployed a Flask-based chatbot connected to the ML model for automated churn risk responses"
      ],
      tech: ["Random Forest", "XGBoost", "Flask", "MongoDB"],
      metrics: { accuracy: "87%", latency: "20%", auc: "0.89" },
      github: "https://github.com/bhavya26050/Churn_Modelling.git",
      category: "ML/Analytics",
      gradient: "from-orange-500 via-red-500 to-pink-500"
    },
    {
      id: 4,
      title: "KickVerse Sneaker Studio",
      subtitle: "Full-Stack E-commerce Platform",
      description: "Built an interactive e-commerce platform displaying 200+ premium sneaker models using React, Node.js, and Tailwind CSS.",
      achievements: [
        "Optimized frontend performance and API calls to achieve an average page-load time under 2 seconds",
        "Integrated Stripe API for secure online payments with SSL encryption"
      ],
      tech: ["React", "Node.js", "Tailwind CSS", "Stripe API"],
      metrics: { products: "200+", loadTime: "<2s", uptime: "99.9%" },
      github: "https://github.com/bhavya26050/kickverse-sneaker-studio.git",
      category: "Full-Stack",
      gradient: "from-indigo-500 via-purple-500 to-blue-500"
    }
  ]

  const achievements = [
    {
      title: "Hackathon Winner",
      description: "Secured 2nd position among 99 teams, winning prizes worth ₹1,10,000",
      icon: <Trophy className="w-8 h-8" />,
      color: "from-yellow-400 to-orange-500",
      stat: "₹1,10,000"
    },
    {
      title: "Research Publication",
      description: "Paper accepted at 4th International Conference on Next Generation Technologies (ICNGT-2025)",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "from-blue-400 to-cyan-500",
      stat: "ICNGT 2025"
    },
    {
      title: "Coding Excellence",
      description: "Solved over 400+ coding problems across platforms",
      icon: <Code2 className="w-8 h-8" />,
      color: "from-green-400 to-emerald-500",
      stat: "400+"
    },
    {
      title: "AI Certification",
      description: "Certification in Artificial Intelligence A-Z 2024",
      icon: <Brain className="w-8 h-8" />,
      color: "from-purple-400 to-pink-500",
      stat: "AI Expert"
    }
  ]

  const techStack = [
    { icon: Code2, name: "Next.js" },
    { icon: Brain, name: "AI/ML" },
    { icon: Database, name: "MongoDB" },
    { icon: Layers, name: "React" },
    { icon: Terminal, name: "Node.js" },
    { icon: Globe, name: "TypeScript" },
  ]

  if (!mounted) return null

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-gray-900'} relative transition-colors duration-700`}>
      <Toaster />
      
      {/* Interactive Animated Background */}
      <InteractiveBackground />
      
      {/* Ultra-smooth Custom Cursor - FIXED */}
      {mounted && (
        <motion.div
          className="hidden lg:block fixed w-6 h-6 rounded-full border-2 border-purple-400 pointer-events-none z-[200] mix-blend-difference"
          style={{
            x: smoothCursorX,
            y: smoothCursorY,
          }}
        />
      )}
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Hero3D />
        
        {/* Floating Background Icons */}
        <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
          <FloatingIcon icon={Terminal} delay={0} position={{ top: "10%", left: "8%" }} />
          <FloatingIcon icon={Cpu} delay={2} position={{ top: "20%", right: "12%" }} />
          <FloatingIcon icon={Database} delay={4} position={{ bottom: "25%", left: "10%" }} />
          <FloatingIcon icon={Globe} delay={6} position={{ bottom: "18%", right: "8%" }} />
          <FloatingIcon icon={Layers} delay={1.5} position={{ top: "50%", left: "5%" }} />
          <FloatingIcon icon={Box} delay={3.5} position={{ top: "60%", right: "7%" }} />
        </div>
        
        {/* Ultra-smooth gradient spotlight */}
        <motion.div 
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background: `radial-gradient(900px circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(139, 92, 246, 0.12), transparent 60%)`,
          }}
          transition={{ type: "spring", stiffness: 40, damping: 30, mass: 0.8 }}
        />
        
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-b from-black/25 via-black/40 to-black' : 'bg-gradient-to-b from-white/25 via-white/40 to-white'} z-10`} />

        <motion.div 
          className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{ opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            {/* Animated Badge */}
            <motion.div
              className="mb-8 inline-block"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ ...smoothSpring, delay: 0.3 }}
            >
              <motion.div 
                className="relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500/12 via-purple-500/12 to-pink-500/12 backdrop-blur-2xl border border-purple-400/25 shadow-2xl"
                whileHover={{ 
                  scale: 1.04, 
                  boxShadow: "0 0 50px rgba(168, 85, 247, 0.5)",
                  borderColor: "rgba(168, 85, 247, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  boxShadow: [
                    "0 0 25px rgba(99, 102, 241, 0.25)",
                    "0 0 45px rgba(168, 85, 247, 0.4)",
                    "0 0 25px rgba(99, 102, 241, 0.25)",
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                </motion.div>
                <span className="text-sm md:text-base font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </motion.div>
            </motion.div>

            {/* Ultra-smooth Name Typography */}
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-none"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.span 
                className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent relative"
                style={{
                  filter: "drop-shadow(0 0 30px rgba(168, 85, 247, 0.3))",
                }}
              >
                {["BHAVYA", " ", "VERMA"].map((word, wordIdx) => (
                  <span key={wordIdx} className="inline-block">
                    {word.split("").map((char, charIdx) => (
                      <motion.span
                        key={charIdx}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          delay: 0.5 + (wordIdx * 6 + charIdx) * 0.05,
                          ...smoothSpring
                        }}
                        className="inline-block"
                        whileHover={{ 
                          y: -15, 
                          scale: 1.12,
                          textShadow: "0 0 20px rgba(168, 85, 247, 0.8)",
                          transition: { ...smoothSpring }
                        }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    ))}
                    {word === " " && <span>&nbsp;</span>}
                  </span>
                ))}
              </motion.span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              className={`text-lg md:text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-4xl mx-auto mb-12 leading-relaxed`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
            >
              <motion.span 
                className="font-semibold text-blue-400 inline-block"
                whileHover={{ 
                  scale: 1.04, 
                  y: -2,
                  textShadow: "0 0 15px rgba(59, 130, 246, 0.7)",
                  transition: { ...smoothSpring }
                }}
              >
                BTech CS @ NMIMS
              </motion.span>
              <span> • </span>
              <motion.span 
                className="font-semibold text-purple-400 inline-block"
                whileHover={{ 
                  scale: 1.04, 
                  y: -2,
                  textShadow: "0 0 15px rgba(168, 85, 247, 0.7)",
                  transition: { ...smoothSpring }
                }}
              >
                Hackathon Winner (₹1,10,000)
              </motion.span>
              <span> • </span>
              <motion.span 
                className="font-semibold text-pink-400 inline-block"
                whileHover={{ 
                  scale: 1.04, 
                  y: -2,
                  textShadow: "0 0 15px rgba(236, 72, 153, 0.7)",
                  transition: { ...smoothSpring }
                }}
              >
                Published Researcher
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                Building intelligent systems that drive real-world impact
              </motion.span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, ...smoothSpring }}
            >
              <MagneticButton>
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  transition={ultraSmoothSpring}
                >
                  <Button
                    size="lg"
                    onClick={handleDownloadResume}
                    disabled={isDownloading}
                    className="px-10 py-7 text-lg font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 rounded-2xl shadow-2xl shadow-purple-500/40 transform transition-all duration-500 relative overflow-hidden group"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"
                      initial={{ x: "100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                    <span className="relative z-10 flex items-center">
                      {isDownloading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          {downloadProgress}%
                        </>
                      ) : (
                        <>
                          <Download className="w-5 h-5 mr-2" />
                          Download Resume
                        </>
                      )}
                    </span>
                  </Button>
                </motion.div>
              </MagneticButton>

              <MagneticButton>
                <Link href="/projects">
                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    transition={ultraSmoothSpring}
                  >
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="px-10 py-7 text-lg font-bold text-white border-2 border-purple-500/60 hover:border-purple-400 hover:bg-purple-500/15 rounded-2xl transform transition-all duration-500 relative overflow-hidden group shadow-lg shadow-purple-500/15"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15"
                        initial={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <span className="relative z-10 flex items-center">
                        View My Work
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </span>
                    </Button>
                  </motion.div>
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="flex justify-center gap-6 mt-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7 }}
            >
              {[
                { icon: Github, href: "https://github.com/bhavya26050", label: "GitHub", gradient: "from-blue-400 to-cyan-400" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/bhavya-verma-3545762b1/", label: "LinkedIn", gradient: "from-purple-400 to-pink-400" },
                { icon: Mail, href: "mailto:bhavyaverma.dev@gmail.com", label: "Email", gradient: "from-pink-400 to-red-400" },
              ].map((social, idx) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 1.8 + idx * 0.1,
                    ...smoothSpring
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    y: -10, 
                    boxShadow: "0 15px 40px rgba(168, 85, 247, 0.35)",
                    transition: ultraSmoothSpring
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-5 ${darkMode ? 'bg-white/5' : 'bg-black/5'} backdrop-blur-2xl rounded-2xl border ${darkMode ? 'border-gray-700/40' : 'border-gray-300/40'} transition-all duration-500 relative group overflow-hidden`}
                >
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${social.gradient} opacity-0 group-hover:opacity-30 blur-lg`}
                    transition={{ duration: 0.5 }}
                  />
                  <social.icon className="w-6 h-6 relative z-10" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div 
              className="flex flex-col items-center gap-2 cursor-pointer group"
              whileHover={{ scale: 1.12, transition: smoothSpring }}
            >
              <span className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} group-hover:text-purple-400 transition-colors duration-500`}>SCROLL</span>
              <motion.div
                animate={{ 
                  y: [0, 5, 0],
                  opacity: [0.3, 1, 0.3]
                }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]"
              >
                <ChevronDown className="w-6 h-6 text-purple-400" />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

           {/* Parallax Section Divider */}
      <div className="relative h-32 overflow-hidden">
        <ParallaxText baseVelocity={-5}>INNOVATION • CREATIVITY • EXCELLENCE</ParallaxText>
      </div>

      {/* ENHANCED Stats Grid with MUCH LIGHTER hover backgrounds */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-6 relative inline-block"
              whileHover={{ scale: 1.03, transition: smoothSpring }}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                Impact & Results
              </span>
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-2xl -z-10"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.h2>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}>
              Measurable achievements across AI/ML and full-stack development
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                number: 1500, 
                suffix: "+", 
                label: "MONTHLY VISITORS", 
                icon: Users, 
                gradient: "from-cyan-500 via-blue-500 to-indigo-600",
                shadow: "shadow-cyan-500/50",
                glow: "rgba(6, 182, 212, 0.6)"
              },
              { 
                number: 87, 
                suffix: "%", 
                label: "ML ACCURACY", 
                icon: Target, 
                gradient: "from-purple-500 via-pink-500 to-rose-600",
                shadow: "shadow-purple-500/50",
                glow: "rgba(168, 85, 247, 0.6)"
              },
              { 
                number: 400, 
                suffix: "+", 
                label: "PROBLEMS SOLVED", 
                icon: Code2, 
                gradient: "from-emerald-500 via-green-500 to-teal-600",
                shadow: "shadow-emerald-500/50",
                glow: "rgba(16, 185, 129, 0.6)"
              },
              { 
                number: 110000, 
                prefix: "₹", 
                label: "PRIZE WON", 
                icon: Award, 
                gradient: "from-orange-500 via-amber-500 to-yellow-600",
                shadow: "shadow-orange-500/50",
                glow: "rgba(249, 115, 22, 0.6)"
              },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ 
                  scale: 1.08, 
                  y: -15,
                  transition: { ...smoothSpring }
                }}
              >
                <div className={`relative p-8 rounded-3xl bg-gradient-to-br ${stat.gradient} overflow-hidden group shadow-2xl ${stat.shadow} hover:shadow-3xl transition-all duration-500`}>
                  {/* MUCH LIGHTER hover overlay - changed from black/70 to black/40 on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/60 backdrop-blur-sm group-hover:from-black/30 group-hover:via-black/20 group-hover:to-black/30 transition-all duration-500" />
                  
                  {/* VIBRANT animated border */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background: `linear-gradient(145deg, ${stat.glow}, transparent)`,
                      opacity: 0,
                    }}
                    whileHover={{
                      opacity: 0.5,
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  <div className="relative z-10">
                    {/* Glowing icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.8 }}
                    >
                      <stat.icon 
                        className="w-14 h-14 mb-6 opacity-90 drop-shadow-[0_0_15px_currentColor]" 
                        style={{ filter: `drop-shadow(0 0 20px ${stat.glow})` }}
                      />
                    </motion.div>
                    
                    <div className="flex items-baseline gap-1 mb-3">
                      {stat.prefix && (
                        <span className="text-3xl font-bold drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                          {stat.prefix}
                        </span>
                      )}
                      <AnimatedCounter 
                        value={stat.number} 
                        className="text-6xl font-black drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                      />
                      {stat.suffix && (
                        <span className="text-3xl font-bold drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                          {stat.suffix}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm font-bold tracking-wider opacity-90">{stat.label}</p>
                  </div>
                  
                  {/* DRAMATIC shine animation */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0"
                    animate={{
                      x: ['-200%', '200%'],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                      repeatDelay: 2,
                    }}
                  />

                  {/* Glowing particles */}
                  <motion.div
                    className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: idx * 0.2,
                    }}
                    style={{ boxShadow: `0 0 20px ${stat.glow}` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ENHANCED Tech Stack with MUCH LIGHTER hover backgrounds */}
      <section className="py-40 relative overflow-hidden">
        {/* ENHANCED 3D Gradient Background with DRAMATIC lighting */}
        <div className="absolute inset-0 -z-10">
          {/* Base gradient layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/40 via-purple-950/40 to-pink-950/40" />
          
          {/* VIBRANT animated 3D orbs */}
          {[
            { color: 'cyan', x: '15%', y: '15%', delay: 0, size: 500 },
            { color: 'purple', x: '75%', y: '50%', delay: 2, size: 600 },
            { color: 'pink', x: '45%', y: '75%', delay: 4, size: 550 },
            { color: 'blue', x: '85%', y: '20%', delay: 1, size: 450 },
            { color: 'indigo', x: '10%', y: '70%', delay: 3, size: 500 },
          ].map((orb, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-3xl"
              style={{
                width: orb.size,
                height: orb.size,
                left: orb.x,
                top: orb.y,
                background: orb.color === 'cyan' 
                  ? 'radial-gradient(circle, rgba(6, 182, 212, 0.6) 0%, rgba(20, 184, 166, 0.3) 50%, transparent 80%)'
                  : orb.color === 'purple'
                  ? 'radial-gradient(circle, rgba(139, 92, 246, 0.6) 0%, rgba(124, 58, 237, 0.3) 50%, transparent 80%)'
                  : orb.color === 'pink'
                  ? 'radial-gradient(circle, rgba(236, 72, 153, 0.6) 0%, rgba(219, 39, 119, 0.3) 50%, transparent 80%)'
                  : orb.color === 'blue'
                  ? 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, rgba(37, 99, 235, 0.25) 50%, transparent 80%)'
                  : 'radial-gradient(circle, rgba(99, 102, 241, 0.5) 0%, rgba(79, 70, 229, 0.25) 50%, transparent 80%)',
                opacity: 0.7,
              }}
              animate={{
                scale: [1, 1.3, 1],
                x: [0, orb.color === 'cyan' || orb.color === 'pink' ? 80 : -80, 0],
                y: [0, orb.color === 'purple' || orb.color === 'blue' ? -60 : 60, 0],
                rotate: [0, 360, 0],
              }}
              transition={{
                duration: 15 + i * 3,
                delay: orb.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Additional light rays */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-purple-500/5 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.h2 
              className="text-6xl md:text-8xl font-black mb-6 relative inline-block"
              whileHover={{ scale: 1.03 }}
            >
              <span className="bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(6,182,212,0.6)]">
                Tech Stack
              </span>
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-pink-500/30 blur-2xl -z-10"
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                  scale: [0.9, 1.1, 0.9],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              Cutting-edge technologies powering innovative solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { 
                name: "Next.js", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", 
                gradient: "from-slate-700 via-gray-800 to-black",
                glow: "rgba(255, 255, 255, 0.6)"
              },
              { 
                name: "React", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", 
                gradient: "from-cyan-600 via-blue-500 to-sky-600",
                glow: "rgba(6, 182, 212, 0.8)"
              },
              { 
                name: "TypeScript", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", 
                gradient: "from-blue-700 via-blue-500 to-blue-600",
                glow: "rgba(59, 130, 246, 0.8)"
              },
              { 
                name: "Node.js", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", 
                gradient: "from-green-700 via-emerald-600 to-green-600",
                glow: "rgba(16, 185, 129, 0.8)"
              },
              { 
                name: "Python", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", 
                gradient: "from-blue-600 via-blue-500 to-yellow-500",
                glow: "rgba(59, 130, 246, 0.8)"
              },
              { 
                name: "MongoDB", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", 
                gradient: "from-green-600 via-green-500 to-emerald-600",
                glow: "rgba(16, 185, 129, 0.8)"
              },
              { 
                name: "TensorFlow", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg", 
                gradient: "from-orange-600 via-orange-500 to-amber-600",
                glow: "rgba(249, 115, 22, 0.8)"
              },
              { 
                name: "PostgreSQL", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", 
                gradient: "from-blue-700 via-blue-600 to-indigo-700",
                glow: "rgba(59, 130, 246, 0.8)"
              },
              { 
                name: "Docker", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", 
                gradient: "from-blue-600 via-sky-500 to-cyan-600",
                glow: "rgba(14, 165, 233, 0.8)"
              },
              { 
                name: "Git", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", 
                gradient: "from-orange-700 via-red-600 to-red-700",
                glow: "rgba(239, 68, 68, 0.8)"
              },
              { 
                name: "FastAPI", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", 
                gradient: "from-teal-600 via-emerald-500 to-green-600",
                glow: "rgba(20, 184, 166, 0.8)"
              },
              { 
                name: "Tailwind", 
                logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg", 
                gradient: "from-cyan-500 via-sky-500 to-blue-600",
                glow: "rgba(6, 182, 212, 0.8)"
              },
            ].map((tech, idx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0, rotateY: -180 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.6, type: "spring", stiffness: 100 }}
                whileHover={{ 
                  scale: 1.15, 
                  rotateY: 15,
                  z: 60,
                  transition: { duration: 0.3 }
                }}
                className="group"
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              >
                <div className={`relative p-8 rounded-3xl bg-gradient-to-br ${tech.gradient} overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500`}>
                  {/* MUCH LIGHTER hover overlay - changed from black/80 to black/40 on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 backdrop-blur-sm group-hover:from-black/35 group-hover:via-black/25 group-hover:to-black/35 transition-all duration-500" />
                  
                  {/* BRIGHTER glow border on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      boxShadow: `0 0 50px ${tech.glow}, inset 0 0 50px ${tech.glow}`,
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    {/* ENHANCED logo with rotation and glow */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.8 }}
                      className="mb-6"
                    >
                      <motion.img 
                        src={tech.logo} 
                        alt={tech.name}
                        className="w-20 h-20"
                        style={{ 
                          filter: 'brightness(0) invert(1)',
                          dropShadow: `0 0 25px ${tech.glow}`
                        }}
                      />
                    </motion.div>
                    <p className="text-sm font-bold text-white tracking-wide drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                      {tech.name}
                    </p>
                  </div>
                  
                  {/* BRIGHTER shine animation */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0"
                    animate={{
                      x: ['-200%', '200%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                      repeatDelay: 3,
                    }}
                  />

                  {/* BRIGHTER corner accent lights */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/30 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-white/30 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Glowing particle */}
                  <motion.div
                    className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white opacity-0 group-hover:opacity-100"
                    animate={{
                      scale: [0.8, 1.5, 0.8],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    style={{ boxShadow: `0 0 20px ${tech.glow}` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coding Stats */}
      <CodingStats />

      {/* ENHANCED Parallax Divider */}
      <div className="relative h-32 overflow-hidden">
        <ParallaxText baseVelocity={5}>LET'S BUILD SOMETHING AMAZING</ParallaxText>
      </div>

      {/* ENHANCED Contact CTA with VIBRANT styling */}
      <section className="py-32 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-6 relative inline-block"
              whileHover={{ scale: 1.03 }}
            >
              <span className="bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(6,182,212,0.6)]">
                Let's Work Together
              </span>
              <motion.div
                className="absolute -inset-3 bg-gradient-to-r from-cyan-500/25 via-purple-500/25 to-pink-500/25 blur-2xl -z-10"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
              Have a project in mind? Let's discuss how we can bring your vision to life with cutting-edge technology.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <MagneticButton>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 rounded-full text-white font-bold text-lg shadow-2xl hover:shadow-purple-500/60 transition-all duration-500 relative overflow-hidden group"
                  style={{
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.5), 0 10px 40px rgba(6, 182, 212, 0.3)'
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600"
                    initial={{ x: "100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                  <span className="relative z-10 flex items-center drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                    <Mail className="w-6 h-6 mr-2" />
                    Get In Touch
                  </span>
                </a>
              </MagneticButton>
            </motion.div>

            <div className="flex justify-center gap-6 mt-12">
              {[
                { icon: Github, href: "https://github.com/bhavya26050", label: "GitHub", gradient: "from-gray-700 to-gray-900", glow: "rgba(107, 114, 128, 0.6)" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/bhavya-verma-3545762b1/", label: "LinkedIn", gradient: "from-blue-600 to-blue-800", glow: "rgba(59, 130, 246, 0.8)" },
                { icon: Mail, href: "mailto:bhavyaverma.dev@gmail.com", label: "Email", gradient: "from-purple-600 to-pink-600", glow: "rgba(168, 85, 247, 0.8)" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-5 rounded-2xl bg-gradient-to-br ${social.gradient} backdrop-blur-xl border-2 border-white/10 transition-all duration-500 relative group overflow-hidden shadow-xl hover:shadow-2xl`}
                  whileHover={{ 
                    scale: 1.15, 
                    y: -8,
                    borderColor: 'rgba(255, 255, 255, 0.3)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    boxShadow: `0 0 20px ${social.glow}`
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/80 group-hover:from-black/40 group-hover:to-black/60 transition-all duration-500" />
                  
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      boxShadow: `inset 0 0 30px ${social.glow}`,
                    }}
                  />
                  
                  <social.icon 
                    className="w-7 h-7 relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
                  />
                  
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0"
                    animate={{
                      x: ['-200%', '200%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}