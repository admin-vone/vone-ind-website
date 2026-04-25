import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Play, ArrowRight, Star, Zap, Shield, TrendingUp, Globe, Users, Award, Target, Building2 } from "lucide-react";

export default function HomePage() {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const floatingElements = [
    { x: "10%", y: "20%", size: "w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24", color: "bg-blue-500/20", delay: 0 },
    { x: "80%", y: "30%", size: "w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32", color: "bg-purple-500/20", delay: 2 },
    { x: "20%", y: "70%", size: "w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24", color: "bg-green-500/20", delay: 4 },
    { x: "70%", y: "80%", size: "w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20", color: "bg-orange-500/20", delay: 6 },
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Custom FMMS  360°  Platforms",
      description: "Tailored facility management systems for optimal operational efficiency",
      color: "from-blue-500 to-cyan-500",
      gradient: "from-blue-600/20 to-cyan-600/20"
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Industrial IoT Solutions",
      description: "Secure and scalable IoT infrastructure for smart manufacturing",
      color: "from-purple-500 to-pink-500",
      gradient: "from-purple-600/20 to-pink-600/20"
    },
    {
      icon: <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Automation Service Support",
      description: "Comprehensive support and maintenance for automated systems",
      color: "from-green-500 to-emerald-500",
      gradient: "from-green-600/20 to-emerald-600/20"
    },
    {
      icon: <Star className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "IoT Integration & Analytics",
      description: "Advanced analytics and seamless IoT integration capabilities",
      color: "from-orange-500 to-red-500",
      gradient: "from-orange-600/20 to-red-600/20"
    },
    {
      icon: <Globe className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "CCTV Camera & RFID Solutions",
      description: "Advanced RFID technology for asset tracking and management",
      color: "from-indigo-500 to-purple-500",
      gradient: "from-indigo-600/20 to-purple-600/20"
    },
    {
      icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Spare Part Sourcing",
      description: "Reliable sourcing and supply chain management for critical components",
      color: "from-teal-500 to-blue-500",
      gradient: "from-teal-600/20 to-blue-600/20"
    },
      {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Hospital Management System",
      description: "Integrated hospital operations platform for patient care, billing, and resource management",
      color: "from-rose-500 to-red-500",
      gradient: "from-rose-600/20 to-red-600/20"
    },
    {
      icon: <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Energy Monitoring & Management",
      description: "Real-time energy consumption monitoring and optimization for cost and efficiency",
      color: "from-emerald-500 to-lime-500",
      gradient: "from-emerald-600/20 to-lime-600/20"
    },
    {
        icon: <Building2 className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Hotel Management & Monitoring",
        description: "Unified platform for hotel operations, room monitoring, guest experience, and centralized control",
        color: "from-yellow-500 to-amber-600",
        gradient: "from-yellow-600/20 to-amber-600/20"
    }
  ];

  // Animation variants for consistent animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <main ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Hero Section with Enhanced 3D Effects */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-32">
        {/* 3D Background with Parallax */}
        <motion.div 
          className="absolute inset-0 w-full h-full"
          style={{ scale }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="/Banner.png"
          >
            <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
          </video>
          
          {/* Enhanced 3D Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/70"></div>
          
          {/* 3D Grid Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }} />
          </div>
        </motion.div>

        {/* Enhanced Floating 3D Elements */}
        {floatingElements.map((element, index) => (
          <motion.div
            key={index}
            className={`absolute ${element.size} ${element.color} rounded-full blur-xl`}
            style={{ left: element.x, top: element.y }}
            animate={{
              y: [0, -30, 0],
              x: [0, 10, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + index * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: element.delay,
            }}
          />
        ))}

        {/* 3D Content Container - Enhanced Centering */}
        <motion.div
          style={{ y, opacity }}
          className="relative z-10 text-center text-white w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Enhanced Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-6 sm:mb-8 flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotateY: 10 }}
              className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-full px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 border border-white/20 shadow-2xl"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-400" />
              </motion.div>
              <span className="text-xs sm:text-sm md:text-base font-medium tracking-wider">Leading Industrial Automation</span>
            </motion.div>
          </motion.div>

          {/* 3D Animated Title */}
          <motion.div
            variants={itemVariants}
            className="mb-6 sm:mb-8"
          >
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 leading-tight"
              whileHover={{ scale: 1.05 }}
              style={{
                transformStyle: "preserve-3d",
                transform: isHovered 
                  ? `perspective(1000px) rotateX(${(mousePosition.y - window.innerHeight / 2) * 0.01}deg) rotateY(${(mousePosition.x - window.innerWidth / 2) * 0.01}deg)`
                  : "perspective(1000px) rotateX(0deg) rotateY(0deg)",
              }}
            >
              <motion.span
                className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                V-One
              </motion.span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent font-bold"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  textShadow: ["0 0 20px rgba(34, 211, 238, 0.3)", "0 0 40px rgba(59, 130, 246, 0.5)", "0 0 20px rgba(147, 51, 234, 0.3)"]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Automation
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Enhanced Description */}
          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Revolutionizing industrial automation with cutting-edge technology, 
              <span className="text-blue-400 font-semibold"> AI-powered solutions</span>, and 
              <span className="text-purple-400 font-semibold"> IoT integration</span> for the future of manufacturing.
            </p>
          </motion.div>

          {/* Enhanced CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            {/* <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-3 rounded-full font-semibold text-sm sm:text-base shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-2 sm:gap-3"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-white/10 backdrop-blur-md text-white px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-3 rounded-full font-semibold text-sm sm:text-base border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center gap-2 sm:gap-3"
            >
              <Play className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Watch Demo</span>
            </motion.button> */}
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section - Enhanced Centering */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 bg-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-black"
            >
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Core Services</span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Comprehensive automation solutions designed to transform your industrial operations
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-xl p-6 sm:p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 shadow-lg text-center hover:shadow-xl"
              >
                <motion.div 
                  className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300 mx-auto`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-black mb-3 sm:mb-4">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    

{/* Client Logos Section */}
<section className="py-10 sm:py-14 bg-white border-t border-gray-200">
  <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="text-center mb-8 sm:mb-10"
    >
      <motion.h2
        variants={fadeInUp}
        className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-3"
      >
        Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Clients</span>
      </motion.h2>
      <motion.p
        variants={fadeInUp}
        className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto"
      >
        Trusted by leading organizations across healthcare, hospitality, manufacturing and more.
      </motion.p>
    </motion.div>
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="relative overflow-hidden py-4"
    >
     <motion.div
  className="flex gap-20 sm:gap-16 items-center"
  animate={{ x: ["0%", "-50%"] }}
  transition={{
    duration: 20,      // change 20 → 10 or even 6
    repeat: Infinity,
    ease: "linear",
  }}
>
        {[
          "/clients/Client1.png",
          "/clients/Client3.png",
          "/clients/Client4.png",
          "/clients/Client2.png",
          "/clients/Client5.png",
          "/clients/Client6.png",
          // duplicate for seamless loop
          "/clients/Client1.png",
          "/clients/Client3.png",
          "/clients/Client4.png",
          "/clients/Client2.png",
          "/clients/Client5.png",
          "/clients/Client6.png",
        ].map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity min-w-[120px]"
          >
            <img
              src={logo}
              alt={`Client ${index + 1}`}
              className="max-h-12 sm:max-h-16 object-contain"
            />
          </div>
        ))}
      </motion.div>
    </motion.div>
  </div>
</section>

      {/* Keyframe Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.7s ease forwards;
        }
        .animate-fadeInUp.delay-200 {
          animation-delay: 0.2s;
        }
        .animate-fadeInUp.delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
      
    </main>
  );
  
}

