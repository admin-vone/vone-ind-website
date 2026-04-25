import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, ExternalLink } from "lucide-react";

export default function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const products = [
    {
      id: 1,
      title: "Custom FMMS Platform",
      description: "Tailored facility management systems for optimal operational efficiency",
      image: "/src/assets/Products.png",
      category: "Platform",
      features: ["Real-time Monitoring", "Predictive Analytics", "Custom Dashboards"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Industrial IoT Solutions",
      description: "Secure and scalable IoT infrastructure for smart manufacturing",
      image: "/src/assets/IOT.png",
      category: "IoT",
      features: ["Sensor Integration", "Data Analytics", "Remote Monitoring"],
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "RFID Solutions",
      description: "Advanced RFID technology for asset tracking and management",
      image: "/src/assets/SParts.png",
      category: "RFID",
      features: ["Asset Tracking", "Inventory Management", "Real-time Updates"],
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      title: "Automation Service Support",
      description: "Comprehensive support and maintenance for automated systems",
      image: "/src/assets/KPi.png",
      category: "Support",
      features: ["24/7 Support", "Preventive Maintenance", "Expert Consultation"],
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "IoT Integration & Analytics",
      description: "Advanced analytics and seamless IoT integration capabilities",
      image: "/src/assets/AI.png",
      category: "Analytics",
      features: ["Machine Learning", "Data Visualization", "Custom Reports"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      title: "Spare Part Sourcing",
      description: "Reliable sourcing and supply chain management for critical components",
      image: "/src/assets/360.png",
      category: "Sourcing",
      features: ["Global Network", "Quality Assurance", "Fast Delivery"],
      color: "from-teal-500 to-blue-500"
    }
  ];

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 45 : -45,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      if (newDirection > 0) {
        return prevIndex === products.length - 1 ? 0 : prevIndex + 1;
      } else {
        return prevIndex === 0 ? products.length - 1 : prevIndex - 1;
      }
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, #3b82f6 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%)`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Products</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover our cutting-edge solutions designed to revolutionize industrial operations
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative h-[600px] max-w-6xl mx-auto">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 },
                rotateY: { duration: 0.2 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <div className="relative h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${products[currentIndex].color} rounded-3xl overflow-hidden`}>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `radial-gradient(circle at 30% 70%, white 0%, transparent 50%)`,
                    }} />
                  </div>
                  
                  <div className="relative z-10 h-full flex flex-col lg:flex-row items-center p-8 lg:p-12">
                    {/* Content */}
                    <div className="flex-1 text-white mb-8 lg:mb-0 lg:pr-8">
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      >
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 mb-6">
                          <span className="text-sm font-medium">{products[currentIndex].category}</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-4">
                          {products[currentIndex].title}
                        </h3>
                        <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                          {products[currentIndex].description}
                        </p>
                        
                        {/* Features */}
                        <div className="space-y-3 mb-8">
                          {products[currentIndex].features.map((feature, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                              className="flex items-center gap-3"
                            >
                              <div className="w-2 h-2 bg-white rounded-full" />
                              <span className="text-gray-200">{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                        
                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full font-medium hover:bg-white/30 transition-all duration-300"
                          >
                            <Play className="w-4 h-4" />
                            Watch Demo
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-all duration-300"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Learn More
                          </motion.button>
                        </div>
                      </motion.div>
                    </div>
                    
                    {/* Image */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="flex-1 flex justify-center lg:justify-end"
                    >
                      <div className="relative">
                        <img
                          src={products[currentIndex].image}
                          alt={products[currentIndex].title}
                          className="w-64 h-64 lg:w-80 lg:h-80 object-contain drop-shadow-2xl"
                        />
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-3xl" />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(-1)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(1)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {products.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-gradient-to-r from-blue-400 to-purple-400"
                  : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
