import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock, User, Eye, EyeOff, ArrowLeft, Shield, Settings, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DemoPage() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState(null);
  const [product, setProduct] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loginStatus, setLoginStatus] = useState("");

  useEffect(() => {
    // Get credentials from localStorage
    const storedCredentials = localStorage.getItem('demoCredentials');
    const storedProduct = localStorage.getItem('demoProduct');
    const storedDemoUrl = localStorage.getItem('demoUrl');
    
    if (storedCredentials) {
      const creds = JSON.parse(storedCredentials);
      setCredentials(creds);
      setUsername(creds.username);
      setProduct(storedProduct || "FMMS 360° Platform");
      setDemoUrl(storedDemoUrl || "");
    }
    
    setIsLoading(false);
  }, []);

  const handleLogin = () => {
    if (!username || !password) {
      setLoginStatus("Please enter both username and password");
      return;
    }
    
    // Check if credentials match
    if (username === credentials?.username && password === credentials?.password) {
      setLoginStatus("Login successful! Redirecting to dashboard...");
      
      // Simulate redirect to demo dashboard based on product
      setTimeout(() => {
        if (demoUrl) {
          // Use the stored demo URL if available
          window.location.href = demoUrl;
        } else if (product.includes("RFID")) {
          window.location.href = "https://demo.voneautomation.com/rfid/dashboard";
        } else if (product.includes("IoT")) {
          window.location.href = "https://demo.voneautomation.com/iot/dashboard";
        } else {
          window.location.href = "https://www.voneautomations.com";
        }
      }, 2000);
    } else {
      setLoginStatus("Invalid credentials. Please check username and password.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
                    {/* Header */}
       <div className="bg-white shadow-lg">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
           <div className="flex items-center justify-center">
             <div className="flex items-center space-x-2">
               <Shield className="w-5 h-5 text-green-500" />
               <span className="text-sm text-green-600 font-medium">Secure Demo Environment</span>
             </div>
           </div>
         </div>
       </div>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
                     {/* Demo Card */}
           <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200 relative">
             {/* Back Button */}
             <motion.button
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               onClick={() => navigate('/products')}
               className="absolute top-4 left-4 p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
             >
               <ArrowLeft className="w-5 h-5 text-gray-600" />
             </motion.button>
             
             {/* Product Header */}
             <div className="text-center mb-8">
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut"
                }}
                className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mx-auto mb-4"
              >
                <Settings className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{product}</h2>
              <p className="text-gray-600">Demo Login</p>
            </div>

                         {/* Demo Credentials Info */}
             <div className="mb-6">
               <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                 <h3 className="text-sm font-semibold text-blue-900 mb-3 flex items-center">
                   <Lock className="w-4 h-4 mr-2" />
                   Demo Credentials
                 </h3>
                 <div className="space-y-2">
                   <div className="flex items-center justify-between">
                     <span className="text-sm text-gray-600">Username:</span>
                     <span className="text-sm font-mono text-blue-700 bg-blue-100 px-2 py-1 rounded">
                       {credentials?.username}
                     </span>
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="text-sm text-gray-600">Password:</span>
                     <span className="text-sm text-blue-700 bg-blue-100 px-2 py-1 rounded">
                       Contact us for password
                     </span>
                   </div>
                 </div>
               </div>
             </div>

             {/* Login Form */}
             <div className="mb-6">
               <div className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Username
                   </label>
                   <input
                     type="text"
                     value={username}
                     onChange={(e) => setUsername(e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                     placeholder="Enter username"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Password
                   </label>
                   <div className="relative">
                     <input
                       type={showPassword ? "text" : "password"}
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                       placeholder="Enter password"
                     />
                     <button
                       type="button"
                       onClick={() => setShowPassword(!showPassword)}
                       className="absolute inset-y-0 right-0 pr-3 flex items-center"
                     >
                       {showPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                     </button>
                   </div>
                 </div>
               </div>
             </div>

                         {/* Login Button */}
             <motion.button
               whileHover={{ scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               onClick={handleLogin}
               disabled={loginStatus.includes("successful")}
               className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
             >
               {loginStatus.includes("successful") ? (
                 <>
                   <motion.div
                     animate={{ rotate: 360 }}
                     transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                     className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                   />
                   <span>Redirecting...</span>
                 </>
               ) : (
                 <>
                   <User className="w-5 h-5" />
                   <span>Login to Demo</span>
                 </>
               )}
             </motion.button>

                         {/* Status Message */}
             {loginStatus && (
               <motion.div
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="mt-4 p-3 rounded-lg text-center"
               >
                 <p className={`text-sm font-medium ${
                   loginStatus.includes("successful") 
                     ? "text-green-700 bg-green-50 border border-green-200" 
                     : loginStatus.includes("Invalid") || loginStatus.includes("Please enter")
                     ? "text-red-700 bg-red-50 border border-red-200"
                     : "text-blue-700 bg-blue-50 border border-blue-200"
                 }`}>
                   {loginStatus}
                 </p>
               </motion.div>
             )}

                         {/* Demo Features */}
             <div className="mt-6 pt-6 border-t border-gray-200">
               <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                 <Activity className="w-4 h-4 mr-2" />
                 Demo Features
               </h4>
                               <ul className="text-sm text-gray-600 space-y-1">
                  {product.includes("RFID") ? (
                    <>
                      <li>• RFID tag management</li>
                      <li>• Real-time asset tracking</li>
                      <li>• Inventory monitoring</li>
                      <li>• Location mapping</li>
                      <li>• Analytics dashboard</li>
                    </>
                  ) : product.includes("IoT") ? (
                    <>
                      <li>• Device management</li>
                      <li>• Real-time sensor data</li>
                      <li>• Smart manufacturing</li>
                      <li>• Predictive analytics</li>
                      <li>• IoT dashboard</li>
                    </>
                  ) : (
                    <>
                      <li>• Full FMMS platform access</li>
                      <li>• Real-time data visualization</li>
                      <li>• Asset management tools</li>
                      <li>• Maintenance scheduling</li>
                      <li>• Analytics dashboard</li>
                    </>
                  )}
                </ul>
             </div>

            {/* Security Notice */}
            <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-800 text-center">
                <Shield className="w-3 h-3 inline mr-1" />
                This is a demo environment. All data is simulated and will be reset periodically.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
