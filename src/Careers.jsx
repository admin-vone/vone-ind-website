import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Globe, Target, TrendingUp, Shield, Zap, Star, CheckCircle, MapPin, Clock, DollarSign, Settings } from "lucide-react";

export default function Careers() {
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

  const jobOpenings = [
    {
      title: "Senior Automation Engineer",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "5+ years",
      icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "IoT Solutions Architect",
      location: "Singapore",
      type: "Full-time",
      experience: "7+ years",
      icon: <Globe className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "PLC Programmer",
      location: "Mumbai, India",
      type: "Full-time",
      experience: "3+ years",
      icon: <Settings className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "SCADA Specialist",
      location: "Chennai, India",
      type: "Full-time",
      experience: "4+ years",
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "RFID Systems Engineer",
      location: "Delhi, India",
      type: "Full-time",
      experience: "3+ years",
      icon: <Target className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Automation Consultant",
      location: "Remote",
      type: "Contract",
      experience: "8+ years",
      icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
      color: "from-teal-500 to-blue-500"
    }
  ];

  const benefits = [
    {
      icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Competitive Salary",
      description: "Attractive compensation packages with performance bonuses",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Health Benefits",
      description: "Comprehensive health insurance and wellness programs",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Globe className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Global Opportunities",
      description: "Work with international clients and travel opportunities",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Career Growth",
      description: "Continuous learning and professional development",
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <main className="relative min-h-screen bg-white text-black overflow-hidden">
      {/* Animated Modern Banner */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-blue-100 pt-0">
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
              radial-gradient(circle at 20% 20%, rgba(34, 197, 94, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)
            `
          }}
        />

        {/* Enhanced Floating Tech Elements */}
        {[
          { x: "10%", y: "20%", size: "w-12 h-12 sm:w-16 sm:h-16", color: "bg-green-400/30", delay: 0 },
          { x: "80%", y: "30%", size: "w-16 h-16 sm:w-20 sm:h-20", color: "bg-emerald-400/20", delay: 2 },
          { x: "20%", y: "70%", size: "w-10 h-10 sm:w-14 sm:h-14", color: "bg-blue-400/25", delay: 4 },
          { x: "70%", y: "80%", size: "w-8 h-8 sm:w-12 sm:h-12", color: "bg-cyan-400/15", delay: 6 },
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
              className="inline-flex items-center gap-2 sm:gap-3 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 sm:px-6 sm:py-3 border border-green-200/50 shadow-lg"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
              </motion.div>
              <span className="text-xs sm:text-sm md:text-base font-bold tracking-wider text-gray-700">Join Our Team</span>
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
                className="bg-gradient-to-r from-green-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Grow Your Career
              </motion.span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-green-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                With Innovation
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-center">
              Discover exciting opportunities to advance your career in <span className="text-green-600 font-semibold">automation technology</span>. Join a team that values <span className="text-blue-600 font-semibold">innovation, growth, and excellence</span> in every project we undertake.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Vision Statement */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-xs text-gray-600 font-medium">
              Keep On Your Vision. Shape Tomorrow's Technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Job Openings Section */}
      {/* <section className="section-responsive bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="heading-responsive mb-4 sm:mb-6">
              Current <span className="gradient-text-animated">Job Openings</span>
            </h2>
            <p className="body-responsive text-gray-600 max-w-3xl mx-auto">
              Explore exciting opportunities to join our team of automation professionals
            </p>
          </motion.div>

          <div className="grid-responsive gap-6 sm:gap-8 lg:gap-10">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-xl p-6 sm:p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover-responsive shadow-lg"
              >
                <div className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${job.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  {job.icon}
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {job.title}
                </h3>
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{job.type}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.experience} experience</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold text-sm sm:text-base shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                >
                  Apply Now
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Benefits Section */}
      {/* <section className="section-responsive">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="heading-responsive mb-4 sm:mb-6">
              Why Work <span className="gradient-text-animated">With Us</span>
            </h2>
            <p className="body-responsive text-gray-600 max-w-3xl mx-auto">
              Experience the benefits of being part of a forward-thinking automation company
            </p>
          </motion.div>

          <div className="grid-responsive-2 gap-6 sm:gap-8 lg:gap-10">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white rounded-xl p-6 sm:p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover-responsive shadow-lg"
              >
                <div className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${benefit.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  {benefit.icon}
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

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
              Ready to <span className="gradient-text-animated">Join</span> Our Team?
            </h2>
            <p className="body-responsive text-gray-600 max-w-3xl mx-auto mb-8 sm:mb-12">
              Don't see a position that matches your skills? Send us your resume and we'll 
              keep you in mind for future opportunities.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-responsive-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              Send Resume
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
