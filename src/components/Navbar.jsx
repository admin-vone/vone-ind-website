import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Search, User, Settings, Cpu, Zap, Gauge, CircuitBoard, Wifi, Database, Server, Activity, BarChart3, Globe, Shield, Rocket } from "lucide-react";
import { useSection, pathToSectionId } from "../context/SectionContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [windowScrolled, setWindowScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { activeSection, scrolled: containerScrolled } = useSection();
  const isDemoPage = location.pathname === "/demo";
  const scrolled = isDemoPage ? windowScrolled : (containerScrolled ?? false);
  const isScrollPage = !isDemoPage && ["/", "/home", "/about", "/products", "/services", "/news", "/careers", "/contact"].includes(location.pathname);

  // Get page-specific theme based on current route
  const getPageTheme = () => {
    const path = location.pathname;
    switch (path) {
      case '/home':
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-white',
          hoverColor: 'hover:bg-white/20',
          borderColor: 'border-white/20',
          accentColor: 'text-blue-200'
        };
      case '/about':
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-gray-800',
          hoverColor: 'hover:bg-gray-100/20',
          borderColor: 'border-gray-200/20',
          accentColor: 'text-blue-600'
        };
      case '/services':
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-gray-800',
          hoverColor: 'hover:bg-gray-100/20',
          borderColor: 'border-gray-200/20',
          accentColor: 'text-amber-600'
        };
      case '/products':
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-gray-800',
          hoverColor: 'hover:bg-gray-100/20',
          borderColor: 'border-gray-200/20',
          accentColor: 'text-emerald-600'
        };
      case '/news':
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-gray-800',
          hoverColor: 'hover:bg-gray-100/20',
          borderColor: 'border-gray-200/20',
          accentColor: 'text-amber-600'
        };
      case '/careers':
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-gray-800',
          hoverColor: 'hover:bg-gray-100/20',
          borderColor: 'border-gray-200/20',
          accentColor: 'text-emerald-600'
        };
      case '/contact':
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-gray-800',
          hoverColor: 'hover:bg-gray-100/20',
          borderColor: 'border-gray-200/20',
          accentColor: 'text-cyan-600'
        };
      default:
        return {
          bgColor: 'bg-transparent',
          textColor: 'text-white',
          hoverColor: 'hover:bg-white/20',
          borderColor: 'border-white/20',
          accentColor: 'text-blue-200'
        };
    }
  };

  const pageTheme = getPageTheme();

  useEffect(() => {
    if (!isDemoPage) return;
    const handleScroll = () => setWindowScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDemoPage]);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only close if clicking outside both the main nav item and the dropdown
      if (dropdownOpen && !event.target.closest('.group')) {
        // Add a small delay to prevent accidental closing
        setTimeout(() => {
          setDropdownOpen(null);
        }, 100);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const navItems = [
    { 
      path: "/home", 
      label: "Home",
      hasDropdown: false
    },
    { 
      path: "/about", 
      label: "About",
      hasDropdown: false
    },
    { 
      path: "/products", 
      label: "Products",
      hasDropdown: true,
      dropdownItems: [
        { path: "/products", label: "FMMS Platforms", scrollTo: "fmms-section" },
        { path: "/products", label: "IoT Solutions", scrollTo: "iot-section" },
        { path: "/products", label: "RFID Systems", scrollTo: "rfid-section" },
        { path: "/products", label: "Analytics", scrollTo: "analytics-section" }
      ]
    },
    { 
      path: "/services", 
      label: "Services",
      hasDropdown: true,
      dropdownItems: [
        { path: "/services", label: "Custom Automation Solutions", scrollTo: "service-1-section" },
        { path: "/services", label: "System Integration", scrollTo: "service-2-section" },
        { path: "/services", label: "Performance Optimization", scrollTo: "service-3-section" },
        { path: "/services", label: "IoT Implementation", scrollTo: "service-4-section" }
      ]
    },
    { 
      path: "/news", 
      label: "News",
      hasDropdown: false
    },
    { 
      path: "/careers", 
      label: "Careers",
      hasDropdown: false
    },
    { 
      path: "/contact", 
      label: "Contact",
      hasDropdown: false
    }
  ];

  // Function to handle product navigation with smooth scrolling
  const handleProductNavigation = (dropdownItem) => {
    // Close dropdown
    setDropdownOpen(null);
    
    // Navigate to products page (FullPageScroll will scroll to #products section)
    navigate('/products');
    
    // After section scroll completes, scroll to subsection if needed
    setTimeout(() => {
      if (dropdownItem.scrollTo) {
        const element = document.getElementById(dropdownItem.scrollTo);
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center',
            inline: 'nearest'
          });
        } else {
          const productsSection = document.getElementById('products');
          if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    }, 500); // Wait for FullPageScroll to finish scrolling to products section
  };

  // Function to handle services navigation with smooth scrolling
  const handleServicesNavigation = (dropdownItem) => {
    // Close dropdown
    setDropdownOpen(null);
    
    // Navigate to services page (FullPageScroll will scroll to #services section)
    navigate('/services');
    
    // After section scroll completes, scroll to subsection if needed
    setTimeout(() => {
      if (dropdownItem.scrollTo) {
        const element = document.getElementById(dropdownItem.scrollTo);
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center',
            inline: 'nearest'
          });
        } else {
          const servicesSection = document.getElementById('services');
          if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    }, 500); // Wait for FullPageScroll to finish scrolling to services section
  };

  return (
    <>
      {/* Navigation Container */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white shadow-2xl border-b border-gray-200"
            : `${pageTheme.bgColor} shadow-lg border-b ${pageTheme.borderColor}`
        }`}
      >
        {/* Technology Intelligence Background Animations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating Technology Particles */}
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-4 left-1/4"
          >
            <Wifi className="w-4 h-4 text-cyan-400/60" />
          </motion.div>
          
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 30, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute top-6 right-1/3"
          >
            <Database className="w-3 h-3 text-blue-400/60" />
          </motion.div>
          
          <motion.div
            animate={{
              x: [0, 60, 0],
              y: [0, -40, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
            className="absolute top-8 left-2/3"
          >
            <Server className="w-3 h-3 text-purple-400/60" />
          </motion.div>
          
          <motion.div
            animate={{
              x: [0, -70, 0],
              y: [0, 25, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-10 right-1/4"
          >
            <Activity className="w-4 h-4 text-green-400/60" />
          </motion.div>
          
          <motion.div
            animate={{
              x: [0, 90, 0],
              y: [0, -35, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
            className="absolute top-12 left-1/3"
          >
            <BarChart3 className="w-3 h-3 text-yellow-400/60" />
          </motion.div>
          
          <motion.div
            animate={{
              x: [0, -50, 0],
              y: [0, 45, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 5
            }}
            className="absolute top-14 right-2/3"
          >
            <Globe className="w-4 h-4 text-indigo-400/60" />
          </motion.div>
          
          <motion.div
            animate={{
              x: [0, 75, 0],
              y: [0, -30, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2.5
            }}
            className="absolute top-16 left-1/2"
          >
            <Shield className="w-3 h-3 text-red-400/60" />
          </motion.div>
          
          <motion.div
            animate={{
              x: [0, -60, 0],
              y: [0, 40, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4.5
            }}
            className="absolute top-18 right-1/2"
          >
            <Rocket className="w-4 h-4 text-orange-400/60" />
          </motion.div>
        </div>
        {/* Main Navigation Bar */}
        <div className="container-responsive">
          {/* Main Navigation */}
          <div className="py-2 sm:py-3 lg:py-4">
            <div className="flex justify-between items-center">
              {/* Logo Section */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 sm:space-x-3"
              >
                <Link to="/" className="flex items-center space-x-2 sm:space-x-3 group">
                  <motion.div
                    whileHover={{ rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative"
                  >
                    <img
                      src="/Logo.png"
                      alt="V-One Automation"
                      className="h-6 w-auto sm:h-8 md:h-16 brightness-100 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] relative z-20"
                    />
                    {/* Automation Icons Background */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ 
                          rotate: [0, 360],
                          scale: [1, 1.2, 1],
                          opacity: [0.15, 0.3, 0.15]
                        }}
                        transition={{ 
                          duration: 6,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute z-10"
                      >
                        <Cpu className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-400/40" />
                      </motion.div>
                      <motion.div
                        animate={{ 
                          rotate: [360, 0],
                          scale: [1, 1.3, 1],
                          opacity: [0.1, 0.25, 0.1]
                        }}
                        transition={{ 
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear",
                          delay: 0.5
                        }}
                        className="absolute z-10"
                      >
                        <CircuitBoard className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-purple-400/40" />
                      </motion.div>
                      <motion.div
                        animate={{ 
                          rotate: [0, -360],
                          scale: [1, 1.1, 1],
                          opacity: [0.08, 0.2, 0.08]
                        }}
                        transition={{ 
                          duration: 5,
                          repeat: Infinity,
                          ease: "linear",
                          delay: 1
                        }}
                        className="absolute z-10"
                      >
                        <Zap className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400/40" />
                      </motion.div>
                    </div>
                  </motion.div>
                  <div className="flex flex-col relative">
                    <motion.span 
                      className={`text-xs sm:text-sm md:text-base lg:text-lg font-bold ${
                        scrolled 
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                          : `${pageTheme.textColor} drop-shadow-lg`
                      }`}
                      animate={{ 
                        backgroundPosition: scrolled ? ["0% 50%", "100% 50%", "0% 50%"] : "0% 50%",
                        textShadow: scrolled ? ["0 0 10px rgba(59, 130, 246, 0.3)", "0 0 20px rgba(147, 51, 234, 0.5)", "0 0 10px rgba(59, 130, 246, 0.3)"] : "0 0 5px rgba(255, 255, 255, 0.3)",
                        scale: [1, 1.02, 1]
                      }}
                      transition={{ 
                        duration: scrolled ? 3 : 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      style={{ backgroundSize: scrolled ? "200% 200%" : "100% 100%" }}
                      whileHover={{
                        scale: 1.05,
                        textShadow: "0 0 15px rgba(59, 130, 246, 0.6)"
                      }}
                    >
                      V-One Automation
                    </motion.span>
                    <motion.span 
                      className={`text-xs font-medium tracking-wide hidden sm:block ${
                        scrolled 
                          ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
                          : `${pageTheme.textColor} drop-shadow-md`
                      }`}
                      animate={{ 
                        backgroundPosition: scrolled ? ["0% 50%", "100% 50%", "0% 50%"] : "0% 50%",
                        textShadow: scrolled ? ["0 0 8px rgba(34, 211, 238, 0.3)", "0 0 15px rgba(59, 130, 246, 0.4)", "0 0 8px rgba(147, 51, 234, 0.3)"] : "0 0 3px rgba(255, 255, 255, 0.2)",
                        opacity: [0.8, 1, 0.8],
                        x: [0, 2, 0]
                      }}
                      transition={{ 
                        duration: scrolled ? 4 : 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                      style={{ backgroundSize: scrolled ? "200% 200%" : "100% 100%" }}
                      whileHover={{
                        scale: 1.03,
                        textShadow: "0 0 10px rgba(34, 211, 238, 0.5)"
                      }}
                    >
                      Technology Intelligence
                    </motion.span>
                    {/* Floating Automation Icons */}
                    <div className="absolute -right-2 top-0 hidden md:flex items-center space-x-1">
                      <motion.div
                        animate={{ 
                          y: [0, -5, 0],
                          opacity: [0.7, 1, 0.7],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Zap className="w-3 h-3 text-yellow-400 drop-shadow-sm" />
                      </motion.div>
                      <motion.div
                        animate={{ 
                          y: [0, -3, 0],
                          opacity: [0.7, 1, 0.7],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5
                        }}
                      >
                        <Gauge className="w-3 h-3 text-cyan-400 drop-shadow-sm" />
                      </motion.div>
                    </div>
                    
                    {/* Data Flow Animation */}
                    <div className="absolute -right-8 top-2 hidden lg:flex items-center space-x-1">
                      <motion.div
                        animate={{ 
                          x: [0, 20, 0],
                          opacity: [0, 1, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="w-1 h-1 bg-cyan-400 rounded-full"
                      />
                      <motion.div
                        animate={{ 
                          x: [0, 20, 0],
                          opacity: [0, 1, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.3
                        }}
                        className="w-1 h-1 bg-blue-400 rounded-full"
                      />
                      <motion.div
                        animate={{ 
                          x: [0, 20, 0],
                          opacity: [0, 1, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.6
                        }}
                        className="w-1 h-1 bg-purple-400 rounded-full"
                      />
                    </div>

                    {/* Rotating Gear Animation */}
                    <div className="absolute -right-16 top-1 hidden lg:flex items-center">
                      <motion.div
                        animate={{ 
                          rotate: [0, 360]
                        }}
                        transition={{ 
                          duration: 8,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="relative"
                      >
                        <img
                          src="/Gear.png"
                          alt="Automation Gear"
                          className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 drop-shadow-lg"
                        />
                      </motion.div>
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* Desktop Navigation - Aligned to Right Center */}
              <div className="hidden lg:flex items-center justify-center space-x-2 xl:space-x-4">
                {navItems.map((item) => (
                  <div key={item.path} className="relative group">
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-1 px-2 py-1 sm:px-3 sm:py-2 font-semibold transition-all duration-300 rounded-lg text-xs sm:text-sm shadow-sm hover:shadow-md ${
                        (isScrollPage && pathToSectionId[item.path] === activeSection) || (!isScrollPage && location.pathname === item.path)
                          ? "text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg"
                          : scrolled 
                            ? "text-gray-800 hover:text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-200"
                            : `${pageTheme.textColor} hover:${pageTheme.accentColor} hover:bg-white/20 border border-transparent hover:border-white/30`
                      }`}
                      onClick={(e) => {
                        if (item.hasDropdown) {
                          e.preventDefault();
                          navigate(item.path);
                          setDropdownOpen(dropdownOpen === item.path ? null : item.path);
                        }
                        // For non-dropdown, Link navigation + FullPageScroll will scroll to section
                      }}
                      onMouseEnter={() => {
                        if (item.hasDropdown) {
                          setDropdownOpen(item.path);
                        }
                      }}
                      onMouseLeave={() => {
                        // Don't close immediately, let the dropdown handle its own hover
                      }}
                    >
                      <span className="font-bold">{item.label}</span>
                      {item.hasDropdown && (
                        <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 ${dropdownOpen === item.path ? 'rotate-180' : ''}`} />
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    {item.hasDropdown && dropdownOpen === item.path && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-2 w-40 sm:w-48 md:w-56 bg-white rounded-xl shadow-2xl border border-gray-200 z-50"
                        onMouseEnter={() => setDropdownOpen(item.path)}
                        onMouseLeave={() => setDropdownOpen(null)}
                      >
                        <div className="p-2">
                          {item.dropdownItems.map((dropdownItem) => (
                            <button
                              key={dropdownItem.path}
                              className="w-full text-left px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset active:bg-blue-100 border border-transparent hover:border-blue-200"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (item.label === "Products") {
                                  handleProductNavigation(dropdownItem);
                                } else if (item.label === "Services") {
                                  handleServicesNavigation(dropdownItem);
                                } else {
                                  navigate(dropdownItem.path);
                                }
                              }}
                            >
                              {dropdownItem.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                className={`lg:hidden p-1 sm:p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 touch-manipulation ${
                  scrolled 
                    ? "bg-gray-100 hover:bg-gray-200 text-gray-800" 
                    : "bg-white/20 text-white hover:bg-white/30"
                } border ${pageTheme.borderColor}`}
                onClick={() => setMenuOpen(!menuOpen)}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle mobile menu"
              >
                <motion.div
                  animate={menuOpen ? "open" : "closed"}
                  className="w-5 h-5 flex flex-col justify-center items-center"
                >
                  <motion.span
                    variants={{
                      closed: { rotate: 0, y: 0 },
                      open: { rotate: 45, y: 5 },
                    }}
                    className={`w-5 h-0.5 ${scrolled ? 'bg-gray-800' : 'bg-white'} block transition-all duration-300`}
                  />
                  <motion.span
                    variants={{
                      closed: { opacity: 1 },
                      open: { opacity: 0 },
                    }}
                    className={`w-5 h-0.5 ${scrolled ? 'bg-gray-800' : 'bg-white'} block mt-1 transition-all duration-300`}
                  />
                  <motion.span
                    variants={{
                      closed: { rotate: 0, y: 0 },
                      open: { rotate: -45, y: -5 },
                    }}
                    className={`w-5 h-0.5 ${scrolled ? 'bg-gray-800' : 'bg-white'} block mt-1 transition-all duration-300`}
                  />
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-200 overflow-hidden shadow-lg"
            >
              <div className="container-responsive py-3 space-y-1 sm:space-y-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      className={`block py-3 px-4 sm:py-4 sm:px-5 rounded-lg font-bold transition-all duration-300 text-sm sm:text-base shadow-sm hover:shadow-md ${
                        (isScrollPage && pathToSectionId[item.path] === activeSection) || (!isScrollPage && location.pathname === item.path)
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                          : "text-gray-800 hover:bg-blue-50 hover:text-blue-600 border border-transparent hover:border-blue-200"
                      }`}
                      onClick={() => {
                        setMenuOpen(false);
                        if (item.hasDropdown) {
                          navigate(item.path);
                        }
                      }}
                    >
                      {item.label}
                    </Link>
                    {item.hasDropdown && (
                      <div className="ml-3 sm:ml-4 mt-1 space-y-1">
                        {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                          <motion.div
                            key={dropdownItem.path}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            transition={{ duration: 0.2, delay: (index * 0.1) + (dropdownIndex * 0.05) }}
                          >
                            <button
                              className="w-full text-left py-2 px-4 sm:py-3 sm:px-5 text-xs sm:text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:shadow-sm border border-transparent hover:border-blue-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                              onClick={() => {
                                setMenuOpen(false);
                                if (item.label === "Products") {
                                  handleProductNavigation(dropdownItem);
                                } else if (item.label === "Services") {
                                  handleServicesNavigation(dropdownItem);
                                } else {
                                  navigate(dropdownItem.path);
                                }
                              }}
                            >
                              {dropdownItem.label}
                            </button>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
                
                {/* Mobile CTA */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.2, delay: 0.1 }}
                  className="pt-3 border-t border-gray-200"
                >
                  <Link
                    to="/contact"
                    className="block py-3 px-4 sm:py-4 sm:px-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-center text-sm sm:text-base hover:shadow-lg transition-all duration-300 shadow-md"
                    onClick={() => setMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}