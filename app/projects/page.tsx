"use client"

import { useState, useEffect, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, Github, ExternalLink, Calendar, Users, Star, TrendingUp, Code2, Cpu, Database, Zap, Sparkles, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ParticleBackground } from "@/components/ParticleBackground"
import Navigation from "@/components/Navigation"

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [mounted, setMounted] = useState(false)

  // Generate stable random positions for background elements (only on client)
  const backgroundElements = useMemo(() => {
    if (!mounted) return []
    return [...Array(25)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 40 + Math.random() * 40,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 5,
      opacity: 0.1 + Math.random() * 0.3,
    }))
  }, [mounted])

  // Floating icons for visual interest
  const floatingIcons = useMemo(() => {
    if (!mounted) return []
    const icons = [Code2, Cpu, Database, Zap, Sparkles, Rocket]
    return [...Array(12)].map((_, i) => ({
      id: i,
      Icon: icons[i % icons.length],
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 5,
    }))
  }, [mounted])

  useEffect(() => {
    setMounted(true)
  }, [])

    const [darkMode, setDarkMode] = useState(true)
      const toggleDarkMode = () => {
      setDarkMode(!darkMode)
    }
  
  const projects = [
    {
      id: 1,
      title: "AI-Powered Resume Suite",
      subtitle: "Intelligent Career Optimization Platform",
      description:
        "Revolutionary AI-driven platform that transforms how professionals optimize their careers through intelligent resume analysis, ATS compatibility checking, and LinkedIn profile enhancement. Built with cutting-edge machine learning algorithms and modern web technologies.",
      longDescription:
        "This comprehensive platform leverages advanced natural language processing and machine learning to analyze resumes against industry standards and ATS requirements. The system provides detailed feedback, skill gap analysis, and personalized recommendations to improve job application success rates.",
      category: "AI/ML",
      status: "Production",
      featured: true,
      metrics: {
        users: "500+",
        improvement: "20%",
        engagement: "35%",
        prize: "₹1,10,000",
      },
      tech: ["Python", "FastAPI", "Next.js", "Scikit-learn", "TensorFlow", "MongoDB", "Tailwind CSS"],
      features: [
        "Advanced ATS Compatibility Analysis using NLP",
        "AI-Powered Skill Gap Detection and Recommendations",
        "LinkedIn Profile Optimization with Real-time Insights",
        "Industry-Specific Resume Tailoring",
        "Automated Resume Scoring with Detailed Feedback",
        "Career Path Prediction and Guidance",
        "Integration with Job Boards and Career Platforms",
        "Real-time Analytics Dashboard",
      ],
      achievements: [
        "Winner of 2nd Place in National Hackathon (₹1,10,000 prize)",
        "500+ monthly active users within 6 months of launch",
        "20% improvement in ATS pass rates for users",
        "35% increase in LinkedIn profile engagement",
        "Featured in tech publications and career blogs",
      ],
      github: "https://github.com/bhavya26050/Techify.git",
      date: "2025",
      duration: "6 months",
      teamSize: "Solo Project",
    },
    {
      id: 2,
      title: "ML-Based Customer Churn Prediction",
      subtitle: "Enterprise-Grade Predictive Analytics System",
      description:
        "Sophisticated machine learning ecosystem that combines multiple algorithms to predict customer behavior patterns. Features an intelligent chatbot for real-time customer engagement and automated retention strategies.",
      longDescription:
        "This enterprise-grade system uses ensemble learning techniques combining Random Forest, XGBoost, and Logistic Regression to achieve 95% accuracy in predicting customer churn. The integrated chatbot provides real-time customer support and engagement tracking.",
      category: "ML/Analytics",
      status: "Production",
      featured: true,
      metrics: {
        accuracy: "95%",
        queries: "1,000+",
        latency: "20%",
        retention: "30%",
      },
      tech: ["Python", "Random Forest", "XGBoost", "Logistic Regression", "Flask", "MongoDB"],
      features: [
        "Multi-Algorithm Ensemble Learning for Maximum Accuracy",
        "Real-time Prediction API with Sub-second Response Times",
        "Intelligent Customer Engagement Chatbot",
        "Advanced Analytics Dashboard with Interactive Visualizations",
        "Automated Model Retraining Pipeline",
        "Enterprise Integration with CRM Systems",
        "Predictive Customer Lifetime Value Calculation",
        "Automated Alert System for High-Risk Customers",
      ],
      achievements: [
        "Achieved 95% prediction accuracy across multiple datasets",
        "Handles 1,000+ weekly chatbot queries with 92% satisfaction",
        "Reduced prediction latency by 20% through optimization",
        "Improved customer retention rates by 30% for pilot clients",
        "Successfully deployed in production environment",
      ],
      github: "https://github.com/bhavya26050/Churn_Modelling.git",
      date: "2024",
      duration: "4 months",
      teamSize: "Solo Project",
    },
    {
      id: 3,
      title: "NutriChef AI Assistant",
      subtitle: "Personalized Nutrition Intelligence Platform",
      description:
        "Advanced AI-powered nutrition assistant leveraging Google's Gemini API to provide personalized recipe recommendations, comprehensive dietary analysis, and intelligent meal planning solutions.",
      longDescription:
        "NutriChef combines the power of Google's Gemini API with custom nutrition algorithms to create a comprehensive dietary assistant. The platform analyzes user preferences, dietary restrictions, and health goals to provide personalized nutrition guidance.",
      category: "AI/Health",
      status: "Active Development",
      featured: true,
      metrics: {
        accuracy: "92%",
        suggestions: "10+",
        rating: "4.8/5",
        users: "2,000+",
      },
      tech: ["Python", "Gemini API", "Next.js", "Node.js", "Tailwind CSS", "Firebase", "MongoDB", "Docker"],
      features: [
        "Personalized Recipe Generation based on Preferences",
        "Comprehensive Nutritional Analysis Engine",
        "Advanced Dietary Restriction and Allergy Handling",
        "Intelligent Meal Planning and Optimization",
        "AI-Powered Ingredient Substitution Recommendations",
        "Health Goal Tracking and Progress Monitoring",
        "Integration with Fitness Apps and Wearables",
        "Community Recipe Sharing Platform",
      ],
      achievements: [
        "92% accuracy in intent recognition and recipe matching",
        "Generates 10+ personalized suggestions per user session",
        "Achieved 4.8/5 user satisfaction rating",
        "Serves 2,000+ active users with growing community",
        "Featured in health and wellness app directories",
      ],
      github: "https://github.com/bhavya26050/Recipe_Giver.git",
      date: "2025",
      duration: "3 months",
      teamSize: "Solo Project",
    },
    {
      id: 4,
      title: "KickVerse Sneaker Studio",
      subtitle: "Premium E-commerce Platform for Sneaker Enthusiasts",
      description:
        "Full-stack e-commerce platform designed specifically for sneaker enthusiasts, featuring advanced product catalog management, secure payment processing, and modern user experience design.",
      longDescription:
        "KickVerse is a comprehensive e-commerce solution built with React and Node.js, featuring a curated catalog of 200+ premium sneakers, integrated Stripe payment processing, and advanced inventory management systems.",
      category: "Full-Stack",
      status: "Production",
      featured: false,
      metrics: {
        products: "200+",
        transactions: "100+",
        uptime: "99.9%",
        conversion: "3.2%",
      },
      tech: ["React", "Node.js", "Express", "MongoDB", "Stripe API", "JWT", "Tailwind CSS"],
      features: [
        "Advanced Product Catalog with Search and Filtering",
        "Secure Stripe Payment Integration",
        "User Authentication and Profile Management",
        "Shopping Cart and Wishlist Functionality",
        "Order Tracking and Management System",
        "Admin Dashboard for Inventory Management",
        "Responsive Design for All Devices",
        "SEO Optimization for Better Visibility",
      ],
      achievements: [
        "Successfully manages 200+ sneaker products",
        "Processes 100+ daily transactions with 99.9% uptime",
        "Achieved 3.2% conversion rate above industry average",
        "Implemented secure payment processing with fraud detection",
        "Built scalable architecture supporting high traffic loads",
      ],
      github: "https://github.com/bhavya26050/kickverse-sneaker-studio.git",
      live: "https://techify-vl6u.vercel.app/",
      date: "2024",
      duration: "2 months",
      teamSize: "Solo Project",
    },
    {
      id: 5,
      title: "KNK Aquarium Business Website",
      subtitle: "Professional E-commerce Solution for Aquarium Business",
      description:
        "Custom-built professional website for KNK Aquarium business featuring modern design, e-commerce capabilities, and comprehensive business management tools. Delivered as a freelance project with exceptional results.",
      longDescription:
        "This freelance project involved creating a complete digital presence for KNK Aquarium, including e-commerce functionality, inventory management, customer portal, and business analytics. The solution significantly boosted the client's online presence and revenue.",
      category: "Freelance",
      status: "Production",
      featured: false,
      metrics: {
        visitors: "1,500+",
        revenue: "40%",
        success: "99.7%",
        growth: "25%",
      },
      tech: ["React", "Node.js", "Tailwind CSS", "Stripe API", "MongoDB", "Express", "JWT", "Cloudinary"],
      features: [
        "Modern Responsive Web Design",
        "E-commerce Integration with Product Catalog",
        "Secure Payment Processing with Stripe",
        "Customer Account Management System",
        "Inventory Management Dashboard",
        "Order Tracking and Management",
        "SEO Optimization for Local Search",
        "Analytics and Reporting Tools",
      ],
      achievements: [
        "1,500+ monthly visitors within 3 months of launch",
        "40% increase in business revenue post-launch",
        "99.7% Stripe payment success rate",
        "25% growth in customer base",
        "Featured as case study in local business directory",
      ],
      live: "https://knkaquarium.com",
      date: "2025",
      duration: "2 months",
      teamSize: "Solo Project",
    },
  ]

  const categories = [
    { id: "all", label: "All Projects", count: projects.length },
    { id: "AI/ML", label: "AI/ML", count: projects.filter((p) => p.category === "AI/ML").length },
    { id: "ML/Analytics", label: "ML/Analytics", count: projects.filter((p) => p.category === "ML/Analytics").length },
    { id: "AI/Health", label: "AI/Health", count: projects.filter((p) => p.category === "AI/Health").length },
    { id: "Full-Stack", label: "Full-Stack", count: projects.filter((p) => p.category === "Full-Stack").length },
    { id: "Freelance", label: "Freelance", count: projects.filter((p) => p.category === "Freelance").length },
  ]

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tech.some((tech) => tech.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
      <ParticleBackground />
      
      {/* VIBRANT Animated 3D Background Elements - HIGHLY VISIBLE */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large Gradient Orbs - VERY VISIBLE */}
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, rgba(6,182,212,0.1) 50%, transparent 100%)",
            filter: "blur(60px)",
            left: "10%",
            top: "20%",
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(168,85,247,0.1) 50%, transparent 100%)",
            filter: "blur(60px)",
            right: "10%",
            top: "40%",
          }}
          animate={{
            scale: [1, 1.4, 1],
            x: [0, -50, 0],
            y: [0, -30, 0],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute w-80 h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(236,72,153,0.35) 0%, rgba(236,72,153,0.1) 50%, transparent 100%)",
            filter: "blur(50px)",
            left: "50%",
            bottom: "20%",
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [-30, 30, -30],
            y: [0, -40, 0],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating 3D Geometric Shapes - CLEARLY VISIBLE */}
        {mounted && backgroundElements.map((element) => (
          <motion.div
            key={element.id}
            className="absolute"
            style={{
              left: `${element.left}%`,
              top: `${element.top}%`,
              width: element.size,
              height: element.size,
            }}
            initial={{ opacity: 0 }}
            animate={{
              rotateX: [0, 360],
              rotateY: [0, 360],
              rotateZ: [0, 180],
              scale: [1, 1.3, 1],
              opacity: [element.opacity, element.opacity * 1.5, element.opacity],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: element.delay,
            }}
          >
            <div 
              className="w-full h-full rounded-xl"
              style={{
                background: "linear-gradient(135deg, rgba(6,182,212,0.3), rgba(59,130,246,0.2), rgba(168,85,247,0.3))",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(6,182,212,0.4)",
                boxShadow: "0 8px 32px rgba(6,182,212,0.3), inset 0 0 20px rgba(6,182,212,0.2)",
                transformStyle: "preserve-3d",
              }}
            />
          </motion.div>
        ))}

        {/* Floating Tech Icons - VISIBLE */}
        {mounted && floatingIcons.map((item) => {
          const IconComponent = item.Icon
          return (
            <motion.div
              key={item.id}
              className="absolute"
              style={{
                left: `${item.left}%`,
                top: `${item.top}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotateZ: [0, 360],
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
            >
              <IconComponent 
                className="w-8 h-8 text-cyan-400"
                style={{
                  filter: "drop-shadow(0 0 10px rgba(6,182,212,0.6))",
                }}
              />
            </motion.div>
          )
        })}

        {/* Animated Lines connecting elements */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(6,182,212,0.5)" />
              <stop offset="50%" stopColor="rgba(59,130,246,0.5)" />
              <stop offset="100%" stopColor="rgba(168,85,247,0.5)" />
            </linearGradient>
          </defs>
          <motion.line
            x1="10%" y1="20%" x2="90%" y2="60%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            animate={{
              strokeDashoffset: [0, -100],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.line
            x1="50%" y1="10%" x2="30%" y2="80%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            animate={{
              strokeDashoffset: [0, -100],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
              delay: 1,
            }}
          />
        </svg>
      </div>

      {/* Navigation */}
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Hero Section with 3D effects */}
      <section className="pt-32 pb-20 relative overflow-hidden z-10">
        <div className=""></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <motion.h1 
              className="text-6xl md:text-7xl font-bold mb-8"
              style={{ transformStyle: "preserve-3d" }}
              animate={{
                rotateX: [0, 3, 0, -3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                My Projects
              </span>
            </motion.h1>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              A comprehensive showcase of AI/ML innovations, full-stack applications, and research implementations
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
                <Input
                  placeholder="Search projects, technologies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-900/50 border-cyan-500/20 text-white placeholder-gray-400 focus:border-cyan-400"
                />
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    whileHover={{ scale: 1.08, rotateZ: 2 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? "bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-lg shadow-cyan-500/50"
                        : "border-2 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400"
                    }`}
                  >
                    {category.label} ({category.count})
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid with 3D cards */}
      <section className="pb-20 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50, rotateX: -10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -12, 
                  scale: 1.02,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="group"
              >
                <Card className="h-full bg-gradient-to-br from-gray-900/90 via-gray-800/70 to-black hover:from-cyan-900/50 hover:via-blue-900/50 hover:to-purple-900/60 border border-cyan-500/20 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-500 overflow-hidden shadow-2xl hover:shadow-3xl hover:shadow-cyan-500/30">
                  {/* Enhanced glowing effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-blue-500/15 to-purple-500/15 blur-2xl" />
                  </div>

                  <CardHeader className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3 flex-wrap gap-2">
                        <Badge className="bg-gradient-to-r from-cyan-500/20 to-blue-600/10 text-cyan-300 border-cyan-400/30">
                          {project.category}
                        </Badge>
                        <Badge variant="outline" className="border-gray-600 text-gray-400">
                          {project.status}
                        </Badge>
                        {project.featured && (
                          <Badge className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400 border-yellow-400/30">
                            <Star className="w-3 h-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        {project.github && (
                          <Button variant="ghost" size="sm" asChild className="text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10">
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                        {project.live && (
                          <Button variant="ghost" size="sm" asChild className="text-gray-400 hover:text-blue-400 hover:bg-blue-500/10">
                            <a href={project.live} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>

                    <CardTitle className="text-2xl text-white group-hover:text-cyan-300 transition-colors mb-2">
                      {project.title}
                    </CardTitle>
                    <p className="text-blue-400 group-hover:text-cyan-300 font-medium mb-4">{project.subtitle}</p>
                  </CardHeader>

                  <CardContent className="space-y-6 relative z-10">
                    <p className="text-gray-300 leading-relaxed">{project.description}</p>

                    {/* Project Metrics */}
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <motion.div 
                          key={key} 
                          className="text-center p-3 bg-gradient-to-br from-cyan-950/30 via-blue-950/20 to-purple-950/30 rounded-lg border border-cyan-500/20 group-hover:border-cyan-400/40 transition-all duration-300"
                          whileHover={{ scale: 1.05, rotateZ: 2 }}
                        >
                          <div className="text-lg font-bold text-cyan-400">{value}</div>
                          <div className="text-xs text-gray-400 capitalize">{key.replace(/([A-Z])/g, " $1")}</div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="text-sm font-semibold text-cyan-400 mb-3">Key Features</h4>
                      <ul className="space-y-1">
                        {project.features.slice(0, 4).map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-3 mt-2 flex-shrink-0 shadow-lg shadow-cyan-400/50"></div>
                            {feature}
                          </li>
                        ))}
                        {project.features.length > 4 && (
                          <li className="text-sm text-cyan-400 font-medium">
                            +{project.features.length - 4} more features
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-semibold text-cyan-400 mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/10">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="flex items-center justify-between text-sm text-gray-400 pt-4 border-t border-cyan-500/20">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1 text-cyan-400" />
                          {project.date}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-cyan-400" />
                          {project.teamSize}
                        </div>
                      </div>
                      <div className="text-cyan-400 font-medium">{project.duration}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-300 mb-2">No projects found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden z-10">
        <div className=""></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-4xl font-bold mb-6"
              style={{ transformStyle: "preserve-3d" }}
              animate={{
                rotateY: [0, 5, 0, -5, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                Interested in Collaboration?
              </span>
            </motion.h2>
            <p className="text-xl text-gray-300 mb-12">
              Let's work together to build innovative AI solutions and cutting-edge applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.08, rotateZ: 2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 hover:from-cyan-500 hover:via-blue-500 hover:to-purple-500 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl shadow-cyan-500/30 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Start a Project
                  <TrendingUp className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.08, rotateZ: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="border-2 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400 px-8 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm transition-all duration-300"
                >
                  Learn More About Me
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
