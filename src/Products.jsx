import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, Shield, TrendingUp, Globe, Users, Award, Target, Zap, CheckCircle, ExternalLink, Play } from "lucide-react";

export default function Products() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const products = [
    {
      icon: <Settings className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "FMMS 360° Platforms",
      description: "Advanced facility management systems for optimal operational efficiency",
      color: "from-blue-500 to-cyan-500",
      gradient: "from-blue-600/20 to-cyan-600/20",
      hasDemo: true,
      demoUrl: "https://www.voneautomations.com",
      demoCredentials: {
        username: "demo_user",
        password: "demo12345"
      }
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "IoT Solutions",
      description: "Secure and scalable IoT infrastructure for smart manufacturing",
      color: "from-purple-500 to-pink-500",
      gradient: "from-purple-600/20 to-pink-600/20",
      hasDemo: true,
      demoUrl: "https://demo.voneautomation.com/iot",
      demoCredentials: {
        username: "iot_demo",
        password: "iot123X"
      }
    },
    {
      icon: <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "RFID Systems",
      description: "Advanced RFID technology for asset tracking and management",
      color: "from-green-500 to-emerald-500",
      gradient: "from-green-600/20 to-emerald-600/20",
      hasDemo: true,
      demoUrl: "https://demo.voneautomation.com/rfid",
      demoCredentials: {
        username: "rfid_demo",
        password: "rfid123X"
      }
    },
    {
      icon: <Globe className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Analytics Platform",
      description: "Comprehensive analytics and reporting for data-driven decisions",
      color: "from-orange-500 to-red-500",
      gradient: "from-orange-600/20 to-red-600/20"
    },
    {
      icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "SCADA Systems",
      description: "Real-time monitoring and control systems for industrial processes",
      color: "from-indigo-500 to-purple-500",
      gradient: "from-indigo-600/20 to-purple-600/20"
    },
    {
      icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "PLC Solutions",
      description: "Programmable logic controllers for precise automation control",
      color: "from-teal-500 to-blue-500",
      gradient: "from-teal-600/20 to-blue-600/20"
    }
  ];

  const benefits = [
    {
      icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "High Performance",
      description: "Optimized for maximum efficiency and reliability",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: <Target className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Scalable Solutions",
      description: "Grow with your business needs and requirements",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Secure & Reliable",
      description: "Enterprise-grade security and 99.9% uptime guarantee",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Easy Integration",
      description: "Seamless integration with existing systems and workflows",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <main className="relative min-h-screen bg-white text-black overflow-hidden">
      {/* Animated Modern Banner */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 pt-0">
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
              radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(20, 184, 166, 0.2) 0%, transparent 50%)
            `
          }}
        />

        {/* Enhanced Floating Tech Elements */}
        {[
          { x: "10%", y: "20%", size: "w-12 h-12 sm:w-16 sm:h-16", color: "bg-emerald-400/30", delay: 0 },
          { x: "80%", y: "30%", size: "w-16 h-16 sm:w-20 sm:h-20", color: "bg-teal-400/20", delay: 2 },
          { x: "20%", y: "70%", size: "w-10 h-10 sm:w-14 sm:h-14", color: "bg-cyan-400/25", delay: 4 },
          { x: "70%", y: "80%", size: "w-8 h-8 sm:w-12 sm:h-12", color: "bg-green-400/15", delay: 6 },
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
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 sm:gap-3 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 sm:px-6 sm:py-3 border border-blue-200/50 shadow-lg"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </motion.div>
              <span className="text-xs sm:text-sm md:text-base font-bold tracking-wider text-gray-700">Our Products</span>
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
                Advanced Industrial
              </motion.span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Automation Solutions
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-center">
              Discover our comprehensive range of <span className="text-blue-600 font-semibold">cutting-edge automation products</span> designed to revolutionize industrial operations. From <span className="text-purple-600 font-semibold">FMMS platforms</span> to <span className="text-indigo-600 font-semibold">IoT solutions</span>, we deliver technology that drives efficiency and innovation.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Products Section */}
      <section id="products-section" className="section-responsive bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="heading-responsive mb-4 sm:mb-6">
              Our <span className="gradient-text-animated">Product Portfolio</span>
            </h2>
            <p className="body-responsive text-gray-600 max-w-3xl mx-auto">
              Comprehensive automation solutions designed to transform your industrial operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {products.map((product, index) => (
              <motion.div
                key={index}
                id={index === 0 ? "fmms-section" : index === 1 ? "iot-section" : index === 2 ? "rfid-section" : index === 3 ? "analytics-section" : `product-${index + 1}-section`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-xl p-6 sm:p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover-responsive shadow-lg text-center"
              >
                <motion.div 
                  className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${product.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300 mx-auto`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                >
                  {product.icon}
                </motion.div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">
                  {product.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed text-center mb-4">
                  {product.description}
                </p>
                
                {/* Demo Button for FMMS Platform */}
                {product.hasDemo && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      // Store credentials and demo URL in localStorage
                      localStorage.setItem('demoCredentials', JSON.stringify(product.demoCredentials));
                      localStorage.setItem('demoProduct', product.title);
                      localStorage.setItem('demoUrl', product.demoUrl);
                      // Open demo login page in new tab
                      window.open('/demo', '_blank');
                    }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Play className="w-4 h-4" />
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-responsive">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="heading-responsive mb-4 sm:mb-6">
              Why Choose <span className="gradient-text-animated">Our Products</span>
            </h2>
            <p className="body-responsive text-gray-600 max-w-3xl mx-auto">
              Experience the transformative benefits of industrial automation with our proven solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-xl p-6 sm:p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover-responsive shadow-lg text-center"
              >
                <motion.div 
                  className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${benefit.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300 mx-auto`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed text-center">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="section-responsive">
        <div className="container-responsive text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-responsive mb-4 sm:mb-6">
              Ready to <span className="gradient-text-animated">Transform</span> Your Operations?
            </h2>
            <p className="body-responsive text-gray-600 max-w-3xl mx-auto mb-8 sm:mb-12">
              Join hundreds of companies that have revolutionized their industrial processes 
              with V-One Automation's cutting-edge solutions.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-responsive-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section> */}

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