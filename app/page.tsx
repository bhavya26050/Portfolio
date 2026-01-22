"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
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

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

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
              variant: "default",
            })
          }, 500)
        } else {
          try {
            setDownloadProgress(50)
            const response = await fetch(result.url)
            
            if (!response.ok) {
              throw new Error("Download failed")
            }

            setDownloadProgress(80)
            const blob = await response.blob()
            const downloadUrl = window.URL.createObjectURL(blob)
            
            const link = document.createElement("a")
            link.href = downloadUrl
            link.download = result.filename || "Bhavya_Verma_Resume.pdf"
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            
            window.URL.revokeObjectURL(downloadUrl)
            setDownloadProgress(100)

            setTimeout(() => {
              toast({
                title: "✅ Resume Downloaded",
                description: "Your resume has been downloaded successfully.",
                variant: "default",
              })
            }, 500)
          } catch (downloadError) {
            console.error("Download error:", downloadError)
            toast({
              title: "❌ Download Failed",
              description: "Failed to download the resume. Please try again.",
              variant: "destructive",
            })
          }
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

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-gray-900'} overflow-hidden transition-colors duration-300`}>
      <Toaster />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Hero Section with Interactive 3D */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Hero3D />
        
        {/* Dynamic gradient that follows mouse */}
        <motion.div 
          className="absolute inset-0 z-10 pointer-events-none"
          animate={{
            background: `radial-gradient(600px at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(59, 130, 246, 0.15), transparent 80%)`
          }}
        />
        
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-b from-black/60 via-black/80 to-black' : 'bg-gradient-to-b from-white/60 via-white/80 to-white'} z-10`} />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            {/* Animated Badge */}
            <motion.div
              className="mb-8 inline-block"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <motion.div 
                className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-blue-400/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5 text-blue-400" />
                </motion.div>
                <span className="text-sm md:text-base font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </motion.div>
            </motion.div>

            {/* Massive 3D Name Typography */}
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-none"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.span 
                className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                style={{
                  textShadow: "0 0 80px rgba(59, 130, 246, 0.5)"
                }}
              >
                BHAVYA VERMA
              </motion.span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              className={`text-lg md:text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-4xl mx-auto mb-12 leading-relaxed`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="font-semibold text-blue-400">BTech CS @ NMIMS </span> • 
              <span className="font-semibold text-purple-400"> Hackathon Winner (₹1,10,000)</span> • 
              <span className="font-semibold text-pink-400"> Published Researcher</span>
              <br />
              Building intelligent systems that drive real-world impact
            </motion.p>

            {/* CTA Buttons with 3D effect */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <MagneticButton>
                <Button
                  size="lg"
                  onClick={handleDownloadResume}
                  disabled={isDownloading}
                  className="px-8 py-6 text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl shadow-2xl shadow-blue-500/50 transform transition-all hover:scale-105"
                >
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
                </Button>
              </MagneticButton>

              <MagneticButton>
                <Link href="/projects">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="px-8 py-6 text-lg font-bold text-white border-2 border-purple-500 hover:bg-purple-500/20 rounded-xl transform transition-all hover:scale-105"
                  >
                    View My Work
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Social Links with 3D hover */}
            <motion.div 
              className="flex justify-center gap-6 mt-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {[
                { icon: Github, href: "https://github.com/bhavya26050", label: "GitHub", color: "hover:text-blue-400" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/bhavya-verma-3545762b1/", label: "LinkedIn", color: "hover:text-purple-400" },
                { icon: Mail, href: "mailto:bhavyaverma.dev@gmail.com", label: "Email", color: "hover:text-pink-400" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -10, rotateZ: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-4 ${darkMode ? 'bg-white/5' : 'bg-black/5'} backdrop-blur-sm rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-300'} transition-colors ${social.color}`}
                  style={{
                    transformStyle: "preserve-3d",
                    transform: "translateZ(0)",
                  }}
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="flex flex-col items-center gap-2">
              <span className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>SCROLL</span>
              <ChevronDown className="w-6 h-6 text-blue-400" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid with 3D Cards */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Impact & Results
            </h2>
            <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto`}>
              Measurable achievements across AI/ML and full-stack development
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: 1500, suffix: "+", label: "MONTHLY VISITORS", icon: Users, color: "from-blue-500 to-cyan-500" },
              { number: 87, suffix: "%", label: "ML ACCURACY", icon: Target, color: "from-purple-500 to-pink-500" },
              { number: 400, suffix: "+", label: "PROBLEMS SOLVED", icon: Code2, color: "from-green-500 to-teal-500" },
              { number: 110000, prefix: "₹", label: "PRIZE WON", icon: Award, color: "from-orange-500 to-red-500" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ 
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 260,
                  damping: 20
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  z: 50
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="group"
              >
                <div className={`relative ${darkMode ? 'bg-gradient-to-br from-gray-900/90 to-gray-800/90' : 'bg-gradient-to-br from-white to-gray-50'} backdrop-blur-xl p-8 rounded-3xl border ${darkMode ? 'border-gray-700 hover:border-purple-500' : 'border-gray-200 hover:border-purple-400'} transition-all overflow-hidden shadow-xl`}>
                  {/* Animated gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  
                  {/* Icon */}
                  <motion.div 
                    className={`mb-6 inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  {/* Number */}
                  <div className="relative z-10">
                    <div className={`text-5xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.prefix && <span>{stat.prefix}</span>}
                      <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                    </div>
                    <p className={`text-sm font-bold tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {stat.label}
                    </p>
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute -inset-px bg-gradient-to-r ${stat.color} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity -z-10`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience with Timeline Animation */}
      <section className={`py-32 relative ${darkMode ? 'bg-gradient-to-b from-black via-gray-900/50 to-black' : 'bg-gradient-to-b from-white via-gray-50 to-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Work Experience
            </h2>
            <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto`}>
              Building production-ready solutions with measurable impact
            </p>
          </motion.div>

          <div className="space-y-12 max-w-5xl mx-auto">
            {workExperience.map((job, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 260,
                  damping: 20
                }}
                viewport={{ once: true }}
              >
                <ModernCard>
                  <div className="p-8 md:p-12">
                    <div className="flex items-start gap-6">
                      <motion.div 
                        className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${job.color} rounded-2xl flex items-center justify-center`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        {job.icon}
                      </motion.div>
                      
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                          <div>
                            <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                              {job.role}
                            </h3>
                            <p className={`text-lg font-semibold bg-gradient-to-r ${job.color} bg-clip-text text-transparent`}>
                              {job.company}
                            </p>
                          </div>
                          <Badge variant="outline" className="mt-2 md:mt-0 text-sm font-medium border-purple-500 text-purple-400">
                            {job.period}
                          </Badge>
                        </div>
                        
                        <ul className="space-y-3">
                          {job.achievements.map((achievement, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              viewport={{ once: true }}
                              className={`flex items-start gap-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                            >
                              <Zap className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                              <span>{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </ModernCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects with 3D Cards */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto`}>
              AI-powered solutions with real-world impact and measurable results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <ModernCard>
                  <div className="p-8 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <Badge variant="outline" className={`mb-4 bg-gradient-to-r ${project.gradient} text-white border-0`}>
                          {project.category}
                        </Badge>
                        <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                          {project.title}
                        </h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed`}>
                      {project.description}
                    </p>

                    {/* Achievements */}
                    <ul className="space-y-3 mb-6 flex-1">
                      {project.achievements.map((achievement, i) => (
                        <li key={i} className={`flex items-start gap-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm`}>
                          <Star className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className={`${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Metrics */}
                    <div className={`grid grid-cols-3 gap-4 p-4 ${darkMode ? 'bg-gray-800/50' : 'bg-gray-100'} rounded-xl mb-6`}>
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className={`text-xl font-black bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                            {value}
                          </div>
                          <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} uppercase tracking-wider mt-1`}>
                            {key}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button variant="outline" className="w-full">
                          <Github className="w-4 h-4 mr-2" />
                          View Code
                        </Button>
                      </a>
                    </div>
                  </div>
                </ModernCard>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <MagneticButton>
              <Link href="/projects">
                <Button size="lg" className="px-12 py-6 text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl shadow-2xl shadow-purple-500/50">
                  View All Projects
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* Achievements with 3D Cards */}
      <section className={`py-32 relative ${darkMode ? 'bg-gradient-to-b from-black via-gray-900/50 to-black' : 'bg-gradient-to-b from-white via-gray-50 to-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Achievements
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ 
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 260,
                  damping: 20
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  rotateZ: 2
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className={`relative ${darkMode ? 'bg-gradient-to-br from-gray-900 to-black' : 'bg-gradient-to-br from-white to-gray-50'} p-8 rounded-3xl border-2 ${darkMode ? 'border-gray-800 hover:border-purple-500' : 'border-gray-200 hover:border-purple-400'} transition-all overflow-hidden group shadow-xl`}>
                  <div className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  
                  <motion.div 
                    className={`mb-6 inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-2xl`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {achievement.icon}
                  </motion.div>

                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                    {achievement.title}
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                    {achievement.description}
                  </p>
                  <p className={`text-2xl font-black bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                    {achievement.stat}
                  </p>

                  <div className={`absolute -inset-px bg-gradient-to-r ${achievement.color} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl -z-10`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coding Stats */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CodingStats />
        </div>
      </section>

      {/* CTA Section with Parallax */}
      <section className="py-40 relative overflow-hidden">
        <motion.div 
          className={`absolute inset-0 bg-gradient-to-r ${darkMode ? 'from-blue-900/20 via-purple-900/20 to-pink-900/20' : 'from-blue-100 via-purple-100 to-pink-100'}`}
          style={{
            y: useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
          }}
        />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <span className={`block ${darkMode ? 'text-white' : 'text-gray-900'}`}>Let's Build</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Something Amazing
              </span>
            </motion.h2>
            
            <p className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-16 max-w-3xl mx-auto font-medium`}>
              Ready to transform your ideas into reality? Let's connect and create the future together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <MagneticButton>
                <Link href="/contact">
                  <Button size="lg" className="px-12 py-8 text-xl font-black bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl shadow-2xl shadow-blue-500/50">
                    <Mail className="w-6 h-6 mr-3" />
                    Get In Touch
                  </Button>
                </Link>
              </MagneticButton>
              
              <MagneticButton>
                <Link href="/research">
                  <Button size="lg" variant="outline" className="px-12 py-8 text-xl font-black border-2 border-purple-500 hover:bg-purple-500/20 rounded-xl">
                    View Research
                    <ArrowRight className="w-6 h-6 ml-3" />
                  </Button>
                </Link>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}