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
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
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

// Learning Progress Graph Component
function LearningProgressGraph() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)

  // Tech stack with learning progression data (2020-2025)
  const techLearning = [
    {
      name: "Next.js",
      color: "#000000",
      gradient: "from-gray-800 to-gray-600",
      glowColor: "rgba(0, 0, 0, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 0 },
        { year: 2022, level: 25 },
        { year: 2023, level: 60 },
        { year: 2024, level: 85 },
        { year: 2025, level: 95 }
      ]
    },
    {
      name: "React",
      color: "#61DAFB",
      gradient: "from-cyan-400 to-blue-500",
      glowColor: "rgba(97, 218, 251, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 20 },
        { year: 2022, level: 50 },
        { year: 2023, level: 75 },
        { year: 2024, level: 90 },
        { year: 2025, level: 98 }
      ]
    },
    {
      name: "TypeScript",
      color: "#3178C6",
      gradient: "from-blue-500 to-blue-700",
      glowColor: "rgba(49, 120, 198, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 15 },
        { year: 2022, level: 45 },
        { year: 2023, level: 70 },
        { year: 2024, level: 88 },
        { year: 2025, level: 96 }
      ]
    },
    {
      name: "Node.js",
      color: "#339933",
      gradient: "from-green-500 to-green-700",
      glowColor: "rgba(51, 153, 51, 0.5)",
      points: [
        { year: 2020, level: 10 },
        { year: 2021, level: 35 },
        { year: 2022, level: 60 },
        { year: 2023, level: 80 },
        { year: 2024, level: 92 },
        { year: 2025, level: 97 }
      ]
    },
    {
      name: "Python",
      color: "#3776AB",
      gradient: "from-blue-400 to-yellow-500",
      glowColor: "rgba(55, 118, 171, 0.5)",
      points: [
        { year: 2020, level: 20 },
        { year: 2021, level: 45 },
        { year: 2022, level: 70 },
        { year: 2023, level: 85 },
        { year: 2024, level: 93 },
        { year: 2025, level: 98 }
      ]
    },
    {
      name: "MongoDB",
      color: "#47A248",
      gradient: "from-green-400 to-green-600",
      glowColor: "rgba(71, 162, 72, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 25 },
        { year: 2022, level: 55 },
        { year: 2023, level: 75 },
        { year: 2024, level: 88 },
        { year: 2025, level: 94 }
      ]
    },
    {
      name: "TensorFlow",
      color: "#FF6F00",
      gradient: "from-orange-500 to-red-500",
      glowColor: "rgba(255, 111, 0, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 10 },
        { year: 2022, level: 35 },
        { year: 2023, level: 65 },
        { year: 2024, level: 82 },
        { year: 2025, level: 90 }
      ]
    },
    {
      name: "PostgreSQL",
      color: "#336791",
      gradient: "from-blue-600 to-indigo-700",
      glowColor: "rgba(51, 103, 145, 0.5)",
      points: [
        { year: 2020, level: 5 },
        { year: 2021, level: 30 },
        { year: 2022, level: 58 },
        { year: 2023, level: 78 },
        { year: 2024, level: 89 },
        { year: 2025, level: 95 }
      ]
    },
    {
      name: "Docker",
      color: "#2496ED",
      gradient: "from-blue-400 to-cyan-600",
      glowColor: "rgba(36, 150, 237, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 15 },
        { year: 2022, level: 40 },
        { year: 2023, level: 68 },
        { year: 2024, level: 85 },
        { year: 2025, level: 92 }
      ]
    },
    {
      name: "Git",
      color: "#F05032",
      gradient: "from-orange-500 to-red-600",
      glowColor: "rgba(240, 80, 50, 0.5)",
      points: [
        { year: 2020, level: 30 },
        { year: 2021, level: 55 },
        { year: 2022, level: 75 },
        { year: 2023, level: 88 },
        { year: 2024, level: 95 },
        { year: 2025, level: 99 }
      ]
    },
    {
      name: "FastAPI",
      color: "#009688",
      gradient: "from-teal-500 to-cyan-600",
      glowColor: "rgba(0, 150, 136, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 0 },
        { year: 2022, level: 20 },
        { year: 2023, level: 55 },
        { year: 2024, level: 80 },
        { year: 2025, level: 91 }
      ]
    },
    {
      name: "Tailwind",
      color: "#06B6D4",
      gradient: "from-cyan-400 to-teal-500",
      glowColor: "rgba(6, 182, 212, 0.5)",
      points: [
        { year: 2020, level: 0 },
        { year: 2021, level: 10 },
        { year: 2022, level: 45 },
        { year: 2023, level: 75 },
        { year: 2024, level: 92 },
        { year: 2025, level: 98 }
      ]
    }
  ]

  const years = [2020, 2021, 2022, 2023, 2024, 2025]
  const skillLevels = ["Beginner", "Intermediate", "Advanced", "Expert"]

  // Calculate SVG viewBox dimensions
  const width = 1000
  const height = 600
  const padding = { top: 60, right: 150, bottom: 80, left: 100 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  // Scale functions
  const xScale = (year: number) => {
    const index = years.indexOf(year)
    return padding.left + (index / (years.length - 1)) * chartWidth
  }

  const yScale = (level: number) => {
    return padding.top + chartHeight - (level / 100) * chartHeight
  }

  // Generate path for each tech
  const generatePath = (points: { year: number; level: number }[]) => {
    const pathCommands = points.map((point, index) => {
      const x = xScale(point.year)
      const y = yScale(point.level)
      return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`
    })
    return pathCommands.join(" ")
  }

  return (
    <section ref={ref} className="py-40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Learning Journey
          </motion.h2>
          <motion.p
            className="text-xl text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            My skill progression across different technologies over the years
          </motion.p>
        </motion.div>

        {/* Graph Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          {/* Glassmorphism Card */}
          <div className="relative p-8 bg-gradient-to-br from-gray-900/60 to-gray-800/40 backdrop-blur-xl rounded-3xl border border-gray-700/50 shadow-2xl overflow-hidden">
            {/* Animated background glow */}
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)",
                  "radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            {/* SVG Graph */}
            <div className="relative w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-auto"
                style={{ minHeight: "500px" }}
              >
                <defs>
                  {/* Gradients for each tech */}
                  {techLearning.map((tech, index) => (
                    <linearGradient
                      key={`gradient-${index}`}
                      id={`line-gradient-${index}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor={tech.color} stopOpacity="0.6" />
                      <stop offset="50%" stopColor={tech.color} stopOpacity="1" />
                      <stop offset="100%" stopColor={tech.color} stopOpacity="0.6" />
                    </linearGradient>
                  ))}

                  {/* Glow filter */}
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Grid pattern */}
                  <pattern
                    id="grid"
                    width="50"
                    height="50"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 50 0 L 0 0 0 50"
                      fill="none"
                      stroke="rgba(100, 100, 100, 0.1)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Grid background */}
                <rect
                  x={padding.left}
                  y={padding.top}
                  width={chartWidth}
                  height={chartHeight}
                  fill="url(#grid)"
                />

                {/* Y-axis grid lines and labels */}
                {[0, 33, 66, 100].map((level, index) => {
                  const y = yScale(level)
                  return (
                    <g key={`y-grid-${level}`}>
                      <line
                        x1={padding.left}
                        y1={y}
                        x2={padding.left + chartWidth}
                        y2={y}
                        stroke="rgba(100, 100, 100, 0.2)"
                        strokeWidth="1"
                        strokeDasharray="5,5"
                      />
                      <text
                        x={padding.left - 15}
                        y={y + 5}
                        textAnchor="end"
                        fill="rgba(156, 163, 175, 0.8)"
                        fontSize="14"
                        fontWeight="600"
                      >
                        {skillLevels[index]}
                      </text>
                    </g>
                  )
                })}

                {/* X-axis grid lines and labels */}
                {years.map((year) => {
                  const x = xScale(year)
                  return (
                    <g key={`x-grid-${year}`}>
                      <line
                        x1={x}
                        y1={padding.top}
                        x2={x}
                        y2={padding.top + chartHeight}
                        stroke="rgba(100, 100, 100, 0.2)"
                        strokeWidth="1"
                        strokeDasharray="5,5"
                      />
                      <text
                        x={x}
                        y={padding.top + chartHeight + 30}
                        textAnchor="middle"
                        fill="rgba(156, 163, 175, 0.8)"
                        fontSize="16"
                        fontWeight="700"
                      >
                        {year}
                      </text>
                    </g>
                  )
                })}

                {/* Animated lines for each technology */}
                {techLearning.map((tech, techIndex) => {
                  const path = generatePath(tech.points)
                  const isHovered = hoveredTech === tech.name

                  return (
                    <g key={`tech-${techIndex}`}>
                      {/* Line path */}
                      <motion.path
                        d={path}
                        fill="none"
                        stroke={`url(#line-gradient-${techIndex})`}
                        strokeWidth={isHovered ? 5 : 3}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        filter={isHovered ? "url(#glow)" : "none"}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={isInView ? {
                          pathLength: 1,
                          opacity: hoveredTech === null || isHovered ? 1 : 0.3
                        } : {}}
                        transition={{
                          pathLength: { duration: 2, delay: techIndex * 0.1 },
                          opacity: { duration: 0.3 }
                        }}
                        style={{ cursor: "pointer" }}
                        onMouseEnter={() => setHoveredTech(tech.name)}
                        onMouseLeave={() => setHoveredTech(null)}
                      />

                      {/* Data points */}
                      {tech.points.map((point, pointIndex) => {
                        const cx = xScale(point.year)
                        const cy = yScale(point.level)

                        return (
                          <motion.g
                            key={`point-${techIndex}-${pointIndex}`}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{
                              delay: techIndex * 0.1 + pointIndex * 0.1 + 1,
                              duration: 0.3
                            }}
                          >
                            {/* Outer glow circle */}
                            {isHovered && (
                              <motion.circle
                                cx={cx}
                                cy={cy}
                                r="12"
                                fill={tech.color}
                                opacity="0.2"
                                animate={{
                                  scale: [1, 1.5, 1],
                                  opacity: [0.2, 0.4, 0.2],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                }}
                              />
                            )}

                            {/* Main point circle */}
                            <circle
                              cx={cx}
                              cy={cy}
                              r={isHovered ? 6 : 4}
                              fill={tech.color}
                              stroke="white"
                              strokeWidth="2"
                              filter={isHovered ? "url(#glow)" : "none"}
                              style={{ cursor: "pointer" }}
                              onMouseEnter={() => setHoveredTech(tech.name)}
                              onMouseLeave={() => setHoveredTech(null)}
                            />

                            {/* Tooltip on hover */}
                            {isHovered && (
                              <g>
                                <rect
                                  x={cx - 40}
                                  y={cy - 45}
                                  width="80"
                                  height="30"
                                  rx="5"
                                  fill="rgba(0, 0, 0, 0.9)"
                                  stroke={tech.color}
                                  strokeWidth="2"
                                />
                                <text
                                  x={cx}
                                  y={cy - 25}
                                  textAnchor="middle"
                                  fill="white"
                                  fontSize="12"
                                  fontWeight="700"
                                >
                                  {point.level}% • {point.year}
                                </text>
                              </g>
                            )}
                          </motion.g>
                        )
                      })}
                    </g>
                  )
                })}

                {/* Axis labels */}
                <text
                  x={width / 2}
                  y={height - 20}
                  textAnchor="middle"
                  fill="rgba(156, 163, 175, 1)"
                  fontSize="18"
                  fontWeight="700"
                >
                  Year
                </text>
                <text
                  x={30}
                  y={height / 2}
                  textAnchor="middle"
                  fill="rgba(156, 163, 175, 1)"
                  fontSize="18"
                  fontWeight="700"
                  transform={`rotate(-90, 30, ${height / 2})`}
                >
                  Skill Level
                </text>
              </svg>
            </div>

            {/* Interactive Legend */}
            <div className="mt-8 pt-8 border-t border-gray-700/50">
              <h3 className="text-lg font-bold text-gray-300 mb-4 text-center">
                Technologies
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {techLearning.map((tech, index) => (
                  <motion.button
                    key={`legend-${index}`}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 ${hoveredTech === tech.name
                        ? "bg-gray-800/80 border-gray-600 scale-105"
                        : "bg-gray-900/40 border-gray-700/30 hover:bg-gray-800/60"
                      }`}
                    onMouseEnter={() => setHoveredTech(tech.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 2 + index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: tech.color,
                        boxShadow: `0 0 10px ${tech.glow}`,
                      }}
                    />
                    <span className="text-sm font-semibold text-gray-300">
                      {tech.name}
                    </span>
                    {hoveredTech === tech.name && (
                      <motion.span
                        className="ml-auto text-xs font-bold text-cyan-400"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        {tech.points[tech.points.length - 1].level}%
                      </motion.span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <motion.div
            className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity, delay: 2 }}
          />
        </motion.div>
      </div>
    </section>
  )
}

// Main HomePage Component
export default function HomePage() {
  const [darkMode, setDarkMode] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [hoveredTechIndex, setHoveredTechIndex] = useState<number | null>(null)
  
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, ultraSmoothSpring)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleDownloadResume = async () => {
    try {
      setIsDownloading(true)
      setDownloadProgress(0)

      const progressInterval = setInterval(() => {
        setDownloadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 100)

      const response = await fetch("/api/resume/download/latest")

      if (!response.ok) {
        throw new Error("Download failed")
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "Bhavya_Resume.pdf"
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      clearInterval(progressInterval)
      setDownloadProgress(100)

      await trackResumeDownload()

      toast({
        title: "✅ Success!",
        description: "Resume downloaded successfully!",
      })

      setTimeout(() => {
        setIsDownloading(false)
        setDownloadProgress(0)
      }, 1500)
    } catch (error) {
      console.error("Download error:", error)
      toast({
        title: "❌ Error",
        description: "Failed to download resume. Please try again.",
        variant: "destructive",
      })
      setIsDownloading(false)
      setDownloadProgress(0)
    }
  }

  const techStack = [
    { icon: Code2, name: "Next.js", color: "from-gray-700 to-black", glow: "rgba(0, 0, 0, 0.6)" },
    { icon: Database, name: "MongoDB", color: "from-green-500 to-emerald-600", glow: "rgba(34, 197, 94, 0.6)" },
    { icon: Globe, name: "React", color: "from-cyan-400 to-blue-500", glow: "rgba(6, 182, 212, 0.6)" },
    { icon: Terminal, name: "Node.js", color: "from-green-600 to-green-700", glow: "rgba(22, 163, 74, 0.6)" },
    { icon: Cpu, name: "TypeScript", color: "from-blue-500 to-blue-600", glow: "rgba(59, 130, 246, 0.6)" },
    { icon: Brain, name: "Python", color: "from-blue-400 to-yellow-400", glow: "rgba(59, 130, 246, 0.6)" },
    { icon: Layers, name: "TensorFlow", color: "from-orange-500 to-red-500", glow: "rgba(249, 115, 22, 0.6)" },
    { icon: Database, name: "PostgreSQL", color: "from-blue-600 to-indigo-700", glow: "rgba(37, 99, 235, 0.6)" },
    { icon: Box, name: "Docker", color: "from-blue-400 to-cyan-500", glow: "rgba(14, 165, 233, 0.6)" },
    { icon: Code2, name: "Git", color: "from-orange-500 to-red-600", glow: "rgba(249, 115, 22, 0.6)" },
    { icon: Rocket, name: "FastAPI", color: "from-teal-500 to-green-600", glow: "rgba(20, 184, 166, 0.6)" },
    { icon: Sparkles, name: "Tailwind", color: "from-cyan-400 to-teal-500", glow: "rgba(6, 182, 212, 0.6)" },
  ]

  const achievements = [
    {
      title: "Hackathon Victory",
      description: "2nd Place Winner - AI Resume Suite",
      prize: "₹1,10,000",
      date: "2025",
      icon: <Star className="w-6 h-6" />,
      color: "from-cyan-400 to-blue-600",
    },
    {
      title: "Research Publication",
      description: "ICNGT-2025 Conference Paper Accepted",
      prize: "International Recognition",
      date: "2025",
      icon: <Award className="w-6 h-6" />,
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "Industry Impact",
      description: "500+ Users Across AI Projects",
      prize: "Real-world Adoption",
      date: "2024-2025",
      icon: <Users className="w-6 h-6" />,
      color: "from-emerald-400 to-cyan-600",
    },
    {
      title: "Technical Excellence",
      description: "95% ML Model Accuracy Achievement",
      prize: "Performance Milestone",
      date: "2024",
      icon: <Target className="w-6 h-6" />,
      color: "from-blue-500 to-purple-600",
    },
  ]

  if (!mounted) return null

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? "dark bg-black text-white" : "bg-white text-gray-900"}`}>
      <Toaster />
      
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left z-50"
        style={{ scaleX }}
      />

      <InteractiveBackground />
      <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Hero Section with 3D Element */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <FloatingIcon icon={Code2} delay={0} position={{ top: "15%", left: "8%" }} />
        <FloatingIcon icon={Database} delay={0.5} position={{ top: "25%", right: "12%" }} />
        <FloatingIcon icon={Rocket} delay={1} position={{ bottom: "20%", left: "15%" }} />
        <FloatingIcon icon={Brain} delay={1.5} position={{ bottom: "30%", right: "10%" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - 3D Animated F1 Racing */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block relative h-[600px]"
            >
              <AnimatedF1Racing />
            </motion.div>

            {/* Right side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Badge className="mb-6 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/50 text-blue-300 text-sm font-bold backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 mr-2 inline" />
                  Available for Opportunities
                </Badge>
              </motion.div>

              <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
                <motion.span
                  className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Bhavya Verma
                </motion.span>
              </h1>

              <motion.p
                className="text-2xl md:text-3xl text-gray-400 mb-4 font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Full-Stack Developer
              </motion.p>

              <motion.p
                className="text-xl text-gray-500 mb-8 leading-relaxed max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Building elegant solutions with modern technologies. Specialized in React, Next.js, and AI-powered applications.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <MagneticButton>
                  <Button
                    onClick={handleDownloadResume}
                    disabled={isDownloading}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    {isDownloading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {downloadProgress}%
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-5 w-5" />
                        Download Resume
                      </>
                    )}
                  </Button>
                </MagneticButton>

                <MagneticButton>
                  <Link href="/contact">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-gray-700 hover:border-blue-500 px-8 py-6 text-lg font-bold rounded-xl transition-all duration-300"
                    >
                      <Mail className="mr-2 h-5 w-5" />
                      Get in Touch
                    </Button>
                  </Link>
                </MagneticButton>
              </motion.div>

              <motion.div
                className="flex gap-6 mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <motion.a
                  href="https://github.com/bhavya26050"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  <Github className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/bhavya-jain-0b1a3b254/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="mailto:bhavyajain26050@gmail.com"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-7 h-7" />
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-gray-500" />
        </motion.div>
      </section>

      {/* Parallax Divider */}
      <div className="relative h-32 overflow-hidden">
        <ParallaxText baseVelocity={-5}>INNOVATION • CREATIVITY • EXCELLENCE</ParallaxText>
      </div>

      {/* Achievements Section with Bento Grid */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Achievements & Milestones
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Celebrating key accomplishments and recognitions in my journey
            </p>
          </motion.div>

          <BentoGrid className="max-w-6xl mx-auto auto-rows-[280px]">
            {achievements.map((achievement, index) => (
              <BentoCard
                key={index}
                colSpan={2}
                rowSpan={1}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="h-full flex flex-col justify-between p-2"
                >
                  <div>
                    <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${achievement.color} bg-opacity-20 mb-6 w-fit`}>
                      {achievement.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-300 text-base leading-relaxed mb-6">
                      {achievement.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-700/30">
                    <Badge className={`bg-gradient-to-r ${achievement.color} text-white border-0 px-4 py-2 text-sm font-semibold`}>
                      {achievement.prize}
                    </Badge>
                    <span className="text-cyan-400 font-bold text-base">{achievement.date}</span>
                  </div>
                </motion.div>
              </BentoCard>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Parallax Divider */}
      <div className="relative h-32 overflow-hidden">
        <ParallaxText baseVelocity={3}>EXPLORE • INNOVATE • TRANSFORM</ParallaxText>
      </div>

      {/* Enhanced Tech Stack Section */}
      <section className="py-40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tech Universe
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Exploring the frontiers of technology with cutting-edge tools and frameworks
            </p>
          </motion.div>

          <div className="relative" style={{ minHeight: "600px" }}>
            <SpaceConnectionLines techStack={techStack} hoveredIndex={hoveredTechIndex} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 relative z-10">
              {techStack.map((tech, index) => (
                <FloatingTechSphere
                  key={tech.name}
                  icon={tech.icon}
                  name={tech.name}
                  delay={index * 0.1}
                  index={index}
                  total={techStack.length}
                  onHover={setHoveredTechIndex}
                  hoveredIndex={hoveredTechIndex}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Progress Graph - Moved here */}
      <LearningProgressGraph />

      {/* Parallax Divider */}
      <div className="relative h-32 overflow-hidden">
        <ParallaxText baseVelocity={-4}>SKILLS • GROWTH • MASTERY</ParallaxText>
      </div>

      {/* Coding Stats */}
      <CodingStats />

      {/* Parallax Divider */}
      <div className="relative h-32 overflow-hidden">
        <ParallaxText baseVelocity={5}>LET'S BUILD SOMETHING AMAZING</ParallaxText>
      </div>

      {/* Contact CTA */}
      <section className="py-32 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative p-12 rounded-3xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(6, 182, 212, 0.2)",
            }}
          >
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 50%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)",
                  "radial-gradient(circle at 20% 50%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent relative z-10">
              Let's Create Together
            </h2>
            <p className="text-xl text-gray-300 mb-10 relative z-10">
              Have a project in mind? Let's discuss how we can work together.
            </p>

            <div className="flex flex-wrap gap-4 justify-center relative z-10">
              <MagneticButton>
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-10 py-6 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    Contact Me
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  </Link>
              </MagneticButton>

              <MagneticButton>
                <Button
                  onClick={handleDownloadResume}
                  disabled={isDownloading}
                  size="lg"
                  variant="outline"
                  className="border-2 border-cyan-500/50 hover:border-cyan-500 px-10 py-6 text-lg font-bold rounded-xl transition-all duration-300 relative z-10"
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Downloading...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-5 w-5" />
                      View Resume
                    </>
                  )}
                </Button>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">
              © 2024 Bhavya Verma. Crafted with passion and precision.
            </p>
            <div className="flex gap-6">
              <a
                href="https://github.com/bhavya26050"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/bhavya-jain-0b1a3b254/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:bhavyajain26050@gmail.com"
                className="text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Animated 3D Orb Component for Hero Section
function Animated3DOrb() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Main central orb */}
      <motion.div
        className="relative w-64 h-64"
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Core sphere */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(ellipse at center, rgba(30, 30, 30, 0.8) 0%, rgba(20, 20, 20, 0.6) 50%, transparent 70%)",
            boxShadow: "inset 0 0 100px rgba(0, 0, 0, 0.8)",
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Orbiting rings */}
        {[0, 60, 120].map((rotation, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
            }}
            animate={{
              rotateZ: rotation,
              rotateX: [0, 360],
            }}
            transition={{
              rotateX: {
                duration: 8 + index * 2,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            <div
              className="absolute inset-0 rounded-full border-2 opacity-40"
              style={{
                borderColor: index === 0 ? "rgba(6, 182, 212, 0.6)" : index === 1 ? "rgba(139, 92, 246, 0.6)" : "rgba(236, 72, 153, 0.6)",
                transform: `rotateY(${index * 60}deg)`,
              }}
            />
          </motion.div>
        ))}

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2
          const radius = 140
          return (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                left: "50%",
                top: "50%",
                background: i % 3 === 0 ? "rgba(6, 182, 212, 0.8)" : i % 3 === 1 ? "rgba(139, 92, 246, 0.8)" : "rgba(236, 72, 153, 0.8)",
                boxShadow: `0 0 20px ${i % 3 === 0 ? "rgba(6, 182, 212, 0.8)" : i % 3 === 1 ? "rgba(139, 92, 246, 0.8)" : "rgba(236, 72, 153, 0.8)"}`,
              }}
              animate={{
                x: [
                  Math.cos(angle) * radius,
                  Math.cos(angle + Math.PI) * radius,
                  Math.cos(angle) * radius,
                ],
                y: [
                  Math.sin(angle) * radius,
                  Math.sin(angle + Math.PI) * radius,
                  Math.sin(angle) * radius,
                ],
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          )
        })}

        {/* Pulsing glow effect */}
        <motion.div
          className="absolute inset-[-50%] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, rgba(139, 92, 246, 0.2) 50%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Energy waves */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute inset-0 rounded-full border-2 border-cyan-400/20"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: [0.8, 2, 2.5],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 1,
              ease: "easeOut",
            }}
          />
        ))}
      </motion.div>

      {/* Holographic grid background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            transform: "perspective(800px) rotateX(60deg)",
          }}
        />
      </div>
    </div>
  )
}

// Animated F1 Car Racing Component for Hero Section
function AnimatedF1Racing() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Racing Environment Background */}
      <div className="absolute inset-0">
        {/* Track surface with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black">
          {/* Grid pattern for racing track feel */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(239, 68, 68, 0.1) 40px, rgba(239, 68, 68, 0.1) 41px),
                repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(239, 68, 68, 0.1) 40px, rgba(239, 68, 68, 0.1) 41px)
              `
            }}
          />
        </div>

        {/* Animated speed lines */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[2px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${100 + Math.random() * 200}px`,
            }}
            animate={{
              x: [-1000, 1000],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1.5 + Math.random() * 1.5,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear",
            }}
          />
        ))}

        {/* Glowing orbs for depth */}
        <motion.div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(239, 68, 68, 0.4) 0%, transparent 70%)",
            left: "10%",
            top: "20%",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, transparent 70%)",
            right: "10%",
            bottom: "20%",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
        />
      </div>

      {/* Main F1 Car with Animation */}
      <motion.div
        className="relative z-20"
        initial={{ x: -200, opacity: 0 }}
        animate={{
          x: 0,
          opacity: 1,
          y: [0, -10, 0],
        }}
        transition={{
          x: { duration: 1, ease: "easeOut" },
          opacity: { duration: 1 },
          y: {
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        whileHover={{
          scale: 1.05,
          transition: { duration: 0.3 },
        }}
      >
        {/* Car Shadow */}
        <motion.div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-black/50 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
        />

        {/* Engine glow effect */}
        <motion.div
          className="absolute -left-8 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-2xl"
          style={{
            background: "radial-gradient(circle, rgba(255, 107, 0, 0.6) 0%, transparent 70%)",
          }}
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
          }}
        />

        {/* Speed particles from exhaust */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255, 107, 0, 0.8) 0%, transparent 70%)",
              }}
              animate={{
                x: [-30, -120],
                y: [(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 80],
                opacity: [1, 0],
                scale: [1, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.08,
                ease: "easeOut",
              }}
            />
          ))}
        </div>

        {/* F1 Car Component */}
        <F1Car />

        {/* Motion blur effect when hovering */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0"
              style={{ filter: `blur(${(i + 1) * 2}px)` }}
              animate={{
                x: [0, -10, 0],
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            >
              <F1Car />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Racing HUD - Top Right */}
      <div className="absolute top-8 right-8 space-y-3 z-30">
        {/* Speed Display */}
        <motion.div
          className="bg-black/90 backdrop-blur-xl px-6 py-4 rounded-2xl border-2 border-red-500/60 shadow-2xl"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="text-xs text-red-400 font-bold mb-1 tracking-wider">SPEED</div>
          <motion.div
            className="text-4xl font-black text-white tracking-wider font-mono"
            animate={{ 
              textShadow: [
                "0 0 10px rgba(239, 68, 68, 0.5)",
                "0 0 20px rgba(239, 68, 68, 1)",
                "0 0 10px rgba(239, 68, 68, 0.5)",
              ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <span className="text-red-500">372</span>
            <span className="text-sm ml-1 text-red-400">KM/H</span>
          </motion.div>
        </motion.div>

        {/* Race Status */}
        <motion.div
          className="bg-black/90 backdrop-blur-xl px-4 py-3 rounded-xl border border-green-500/40 space-y-2"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-3 h-3 rounded-full bg-green-500"
              animate={{
                boxShadow: [
                  "0 0 8px rgba(34, 197, 94, 0.5)",
                  "0 0 20px rgba(34, 197, 94, 1)",
                  "0 0 8px rgba(34, 197, 94, 0.5)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-xs text-white font-bold tracking-wide">RACE MODE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-xs text-gray-300">SOFT COMPOUND</span>
          </div>
        </motion.div>

        {/* Lap Time */}
        <motion.div
          className="bg-black/90 backdrop-blur-xl px-4 py-2 rounded-xl border border-cyan-500/30"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <div className="text-[10px] text-cyan-400 font-bold tracking-widest">BEST LAP</div>
          <motion.div
            className="text-xl font-black text-white font-mono"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            1:18.456
          </motion.div>
        </motion.div>
      </div>

      {/* Team Branding - Top Left */}
      <motion.div
        className="absolute top-8 left-8 z-30"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <div className="bg-black/90 backdrop-blur-xl px-6 py-3 rounded-2xl border-2 border-red-500/60 shadow-2xl">
          <div className="text-2xl font-black text-white tracking-tight">F1 RACING</div>
          <div className="text-xs text-red-400 font-bold tracking-widest">PORTFOLIO EDITION</div>
        </div>
      </motion.div>

      {/* Checkered flag pattern - Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-20 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                45deg,
                #000 0px,
                #000 15px,
                #fff 15px,
                #fff 30px
              ),
              repeating-linear-gradient(
                -45deg,
                #000 0px,
                #000 15px,
                #fff 15px,
                #fff 30px
              )
            `,
            backgroundSize: "30px 30px",
            backgroundPosition: "0 0, 15px 15px",
          }}
        />
      </div>

      {/* Atmospheric glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, rgba(239, 68, 68, 0.15) 0%, transparent 70%)",
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />
    </div>
  )
}

// F1 Car Component (Extracted from f1car/page.tsx)
function F1Car() {
  return (
    <div className="relative w-[667px] h-[330px] scale-75 md:scale-100">
      {/* Nose */}
      <div className="absolute w-[400px] h-[25px] rounded-r-[50px] top-[156px] left-[190px] z-[2] bg-[#e74c3c]" />
      <div className="absolute w-0 h-0 border-b-[21px] border-b-[#e74c3c] border-l-0 border-l-transparent border-r-[200px] border-r-transparent top-[137px] left-[340px] z-[3]" />
      <div className="absolute w-0 h-0 border-t-[21px] border-t-[#e74c3c] border-l-0 border-l-transparent border-r-[200px] border-r-transparent top-[179px] left-[340px] z-[3]" />

      {/* Front Wing */}
      <div className="absolute w-[22px] h-[166px] top-[86px] left-[539px] z-[1] bg-[#e74c3c]" />
      <div className="absolute w-0 h-0 border-r-[30px] border-r-[#e74c3c] border-t-0 border-t-transparent border-b-[70px] border-b-transparent top-[86px] left-[515px] z-[1]" />
      <div className="absolute w-[49px] h-[20px] bg-[#e74c3c] top-[86px] left-[512px]" />
      <div className="absolute w-[14px] h-[6px] bg-[#e74c3c] top-[124px] left-[554px] z-[1]" />
      <div className="absolute w-[14px] h-[25px] bg-[#e74c3c] top-[92px] left-[554px] z-[1]" />

      {/* Wheels - Top */}
      <div className="absolute w-[60px] h-[35px] bg-[#222] top-[83px] left-[437px] rounded-lg z-[2]" />
      <div className="absolute w-[60px] h-[35px] bg-[#222] top-[83px] left-[120px] rounded-lg z-[2]" />

      {/* Spokes - Front Top */}
      <div className="absolute w-[8px] h-[60px] bg-[#777] z-0 top-[96px] left-[465px] rotate-[-9deg]" />
      <div className="absolute w-[8px] h-[60px] bg-[#777] z-0 top-[105px] left-[475px] rotate-[-25deg]" />
      <div className="absolute w-[5px] h-[60px] bg-[#777] z-0 top-[105px] left-[457px] rotate-[23deg]" />
      <div className="absolute w-[8px] h-[60px] bg-[#777] z-0 top-[105px] left-[445px] rotate-[36deg]" />

      {/* Body Curves - Top */}
      <div className="absolute w-[85px] h-[32px] bg-[#e74c3c] rounded-[100px/50px] top-[104px] left-[289px]" />
      <div className="absolute w-0 h-0 border-l-0 border-l-transparent border-r-[18px] border-r-transparent border-b-[50px] border-b-[#e74c3c] top-[113px] left-[372px]" />
      <div className="absolute w-[100px] h-[30px] bg-[#e74c3c] top-[116px] left-[207px] rotate-[-12deg] z-[2]" />
      <div className="absolute w-[45px] h-[30px] bg-[#e74c3c] top-[137px] left-[174px] rotate-[-36deg] z-[2]" />

      {/* Bottom Front Wing */}
      <div className="absolute w-0 h-0 border-r-[30px] border-r-[#e74c3c] border-b-0 border-b-transparent border-t-[70px] border-t-transparent top-[182px] left-[515px] z-[1]" />
      <div className="absolute w-[49px] h-[20px] bg-[#e74c3c] top-[232px] left-[512px]" />
      <div className="absolute w-[14px] h-[25px] bg-[#e74c3c] top-[220px] left-[554px] z-[1]" />
      <div className="absolute w-[14px] h-[6px] bg-[#e74c3c] top-[207px] left-[554px] z-[1]" />

      {/* Wheels - Bottom */}
      <div className="absolute w-[60px] h-[35px] bg-[#222] top-[219px] left-[437px] rounded-lg z-[2]" />
      <div className="absolute w-[60px] h-[35px] bg-[#222] top-[219px] left-[120px] rounded-lg z-[2]" />

      {/* Spokes - Front Bottom */}
      <div className="absolute w-[8px] h-[60px] bg-[#777] z-0 top-[172px] left-[465px] rotate-[9deg]" />
      <div className="absolute w-[8px] h-[60px] bg-[#777] z-0 top-[172px] left-[475px] rotate-[25deg]" />
      <div className="absolute w-[5px] h-[60px] bg-[#777] z-0 top-[172px] left-[457px] rotate-[-23deg]" />
      <div className="absolute w-[8px] h-[60px] bg-[#777] z-0 top-[172px] left-[445px] rotate-[-36deg]" />

      {/* Rear Spoke */}
      <div className="absolute w-[18px] h-[160px] bg-[#777] z-0 top-[92px] left-[141px]" />

      {/* Rear Body */}
      <div className="absolute w-[16px] h-[96px] bg-[#e74c3c] top-[120px] left-[147px] z-[2]" />
      <div className="absolute w-[53px] h-[84px] border-t-[6px] border-t-[#e74c3c] border-b-[6px] border-b-[#e74c3c] bg-[#ecf0f1] top-[120px] left-[103px] z-[1]" />

      {/* Bottom Body Curves */}
      <div className="absolute w-[85px] h-[32px] bg-[#e74c3c] rounded-[100px/50px] top-[201px] left-[289px]" />
      <div className="absolute w-0 h-0 border-l-0 border-l-transparent border-r-[18px] border-r-transparent border-t-[50px] border-t-[#e74c3c] top-[174px] left-[372px]" />
      <div className="absolute w-[100px] h-[30px] bg-[#e74c3c] top-[191px] left-[207px] rotate-[12deg] z-[2]" />
      <div className="absolute w-[45px] h-[30px] bg-[#e74c3c] top-[171px] left-[174px] rotate-[36deg] z-[2]" />

      {/* Body Hood */}
      <div className="absolute w-[134px] h-[93px] bg-[#e74c3c] top-[123px] left-[240px] z-[2]" />

      {/* Back Body Curve */}
      <div className="absolute w-[85px] h-[60px] bg-[#e74c3c] rounded-[100px/50px] top-[139px] left-[168px] z-[1]" />

      {/* Back Body Black Parts */}
      <div className="absolute w-[85px] h-[94px] bg-[#222] top-[122px] left-[148px] z-0" />
      <div className="absolute w-0 h-0 border-l-[20px] border-l-transparent border-r-0 border-r-transparent border-b-[12px] border-b-[#222] z-0 top-[111px] left-[172px]" />
      <div className="absolute w-0 h-0 border-l-[20px] border-l-transparent border-r-0 border-r-transparent border-t-[12px] border-t-[#222] z-0 top-[214px] left-[172px]" />
      <div className="absolute w-[97px] h-[115px] bg-[#222] top-[111px] left-[192px] z-0" />

      {/* Mirrors */}
      <div className="absolute bg-[#e74c3c] w-[13px] h-[23px] top-[191px] left-[385px] z-[5] rounded-r-[90px]" />
      <div className="absolute bg-[#e74c3c] w-[13px] h-[23px] top-[122px] left-[385px] z-[5] rounded-r-[90px]" />

      {/* Driver Area */}
      <div className="absolute w-[68px] h-[29px] bg-[#222] top-[155px] left-[331px] z-[5] rounded-[5px]" />
      <div className="absolute w-[5px] h-[25px] bg-[#95a5a6] top-[157px] left-[391px] z-[5] rounded-[5px]" />
      <div className="absolute bg-[#3498db] w-[27px] h-[25px] top-[157px] left-[332px] z-[6] rounded-[20px_50px_50px_20px]" />

      {/* Body Spines */}
      <div className="absolute bg-[#c0392b] w-[80px] h-[5px] top-[197px] left-[300px] z-[4] opacity-20" />
      <div className="absolute bg-[#c0392b] w-[80px] h-[5px] top-[135px] left-[300px] z-[4] opacity-20" />
      <div className="absolute bg-[#c0392b] w-[115px] h-[5px] top-[187px] left-[186px] z-[4] rotate-[10deg] opacity-20" />
      <div className="absolute bg-[#c0392b] w-[115px] h-[5px] top-[145px] left-[186px] z-[4] rotate-[-10deg] opacity-20" />
      <div className="absolute w-[80px] h-[30px] top-[153px] left-[180px] z-[4] rounded-l-[50px] border-l-[6px] border-l-[#c0392b] opacity-20" />
    </div>
  )
}
