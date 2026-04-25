import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Twitter, Youtube, Instagram, Facebook, Share2, MessageCircle, Mail } from "lucide-react";

export default function FloatingSocialBar() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleWhatsApp = () => {
    const phoneNumber = "+91-XXXXXXXXXX"; // Replace with actual WhatsApp number
    const message = "Hello! I'm interested in V-One Automation's industrial automation solutions. Can you provide more information?";
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmail = () => {
    const email = "reachvoneautomation.com";
    const subject = "Inquiry about V-One Automation Services";
    const body = "Hello,\n\nI'm interested in learning more about your industrial automation solutions.\n\nPlease provide information about:\n- PLC Programming Services\n- SCADA Systems\n- IoT Integration\n- Project Consultation\n\nThank you!";
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, '_blank');
  };

  // Commented out social media links - keeping only email and WhatsApp
  /*
  const socialLinks = [
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      url: "https://linkedin.com/company/vone-automation",
      color: "from-blue-600 to-blue-700",
      hoverColor: "hover:from-blue-500 hover:to-blue-600"
    },
    {
      icon: <Twitter className="w-5 h-5" />,
      label: "Twitter",
      url: "https://twitter.com/voneautomation",
      color: "from-sky-500 to-sky-600",
      hoverColor: "hover:from-sky-400 hover:to-sky-500"
    },
    {
      icon: <Youtube className="w-5 h-5" />,
      label: "YouTube",
      url: "https://youtube.com/@voneautomation",
      color: "from-red-600 to-red-700",
      hoverColor: "hover:from-red-500 hover:to-red-600"
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      label: "Instagram",
      url: "https://instagram.com/voneautomation",
      color: "from-pink-600 to-purple-600",
      hoverColor: "hover:from-pink-500 hover:to-purple-500"
    },
    {
      icon: <Facebook className="w-5 h-5" />,
      label: "Facebook",
      url: "https://facebook.com/voneautomation",
      color: "from-blue-700 to-blue-800",
      hoverColor: "hover:from-blue-600 hover:to-blue-700"
    }
  ];
  */

  const contactLinks = [
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "WhatsApp",
      onClick: handleWhatsApp,
      color: "from-green-600 to-green-700",
      hoverColor: "hover:from-green-500 hover:to-green-600"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      onClick: handleEmail,
      color: "from-orange-600 to-orange-700",
      hoverColor: "hover:from-orange-500 hover:to-orange-600"
    }
  ];

  // Commented out share functionality
  /*
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'V-One Automation',
        text: 'Check out V-One Automation - Industrial Intelligence and Innovation',
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };
  */

  return (
    <div className="fixed left-6 top-1/2 transform -translate-y-1/2 z-40">
      {/* Social Links */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="absolute left-14 top-0 space-y-2"
          >
            {/* Commented out social media links
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.95 }}
                                 className={`group flex items-center gap-2 bg-gradient-to-r ${social.color} ${social.hoverColor} text-white px-3 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-md border border-white/20`}
              >
                                 <div className="bg-white/20 rounded-full p-1.5 group-hover:scale-110 transition-transform duration-300">
                   {social.icon}
                 </div>
                 <span className="font-medium text-sm whitespace-nowrap">{social.label}</span>
              </motion.a>
            ))}
            */}

            {/* Contact Links - Only Email and WhatsApp */}
            {contactLinks.map((contact, index) => (
              <motion.button
                key={`contact-${index}`}
                onClick={contact.onClick}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.95 }}
                                 className={`group flex items-center gap-2 bg-gradient-to-r ${contact.color} ${contact.hoverColor} text-white px-3 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-md border border-white/20`}
              >
                                 <div className="bg-white/20 rounded-full p-1.5 group-hover:scale-110 transition-transform duration-300">
                   {contact.icon}
                 </div>
                 <span className="font-medium text-sm whitespace-nowrap">{contact.label}</span>
              </motion.button>
            ))}
            
            {/* Commented out Share Button
            <motion.button
              onClick={handleShare}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, delay: (socialLinks.length + contactLinks.length) * 0.1 }}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
                             className="group flex items-center gap-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white px-3 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-md border border-white/20"
            >
                             <div className="bg-white/20 rounded-full p-1.5 group-hover:scale-110 transition-transform duration-300">
                 <Share2 className="w-4 h-4" />
               </div>
               <span className="font-medium text-sm whitespace-nowrap">Share</span>
            </motion.button>
            */}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
                 className={`relative w-12 h-12 rounded-full shadow-2xl transition-all duration-300 ${
          isExpanded
            ? "bg-gradient-to-r from-purple-600 to-pink-600"
            : "bg-gradient-to-r from-blue-600 to-purple-600"
        } backdrop-blur-md border border-white/20`}
      >
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center w-full h-full text-white"
        >
                     <Share2 className="w-5 h-5" />
        </motion.div>
        
        {/* Pulse Effect */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
        />
      </motion.button>
    </div>
  );
}
