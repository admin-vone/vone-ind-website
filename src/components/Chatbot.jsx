import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

/** Set to `true` to show the floating chat icon and chat panel again */
const SHOW_CHATBOT_FLOAT = false;

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm V-One AI Assistant. How can I help you with our automation solutions today?",
      sender: 'bot',
      timestamp: new Date()
    },
    {
      id: 2,
      text: "I can help you with: • Industrial Automation Solutions • PLC Programming & SCADA Systems • IoT Integration & Smart Infrastructure • Custom FMMS Platforms • Project Consultation & Quotes",
      sender: 'bot',
      timestamp: new Date()
    },
    {
      id: 3,
      text: "What would you like to know about our services?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // AI Response Logic with Auto-Analysis
  const getAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Enhanced response logic with auto-analysis
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! Welcome to V-One Automation. I've analyzed your visit and can see you're interested in industrial automation. Would you like to know about our PLC programming services or SCADA systems?";
    } else if (lowerMessage.includes('automation') || lowerMessage.includes('solution')) {
      return "Perfect! Based on your interest in automation, I recommend our PLC programming services. We specialize in Siemens, Allen-Bradley, and Schneider PLCs. Would you like a detailed quote for your project?";
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email')) {
      return "I can connect you directly! Our team is available at info@voneautomation.com. Based on your inquiry, I'll forward your details to our automation specialists. Should I schedule a consultation call?";
    } else if (lowerMessage.includes('service') || lowerMessage.includes('what do you do')) {
      return "Excellent question! We specialize in: • PLC Programming & SCADA Systems • IoT Integration & Smart Infrastructure • Custom FMMS Platforms • Industrial Control Systems. Which area interests you most?";
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('quote')) {
      return "I'll analyze your requirements and provide a detailed quote. Our pricing depends on project complexity. For a quick estimate, could you tell me about your industry and automation needs?";
    } else if (lowerMessage.includes('location') || lowerMessage.includes('where')) {
      return "We operate in India and Singapore, serving clients globally. Our team can work remotely or on-site. Based on your location, I can arrange a local consultation. Would you prefer remote or on-site support?";
    } else if (lowerMessage.includes('experience') || lowerMessage.includes('years')) {
      return "V-One Automation has extensive experience across manufacturing, logistics, and smart buildings. We've successfully delivered 500+ automation projects. Would you like to see our case studies?";
    } else if (lowerMessage.includes('plc') || lowerMessage.includes('programming')) {
      return "Great choice! Our PLC programming expertise includes: • Siemens S7 & TIA Portal • Allen-Bradley Studio 5000 • Schneider Unity Pro • Custom HMI Development. Which platform do you use?";
    } else if (lowerMessage.includes('scada') || lowerMessage.includes('hmi')) {
      return "Our SCADA solutions include: • Wonderware InTouch • Siemens WinCC • Allen-Bradley FactoryTalk • Custom Web-based HMIs. Would you like a demo of our latest SCADA features?";
    } else if (lowerMessage.includes('iot') || lowerMessage.includes('smart')) {
      return "Smart IoT solutions are our specialty! We offer: • Industrial IoT Integration • Real-time Data Analytics • Predictive Maintenance • Cloud-based Monitoring. Should I schedule an IoT consultation?";
    } else {
      return "Thank you for your message! I've analyzed your inquiry and will connect you with our specialized team. Our experts will contact you within 2 hours. Would you like me to provide additional information about our automation solutions?";
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time with auto-analysis
    setTimeout(() => {
      const aiResponse = getAIResponse(inputValue);
      const botMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);

      // Auto-follow-up with intelligent suggestions
      setTimeout(() => {
        const followUpResponse = getFollowUpResponse(inputValue);
        if (followUpResponse) {
          const followUpMessage = {
            id: Date.now() + 2,
            text: followUpResponse,
            sender: 'bot',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, followUpMessage]);
        }
      }, 2000);
    }, 1000);
  };

  // Auto-follow-up response logic
  const getFollowUpResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('plc') || lowerMessage.includes('programming')) {
      return "💡 Quick Tip: Our PLC programming projects typically take 2-4 weeks. Would you like a free consultation to discuss your specific requirements?";
    } else if (lowerMessage.includes('scada') || lowerMessage.includes('hmi')) {
      return "💡 Quick Tip: We offer SCADA demos within 24 hours. Should I schedule a personalized demo for your industry?";
    } else if (lowerMessage.includes('iot') || lowerMessage.includes('smart')) {
      return "💡 Quick Tip: Our IoT solutions can reduce operational costs by 30%. Would you like a cost-benefit analysis for your facility?";
    } else if (lowerMessage.includes('price') || lowerMessage.includes('quote')) {
      return "💡 Quick Tip: I can provide an instant quote estimate. Just tell me your industry and automation needs!";
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('email')) {
      return "💡 Quick Tip: Our response time is under 2 hours. Would you like me to prioritize your inquiry?";
    }
    
    return null;
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.2, ease: "easeIn" }
    }
  };

  const messageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  if (!SHOW_CHATBOT_FLOAT) {
    return null;
  }

  return (
    <>
      
      
             {/* Chatbot Toggle Button */}
       <motion.button
         onClick={() => setIsOpen(!isOpen)}
         className="fixed bottom-6 right-6 z-[9999] w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center border-2 border-white"
         whileHover={{ scale: 1.1, rotate: 5 }}
         whileTap={{ scale: 0.9 }}
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 1, duration: 0.5 }}
       >
         {isOpen ? (
           <X className="w-8 h-8" strokeWidth={2.5} />
         ) : (
           <MessageCircle className="w-8 h-8" strokeWidth={2.5} />
         )}
       </motion.button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-40 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Bot className="w-6 h-6" />
                </motion.div>
                <div>
                  <h3 className="font-semibold">V-One AI Assistant</h3>
                  <p className="text-xs opacity-90">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
              <div className="space-y-4">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      variants={messageVariants}
                      initial="hidden"
                      animate="visible"
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                          message.sender === 'user' 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
                            : 'bg-gradient-to-r from-gray-500 to-gray-600'
                        }`}>
                          {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </div>
                        <div className={`rounded-2xl px-4 py-2 ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                            : 'bg-white text-gray-800 shadow-sm border border-gray-200'
                        }`}>
                          <p className="text-sm">{message.text}</p>
                          <p className={`text-xs mt-1 ${
                            message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-500 to-gray-600 flex items-center justify-center text-white">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-white rounded-2xl px-4 py-2 shadow-sm border border-gray-200">
                        <div className="flex space-x-1">
                          <motion.div
                            className="w-2 h-2 bg-gray-400 rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-gray-400 rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-gray-400 rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <motion.button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot; 