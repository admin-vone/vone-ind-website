import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Users, Award, Globe, Target, MessageCircle } from "lucide-react";
import Chatbot from './components/Chatbot';

export default function Contact() {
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

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPhoneNumbers, setShowPhoneNumbers] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  const togglePhoneNumbers = () => {
    setShowPhoneNumbers(!showPhoneNumbers);
  };

  const handleWhatsApp = () => {
    const phoneNumber = "+91-9342077272"; // Primary WhatsApp number
    const trackingNumber = "+91-9342087272"; // Secondary number for tracking
    const timestamp = new Date().toLocaleString('en-IN');
    const userAgent = navigator.userAgent;
    const pageUrl = window.location.href;
    const sessionId = Math.random().toString(36).substring(2, 15);
    
    const message = `Hello! I'm interested in V-One Automation's industrial automation solutions. Can you provide more information about your services?

📊 *Message Tracking Details:*
• Time: ${timestamp}
• Source: Website Contact Page
• Page: ${pageUrl}
• Device: ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
• Session ID: ${sessionId}`;

    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Send tracking message to secondary number
    const trackingMessage = `🔔 *New Website Inquiry*
    
📞 *Primary Contact:* ${phoneNumber}
⏰ *Time:* ${timestamp}
🌐 *Source:* Website Contact Page
📱 *Device:* ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
📄 *Page:* ${pageUrl}
🆔 *Session ID:* ${sessionId}

*User clicked WhatsApp button from contact page*`;

    const trackingUrl = `https://wa.me/${trackingNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(trackingMessage)}`;
    
    // Open tracking message in new tab after a short delay
    setTimeout(() => {
      window.open(trackingUrl, '_blank');
    }, 1000);
  };

  

  const handleEmail = () => {
    const email = "reach@voneautomation.com";
    const trackingNumber = "+91-9342087272"; // Secondary number for tracking
    const subject = "Inquiry about V-One Automation Services";
    const timestamp = new Date().toLocaleString('en-IN');
    const userAgent = navigator.userAgent;
    const pageUrl = window.location.href;
    const sessionId = Math.random().toString(36).substring(2, 15);
    
    const body = `Hello,

I'm interested in learning more about your industrial automation solutions.

Please provide information about:
- FMMS plotform
- IoT Integration
- Project Consultation
- PLC Programming Services
- SCADA Systems

📊 Tracking Details:
• Time: ${timestamp}
• Session ID: ${sessionId}
• Device: ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}

Thank you!`;
    
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, '_blank');
    
    // Send tracking message to secondary number
    const trackingMessage = `📧 *New Email Inquiry*
    
📧 *Email:* ${email}
⏰ *Time:* ${timestamp}
🌐 *Source:* Website Contact Page
📱 *Device:* ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
📄 *Page:* ${pageUrl}
🆔 *Session ID:* ${sessionId}

*User clicked Email button from contact page*`;

    const trackingUrl = `https://wa.me/${trackingNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(trackingMessage)}`;
    
    // Open tracking message after a short delay
    setTimeout(() => {
      window.open(trackingUrl, '_blank');
    }, 1000);
  };

  const handleWhatsAppGroup = () => {
    const trackingNumber = "+91-9342087272"; // Secondary number for tracking
    const groupLink = "https://chat.whatsapp.com/YOUR_GROUP_INVITE_CODE"; // Replace with your actual group link
    const timestamp = new Date().toLocaleString('en-IN');
    const userAgent = navigator.userAgent;
    const pageUrl = window.location.href;
    const sessionId = Math.random().toString(36).substring(2, 15);
    
    // Open group link
    window.open(groupLink, '_blank');
    
    // Send tracking message to secondary number
    const trackingMessage = `👥 *New Group Join Attempt*
    
🔗 *Group Link:* ${groupLink}
⏰ *Time:* ${timestamp}
🌐 *Source:* Website Contact Page
📱 *Device:* ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
📄 *Page:* ${pageUrl}
🆔 *Session ID:* ${sessionId}

*User clicked Join Group button from contact page*`;

    const trackingUrl = `https://wa.me/${trackingNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(trackingMessage)}`;
    
    // Open tracking message after a short delay
    setTimeout(() => {
      window.open(trackingUrl, '_blank');
    }, 1000);
  };

  const handleGoogleLocation = () => {
    const trackingNumber = "+91-9342087272"; // Secondary number for tracking
    const locationLink = "https://maps.app.goo.gl/QyRSbxsvTpGWM2Hc8?g_st=aw"; // Google Maps location
    const timestamp = new Date().toLocaleString('en-IN');
    const userAgent = navigator.userAgent;
    const pageUrl = window.location.href;
    const sessionId = Math.random().toString(36).substring(2, 15);
    
    // Open Google Maps location
    window.open(locationLink, '_blank');
    
    // Send tracking message to secondary number
    const trackingMessage = `📍 *New Location View*
    
📍 *Location:* V-ONE AUTOMATION SOLUTIONS PVT LTD
🔗 *Map Link:* ${locationLink}
⏰ *Time:* ${timestamp}
🌐 *Source:* Website Contact Page
📱 *Device:* ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
📄 *Page:* ${pageUrl}
🆔 *Session ID:* ${sessionId}

*User clicked Location button from contact page*`;

    const trackingUrl = `https://wa.me/${trackingNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(trackingMessage)}`;
    
    // Open tracking message after a short delay
    setTimeout(() => {
      window.open(trackingUrl, '_blank');
    }, 1000);
  };

  const handleAddressClick = () => {
    const trackingNumber = "+91-9342087272"; // Secondary number for tracking
    const locationLink = "https://maps.app.goo.gl/QyRSbxsvTpGWM2Hc8?g_st=aw"; // Google Maps location
    const timestamp = new Date().toLocaleString('en-IN');
    const userAgent = navigator.userAgent;
    const pageUrl = window.location.href;
    const sessionId = Math.random().toString(36).substring(2, 15);
    
    // Open Google Maps location
    window.open(locationLink, '_blank');
    
    // Send tracking message to secondary number
    const trackingMessage = `📍 *Address Container Clicked*
    
📍 *Location:* V-ONE AUTOMATION SOLUTIONS PVT LTD
🔗 *Map Link:* ${locationLink}
⏰ *Time:* ${timestamp}
🌐 *Source:* Address Container Icon
📱 *Device:* ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
📄 *Page:* ${pageUrl}
🆔 *Session ID:* ${sessionId}

*User clicked Address container icon*`;

    const trackingUrl = `https://wa.me/${trackingNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(trackingMessage)}`;
    
    // Open tracking message after a short delay
    setTimeout(() => {
      window.open(trackingUrl, '_blank');
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Email",
      values: ["reach@voneautomation.com", "admin@voneautomation.com"],
      color: "from-blue-500 to-cyan-500",
      clickable: false,
      type: "email"
    },
    {
      icon: <Phone className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Phone",
      values: showPhoneNumbers 
        ? ["+91-9342077272", "+91-9342087272"]
        : ["+91-93 ** ** ** 72", "+91-93 ** ** ** 72"],
      color: "from-green-500 to-emerald-500",
      clickable: true,
      onClick: togglePhoneNumbers,
      actionText: showPhoneNumbers ? "Click to Hide" : "Click to Reveal"
    },
    {
      icon: <MapPin className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Address",
      values: [
        "V-ONE AUTOMATION SOLUTIONS PVT LTD",
        "Balaji Tower,",
        "Ramakrishna Road,",
        "Seerangapalayam,",
        "Salem - 636007",
        "Tamil Nadu, India"
      ],
      color: "from-purple-500 to-pink-500",
      onClick: handleAddressClick,
      clickable: false
    },
    {
      icon: <Clock className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Business Hours",
      values: ["Mon-Fri: 9AM-6PM"],
      color: "from-orange-500 to-red-500",
      clickable: false
    }
  ];

  return (
    <main className="relative min-h-screen bg-white text-black overflow-hidden">
      {/* Animated Modern Banner */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100 pt-0">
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
              radial-gradient(circle at 20% 20%, rgba(71, 85, 105, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(100, 116, 139, 0.2) 0%, transparent 50%)
            `
          }}
        />

        {/* Enhanced Floating Tech Elements */}
        {[
          { x: "10%", y: "20%", size: "w-12 h-12 sm:w-16 sm:h-16", color: "bg-slate-400/30", delay: 0 },
          { x: "80%", y: "30%", size: "w-16 h-16 sm:w-20 sm:h-20", color: "bg-gray-400/20", delay: 2 },
          { x: "20%", y: "70%", size: "w-10 h-10 sm:w-14 sm:h-14", color: "bg-zinc-400/25", delay: 4 },
          { x: "70%", y: "80%", size: "w-8 h-8 sm:w-12 sm:h-12", color: "bg-neutral-400/15", delay: 6 },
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
              className="inline-flex items-center gap-2 sm:gap-3 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 sm:px-6 sm:py-3 border border-slate-200/50 shadow-lg"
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
                    color: ["#475569", "#64748B", "#94A3B8", "#CBD5E1", "#E2E8F0", "#475569"]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.div>
              </motion.div>
              <motion.span 
                className="text-xs sm:text-sm md:text-base font-bold tracking-wider text-gray-700"
                whileHover={{ scale: 1.02 }}
                style={{
                  transformStyle: "preserve-3d"
                }}
              >
                Get In Touch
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
                className="bg-gradient-to-r from-slate-600 via-gray-600 to-zinc-600 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Let's Connect
              </motion.span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-slate-600 via-gray-600 to-zinc-600 bg-clip-text text-transparent text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Today
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-center">
              Ready to transform your operations? Get in touch with our team of <span className="text-slate-600 font-semibold">automation experts</span> and discover how we can <span className="text-gray-600 font-semibold">revolutionize your business</span>.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Get In <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Reach out to us for any inquiries about our automation solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={info.clickable ? info.onClick : undefined}
                className={`group bg-white rounded-xl p-6 sm:p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 shadow-lg text-center ${info.clickable ? 'cursor-pointer hover:shadow-xl' : 'hover:shadow-xl'} ${info.title === "Email" ? 'px-4 sm:px-6' : ''}`}
              >
                <div className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl bg-gradient-to-r ${info.color} flex items-center justify-center text-white shadow-lg mx-auto group-hover:shadow-xl transition-all duration-300 ${info.clickable ? 'hover:scale-110' : ''}`}>
                  {info.icon}
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {info.title}
                </h3>
                <div className="text-sm sm:text-base md:text-2g text-gray-600">
                  {info.values.map((value, idx) => (
                    <p key={idx} className={`${idx > 0 ? "mt-1" : ""} ${info.title === "Email" ? "text-left overflow-hidden block" : info.title === "Address" ? "text-left" : "text-center"} ${info.title === "Address" ? (idx === 0 ? "font-bold text-gray-800" : idx === 1 ? "text-gray-700" : "text-gray-600") : ""} ${info.title === "Phone" ? "font-mono tracking-wider" : ""}`}>
                      {info.type === "email" ? (
                        <a
                          href={`mailto:${value}`}
                          className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(`mailto:${value}`, '_blank');
                          }}
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </p>
                  ))}
                  {info.title === "Address" && (
                    <div className="mt-2 pt-2 border-t border-gray-200">
                      <p className="text-xs text-gray-500 italic">
                       {/* Click to open in Google Maps */}
                      </p>
                    </div>
                  )}
                  {info.clickable && info.type === "email" && (
                    <p className="text-xs text-gray-500 mt-2 italic">
                      Click to compose email
                    </p>
                  )}
                  {info.clickable && info.type !== "email" && info.title !== "Address" && info.title === "Phone" && (
                    <p className="text-xs text-gray-500 mt-2 italic font-medium">
                      {info.actionText}
                    </p>
                  )}
                  {info.clickable && info.type !== "email" && info.title !== "Address" && info.title !== "Phone" && (
                    <p className="text-xs text-gray-500 mt-2 italic">
                      Click to open in Google Maps
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 sm:mb-8">
                Send Us a <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Message</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10">
                Fill out the form below and our team will get back to you within 24 hours. 
                We're here to help you find the perfect automation solution for your needs.
              </p>
              
              <div className="space-y-6 sm:space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white shadow-lg">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Quick Response</h3>
                    <p className="text-gray-600">We'll get back to you within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white shadow-lg">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Expert Team</h3>
                    <p className="text-gray-600">Connect with our automation specialists</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white shadow-lg">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Free Consultation</h3>
                    <p className="text-gray-600">Get expert advice at no cost</p>
                  </div>
                </div>

                {/* WhatsApp, Email, and Group Buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <motion.button
                    onClick={handleWhatsApp}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp</span>
                  </motion.button>

                  <motion.button
                    onClick={handleEmail}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-500 hover:to-orange-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Email</span>
                  </motion.button>

                  <motion.button
                    onClick={handleWhatsAppGroup}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Users className="w-5 h-5" />
                    <span>Join Group</span>
                  </motion.button>

                  <motion.button
                    onClick={handleGoogleLocation}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>Location</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-900 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your company name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your automation needs..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  <span>{isSubmitted ? "Message Sent!" : "Send Message"}</span>
                  {isSubmitted && <CheckCircle className="w-5 h-5" />}
                </motion.button>
              </form>
            </motion.div>
          </div>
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
      
      {/* AI Chatbot */}
      <Chatbot />
      </main>
    );
}