"use client"

import { motion } from "framer-motion"
import { Code2, Cpu, Database, Zap, Sparkles, Rocket } from "lucide-react"

export default function Loading() {
  const floatingIcons = [
    { Icon: Code2, color: "text-cyan-400", x: "15%", y: "20%" },
    { Icon: Cpu, color: "text-blue-400", x: "30%", y: "40%" },
    { Icon: Database, color: "text-purple-400", x: "45%", y: "60%" },
    { Icon: Zap, color: "text-pink-400", x: "60%", y: "30%" },
    { Icon: Sparkles, color: "text-cyan-300", x: "75%", y: "50%" },
    { Icon: Rocket, color: "text-blue-300", x: "85%", y: "70%" },
  ]

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background Gradients */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 70%, rgba(99, 102, 241, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 30%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Background Icons with 3D effect */}
      {floatingIcons.map(({ Icon, color, x, y }, index) => (
        <motion.div
          key={index}
          className={`absolute ${color} opacity-10`}
          style={{
            left: x,
            top: y,
          }}
          animate={{
            y: [0, -40, 0],
            rotateY: [0, 360],
            rotateX: [0, 180, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 4 + index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={50} />
        </motion.div>
      ))}

      {/* Main Loading Content */}
      <div className="relative z-10 text-center">
        {/* 3D Spinning Loader */}
        <motion.div
          className="relative w-40 h-40 mx-auto mb-8"
          style={{
            transformStyle: "preserve-3d",
            perspective: "1000px",
          }}
        >
          {/* Outer Ring with 3D rotation */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-400 border-r-blue-400"
            animate={{
              rotateZ: 360,
              rotateY: [0, 180, 360],
            }}
            transition={{
              rotateZ: { duration: 2, repeat: Infinity, ease: "linear" },
              rotateY: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              transformStyle: "preserve-3d",
              boxShadow: "0 0 30px rgba(6, 182, 212, 0.5)",
            }}
          />
          
          {/* Middle Ring with 3D rotation */}
          <motion.div
            className="absolute inset-4 rounded-full border-4 border-transparent border-t-purple-400 border-r-pink-400"
            animate={{
              rotateZ: -360,
              rotateX: [0, 180, 360],
            }}
            transition={{
              rotateZ: { duration: 2.5, repeat: Infinity, ease: "linear" },
              rotateX: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              transformStyle: "preserve-3d",
              boxShadow: "0 0 25px rgba(168, 85, 247, 0.5)",
            }}
          />
          
          {/* Inner Ring with 3D rotation */}
          <motion.div
            className="absolute inset-8 rounded-full border-4 border-transparent border-t-blue-400 border-r-cyan-400"
            animate={{
              rotateZ: 360,
              rotateY: [0, -180, -360],
            }}
            transition={{
              rotateZ: { duration: 1.5, repeat: Infinity, ease: "linear" },
              rotateY: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              transformStyle: "preserve-3d",
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)",
            }}
          />

          {/* Center Pulse with 3D effect */}
          <motion.div
            className="absolute inset-12 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.6, 1, 0.6],
              rotateZ: [0, 360],
            }}
            transition={{
              scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
              rotateZ: { duration: 3, repeat: Infinity, ease: "linear" },
            }}
            style={{
              boxShadow: "0 0 40px rgba(99, 102, 241, 0.8), inset 0 0 20px rgba(255, 255, 255, 0.3)",
            }}
          />
        </motion.div>

        {/* Animated Text with 3D effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent"
            animate={{
              rotateX: [0, 5, 0, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              filter: "drop-shadow(0 0 20px rgba(6, 182, 212, 0.6))",
            }}
          >
            Loading Projects
          </motion.h2>

          {/* Animated Dots */}
          <div className="flex justify-center items-center space-x-3 mb-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                style={{
                  boxShadow: "0 0 15px rgba(6, 182, 212, 0.8)",
                }}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-72 h-2 bg-gray-800 rounded-full overflow-hidden mx-auto border border-gray-700">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                boxShadow: "0 0 20px rgba(99, 102, 241, 0.8)",
              }}
            />
          </div>
        </motion.div>

        {/* Floating Particles with 3D effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: `${10 + i * 6}%`,
                top: `${20 + (i % 4) * 20}%`,
                background: i % 3 === 0 ? "#06b6d4" : i % 3 === 1 ? "#6366f1" : "#a855f7",
                boxShadow: `0 0 20px currentColor`,
              }}
              animate={{
                y: [0, -60, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                rotateZ: [0, 360],
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>

        {/* Bottom Text */}
        <motion.p
          className="mt-10 text-gray-400 text-base font-medium"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Preparing awesome projects...
        </motion.p>
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  )
}
