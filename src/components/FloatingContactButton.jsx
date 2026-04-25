import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, Mail, MapPin } from "lucide-react";

export default function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handlePhoneCall = () => {
    //const phoneNumber = "+91-9342077272";
    const trackingNumber = "+91-9342087272";
    const timestamp = new Date().toLocaleString('en-IN');
    const userAgent = navigator.userAgent;
    const pageUrl = window.location.href;
    const sessionId = Math.random().toString(36).substring(2, 15);
    
    // Open primary call
    window.open(`tel:${phoneNumber}`, '_blank');
    
    // Send tracking message to secondary number
    const trackingMessage = `📞 *New Call Inquiry*
    
📞 *Primary Contact:* ${phoneNumber}
⏰ *Time:* ${timestamp}
🌐 *Source:* Floating Contact Button
📱 *Device:* ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
📄 *Page:* ${pageUrl}
🆔 *Session ID:* ${sessionId}

*User clicked Call button from floating contact*`;

    const trackingUrl = `https://wa.me/${trackingNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(trackingMessage)}`;
    
    // Open tracking message after a short delay
    setTimeout(() => {
      window.open(trackingUrl, '_blank');
    }, 1000);
  };

  const contactOptions = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Call Us",
      action: handlePhoneCall,
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      action: () => window.open("mailto:reach@voneautomation.com"),
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      action: () => window.open("https://maps.app.goo.gl/QyRSbxsvTpGWM2Hc8?g_st=aw"),
      //action: () => window.open("https://maps.google.com"),
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Contact Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-16 right-0 space-y-3"
          >
            {contactOptions.map((option, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={option.action}
                className={`group flex items-center gap-3 bg-gradient-to-r ${option.color} text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
              >
                <div className="bg-white/20 rounded-full p-2">
                  {option.icon}
                </div>
                <span className="font-medium whitespace-nowrap">{option.label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`relative w-20 h-20 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen
            ? "bg-gradient-to-r from-orange-500 to-red-500"
            : "bg-gradient-to-r from-green-600 to-emerald-600"
        }`}
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center w-full h-full text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </motion.div>
        
        {/* Pulse Effect */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-green-600 to-emerald-600"
        />
      </motion.button>
    </div>
  );
} 
