import React, { useState } from "react";
import { motion } from "framer-motion";
import { Newspaper, Calendar, User, ArrowRight, Tag, Globe, TrendingUp, Award } from "lucide-react";

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All News", icon: <Newspaper className="w-4 h-4" /> },
    { id: "automation", name: "Automation", icon: <TrendingUp className="w-4 h-4" /> },
    { id: "technology", name: "Technology", icon: <Globe className="w-4 h-4" /> },
    { id: "industry", name: "Industry", icon: <Award className="w-4 h-4" /> }
  ];

  const newsArticles = [
    {
      id: 1,
      title: "V-One Automation Launches New IoT Platform",
      excerpt: "Revolutionary IoT platform designed to transform industrial automation with real-time monitoring and predictive analytics.",
      category: "automation",
      author: "V-One Team",
      date: "March 15, 2025",
      readTime: "5 min read",
      image: "/news-1.jpg",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "AI-Powered Automation Solutions Gain Traction",
      excerpt: "Manufacturing companies worldwide are adopting AI-driven automation solutions to improve efficiency and reduce costs.",
      category: "technology",
      author: "Tech Insights",
      date: "March 12, 2025",
      readTime: "4 min read",
      image: "/news-2.jpg",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "Industrial 4.0: The Future of Manufacturing",
      excerpt: "How Industry 4.0 technologies are reshaping the manufacturing landscape and creating new opportunities for automation.",
      category: "industry",
      author: "Industry Expert",
      date: "March 10, 2025",
      readTime: "6 min read",
      image: "/news-3.jpg",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      title: "RFID Technology Revolutionizes Asset Tracking",
      excerpt: "Advanced RFID solutions are providing unprecedented visibility into asset management and supply chain operations.",
      category: "automation",
      author: "Automation Weekly",
      date: "March 8, 2025",
      readTime: "3 min read",
      image: "/news-4.jpg",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "Sustainable Automation: Green Manufacturing",
      excerpt: "How automation technologies are helping manufacturers reduce their environmental impact and achieve sustainability goals.",
      category: "industry",
      author: "Green Tech",
      date: "March 5, 2025",
      readTime: "7 min read",
      image: "/news-5.jpg",
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      title: "SCADA Systems: The Backbone of Modern Industry",
      excerpt: "Understanding the critical role of SCADA systems in modern industrial automation and process control.",
      category: "technology",
      author: "Control Systems",
      date: "March 3, 2025",
      readTime: "5 min read",
      image: "/news-6.jpg",
      color: "from-teal-500 to-blue-500"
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

  const filteredArticles = selectedCategory === "all" 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  return (
    <main className="relative min-h-screen bg-white text-black overflow-hidden">
      {/* Animated Modern Banner */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 pt-0">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)
            `
          }}
        />

        {/* Enhanced Floating Tech Elements */}
        {[
          { x: "10%", y: "20%", size: "w-12 h-12 sm:w-16 sm:h-16", color: "bg-cyan-400/30", delay: 0 },
          { x: "80%", y: "30%", size: "w-16 h-16 sm:w-20 sm:h-20", color: "bg-blue-400/20", delay: 2 },
          { x: "20%", y: "70%", size: "w-10 h-10 sm:w-14 sm:h-14", color: "bg-indigo-400/25", delay: 4 },
          { x: "70%", y: "80%", size: "w-8 h-8 sm:w-12 sm:h-12", color: "bg-sky-400/15", delay: 6 },
        ].map((element, index) => (
          <motion.div
            key={index}
            className={`absolute ${element.size} ${element.color} rounded-full blur-sm`}
            style={{ left: element.x, top: element.y }}
            animate={{
              y: [0, -20, 0],
              x: [0, 5, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6 + index * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: element.delay,
            }}
          />
        ))}

        {/* Content Container */}
        <motion.div
          className="relative z-10 text-center text-gray-800 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-6 sm:mb-8"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotateY: 10, rotateX: 5 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 sm:gap-3 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 sm:px-6 sm:py-3 border border-cyan-200/50 shadow-lg"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{
                  transformStyle: "preserve-3d"
                }}
              >
                <motion.div
                  animate={{ 
                    color: ["#3B82F6", "#8B5CF6", "#EF4444", "#10B981", "#F59E0B", "#3B82F6"]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                >
                  <Newspaper className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.div>
              </motion.div>
              <motion.span 
                className="text-xs sm:text-sm md:text-base font-bold tracking-wider text-gray-700"
                whileHover={{ scale: 1.02 }}
                style={{
                  transformStyle: "preserve-3d"
                }}
              >
                Latest News & Updates
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.div
            variants={itemVariants}
            className="mb-6 sm:mb-8"
          >
            <motion.h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 leading-tight"
              whileHover={{ scale: 1.05 }}
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <motion.span
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Stay Updated with
              </motion.span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Industry Insights
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-center">
              Discover the latest <span className="text-blue-600 font-semibold">automation trends</span> and <span className="text-purple-600 font-semibold">industry insights</span> that shape the future of manufacturing. Stay informed with cutting-edge <span className="text-indigo-600 font-semibold">technology updates</span> and expert analysis.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Category Filter Section */}
      <section className="section-responsive bg-white">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
              Browse by <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Category</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 ${
                    selectedCategory === category.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                      : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                  }`}
                >
                  {category.icon}
                  <span>{category.name}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* News Articles Section */}
      <section className="section-responsive">
        <div className="container-responsive">
          <div className="grid-responsive gap-6 sm:gap-8 lg:gap-10">
            {filteredArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover-responsive shadow-lg overflow-hidden"
              >
                {/* Article Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <div className={`w-full h-full bg-gradient-to-r ${article.color} opacity-80`} />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white">
                      <Tag className="w-3 h-3" />
                      {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Article Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {article.title}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6">
                    {article.excerpt}
                  </p>

                  {/* Article Meta */}
                  {/* <div className="flex items-center justify-between text-sm text-gray-500 mb-4 sm:mb-6">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <span>{article.readTime}</span>
                  </div> */}

                  {/* Read More Button */}
                  {/* <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm sm:text-base hover:text-blue-700 transition-colors duration-300"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button> */}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12 sm:mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              Load More Articles
            </motion.button>
          </motion.div> */}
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