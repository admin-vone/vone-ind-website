import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Globe, Target, TrendingUp, Shield, Zap, Star } from "lucide-react";

export default function About() {
  const stats = [
    { icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />, number: "500+", label: "Happy Clients", color: "from-blue-500 to-cyan-500" },
    { icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />, number: "50+", label: "Awards Won", color: "from-purple-500 to-pink-500" },
    { icon: <Globe className="w-6 h-6 sm:w-8 sm:h-8" />, number: "25+", label: "Countries Served", color: "from-green-500 to-emerald-500" },
    { icon: <Target className="w-6 h-6 sm:w-8 sm:h-8" />, number: "99%", label: "Success Rate", color: "from-orange-500 to-red-500" }
  ];

  const timeline = [
    {
      year: "2018",
      title: "Company Founded",
      description: "Founded with strategic partnerships, laying the foundation for growth and innovation.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      year: "2023",
      title: "Global Strategic Partnerships",
      description: "Expanded R&D to Europe and built strong international partnerships.",
      color: "from-green-500 to-emerald-500"
    },
    {
      year: "2024",
      title: "AI Integration",
      description: "Launched advanced AI-powered automation solutions and predictive analytics.",
      color: "from-orange-500 to-red-500"
    },
    {
      year: "2025",
      title: "Incorporation & Successful Deployments",
      description: "Incorporated as V-One Automation Solutions Pvt. Ltd. with successful project deployments.",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  const values = [
    {
      icon: <Target className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Innovation",
      description: "Constantly pushing boundaries to deliver cutting-edge automation solutions",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Reliability",
      description: "Building trust through consistent, high-quality service delivery",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Collaboration",
      description: "Working closely with clients to understand and exceed their expectations",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Excellence",
      description: "Striving for excellence in every project and client interaction",
      color: "from-orange-500 to-red-500"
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
    <main className="relative min-h-screen bg-white text-black overflow-hidden">
      {/* Animated Modern Banner */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 pt-0">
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
              radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(147, 51, 234, 0.2) 0%, transparent 50%)
            `
          }}
        />

        {/* Enhanced Floating Tech Elements */}
        {[
          { x: "10%", y: "20%", size: "w-12 h-12 sm:w-16 sm:h-16", color: "bg-blue-400/30", delay: 0 },
          { x: "80%", y: "30%", size: "w-16 h-16 sm:w-20 sm:h-20", color: "bg-purple-400/20", delay: 2 },
          { x: "20%", y: "70%", size: "w-10 h-10 sm:w-14 sm:h-14", color: "bg-indigo-400/25", delay: 4 },
          { x: "70%", y: "80%", size: "w-8 h-8 sm:w-12 sm:h-12", color: "bg-slate-400/15", delay: 6 },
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
          className="relative z-10 text-center text-gray-800 container-responsive"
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
                  <Star className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.div>
              </motion.div>
              <span className="text-xs sm:text-sm md:text-base font-bold tracking-wider text-gray-700">About V-One Automation</span>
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
                Empowering Smart Automation
              </motion.span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                for Every Industry
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-center">
              V-One Automation delivers <span className="text-blue-600 font-semibold">intelligent automation solutions</span> that drive efficiency, productivity, and innovation across <span className="text-purple-600 font-semibold">industrial, commercial, hospitality, and smart infrastructure sectors</span>. From factory floors to modern buildings, we transform operations through <span className="text-indigo-600 font-semibold">connected, future-ready technology</span>.
            </p>
          </motion.div>
        </motion.div>
      </section>

      <div className="relative z-10">
        {/* Who We Are Section */}
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-r from-slate-50 via-blue-50 to-indigo-50">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="text-center mb-6 sm:mb-8 md:mb-10"
            >
              <motion.h2 
                variants={fadeInUp}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-gray-800"
              >
                Who <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">We Are</span>
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="max-w-4xl mx-auto"
            >
              <motion.div
                variants={itemVariants}
                className="rounded-2xl p-4 sm:p-6 md:p-8"
              >
                <motion.p 
                  variants={itemVariants}
                  className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed mb-4 sm:mb-6 text-center"
                >
                  <span className="font-semibold text-gray-800">V-One Automation Solutions Pvt. Ltd.</span> is a forward-thinking technology company specializing in industrial automation, control systems, and custom software development.
                </motion.p>
                
                <motion.p 
                  variants={itemVariants}
                  className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed text-center"
                >
                  Our team is passionate about solving real-world factory and plant challenges through 
                  <span className="text-blue-600 font-semibold"> customized FMMS platforms</span>, 
                  <span className="text-purple-600 font-semibold"> PLC automation services</span>, and 
                  <span className="text-indigo-600 font-semibold"> industrial IoT integration</span>. 
                   With a global presence, we deliver <span className="text-green-600 font-semibold">world-class solutions</span>, marked by speed and precision.
                </motion.p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12"
            >
              {/* Our Mission */}
              <motion.div
                variants={itemVariants}
                className="text-center"
              >
                <motion.h3 
                  variants={fadeInUp}
                  className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-gray-800"
                >
                  Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Mission</span>
                </motion.h3>
                <motion.div
                  variants={itemVariants}
                  className="rounded-2xl p-4 sm:p-6 md:p-8"
                >
                  <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed text-center">
                    To empower industries with <span className="text-blue-600 font-semibold">robust, efficient, and smart automation systems</span> that drive productivity, reduce downtime, and future-proof operations.
                  </p>
                </motion.div>
              </motion.div>

              {/* Our Vision */}
              <motion.div
                variants={itemVariants}
                className="text-center"
              >
                <motion.h3 
                  variants={fadeInUp}
                  className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-gray-800"
                >
                  Our <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Vision</span>
                </motion.h3>
                <motion.div
                  variants={itemVariants}
                  className="rounded-2xl p-4 sm:p-6 md:p-8"
                >
                  <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed text-center">
                    To be a <span className="text-purple-600 font-semibold">global leader</span> in delivering intelligent automation solutions, combining <span className="text-indigo-600 font-semibold">engineering excellence</span> with modern technology to create sustainable growth for our clients.
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        {/* <section className="section-responsive bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="container-responsive">
            <div className="grid-responsive gap-6 sm:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 sm:p-8 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover-responsive shadow-lg"
                >
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-white shadow-lg mx-auto`}>
                    {stat.icon}
                  </div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
                    {stat.number}
                  </div>
                  <div className="text-sm sm:text-base text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Timeline Section */}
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
                Our <span className="gradient-text-animated">Journey</span>
              </h2>
              <p className="body-responsive text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to industry leadership, our journey reflects innovation, growth, and an unwavering commitment to excellence.
                 </p>
              
              {/* Additional descriptive text about the Timeline Section */}
              <div className="mt-6 sm:mt-8 max-w-4xl mx-auto">
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                This timeline chronicles V-One Automation's evolution from a startup to a globally recognized industrial automation leader, built through strategic partnerships. Each milestone represents a step forward in our mission to revolutionize industrial processes with cutting-edge technology and innovative solutions.
                </p>
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed mt-3">
                 Since our foundation in 2018, we have grown into a trusted, incorporated company with successful global deployments. Our journey reflects continuous improvement, international expansion, and technological advancement. Each year brings new achievements that strengthen our position in the automation industry.   </p>
              </div>
            </motion.div>

            {/* Timeline Content - COMMENTED OUT */}
            {/* <div className="space-y-8 sm:space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex flex-col ${index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} items-center gap-6 sm:gap-8 lg:gap-12`}
                >
                  <div className="flex-1 text-center sm:text-left">
                    <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-full bg-gradient-to-r ${item.color} text-white shadow-lg`}>
                      <span className="text-sm sm:text-base font-bold">{item.year}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex-1">
                    <div className={`w-full h-32 sm:h-48 md:h-64 bg-gradient-to-r ${item.color} rounded-xl shadow-xl opacity-20`} />
                  </div>
                </motion.div>
              ))}
            </div> */}
          </div>
        </section> 

        {/* Values Section */}
        <section className="section-responsive bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="container-responsive">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-16 md:mb-20"
            >
              <h2 className="heading-responsive mb-4 sm:mb-6">
                Our <span className="gradient-text-animated">Core Values</span>
              </h2>
              <p className="body-responsive text-gray-600 max-w-3xl mx-auto">
                The principles that guide our every decision and drive our commitment to excellence.
              </p>
              
              {/* Additional descriptive text about the Values Section */}
              <div className="mt-6 sm:mt-8 max-w-4xl mx-auto">
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                  This section showcases the fundamental beliefs and principles that define V-One Automation's culture and approach to business. 
                  Each value represents a commitment to delivering exceptional service, fostering innovation, and building lasting relationships with our clients. 
                  These core values are not just words on paper - they are the foundation of every project we undertake and every decision we make.
                </p>
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed mt-3">
                  From our commitment to innovation and reliability to our focus on collaboration and excellence, these values ensure that 
                  every automation solution we deliver meets the highest standards of quality and performance. 
                  They guide our team in creating solutions that not only meet technical requirements but also exceed expectations.
                </p>
              </div>
            </motion.div>

            <div className="grid-responsive gap-6 sm:gap-8 lg:gap-10">
              {values.map((value, index) => (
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
                    className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${value.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300 mx-auto`}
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
                    {value.icon}
                  </motion.div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">
                    {value.title}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed text-center">
                    {value.description}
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
      </div>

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