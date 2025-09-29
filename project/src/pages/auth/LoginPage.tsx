

// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Eye, EyeOff, Mail, Lock, Heart } from 'lucide-react';
// import { useApp } from '../../contexts/AppContext';
// import { motion } from 'framer-motion';
// import { GoogleLogin } from "@react-oauth/google";




// const LoginPage: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');
  
//   const { dispatch } = useApp();
//   const navigate = useNavigate();

//  const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   setIsLoading(true);
//   setError('');

//   try {
//     const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });

//     const data = await res.json();

//     if (!data.success) {
//       setError(data.message || "Login failed");
//       return;
//     }

//     // Save JWT to localStorage
//     localStorage.setItem("token", data.token);

//     // Update global state (context)
//     dispatch({ type: "LOGIN", payload: data.user });

//     navigate("/dashboard");
//   } catch (err) {
//     setError("Something went wrong. Please try again.");
//   } finally {
//     setIsLoading(false);
//   }
// };


//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//       <div className="max-w-md w-full mx-4">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-white rounded-2xl shadow-lg p-8"
//         >
//           {/* Logo */}
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center space-x-2 mb-4">
//               <div className="w-12 h-12 bg-[#8B1538] rounded-full flex items-center justify-center">
//                 <Heart className="w-6 h-6 text-white" />
//               </div>
//               <div className="text-left">
//                 <h1 className="text-2xl font-bold text-[#8B1538]">Homoe-en-live</h1>
//                 <p className="text-sm text-gray-600">Natural Wellness</p>
//               </div>
//             </div>
//             <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
//             <p className="text-gray-600 mt-2">Sign in to your account</p>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
//               <p className="text-red-600 text-sm">{error}</p>
//             </div>
//           )}

//           {/* Login Form */}
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <input
//                   id="email"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#f5c6d1]"
//                   placeholder="Enter your email"
//                 />
//                 <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
//               </div>
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   id="password"
//                   type={showPassword ? 'text' : 'password'}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#f5c6d1]"
//                   placeholder="Enter your password"
//                 />
//                 <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
//                 >
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//             </div>

//             <div className="flex items-center justify-between">
//               <label className="flex items-center">
//                 <input type="checkbox" className="rounded text-[#8B1538] mr-2" />
//                 <span className="text-sm text-gray-600">Remember me</span>
//               </label>
//               <Link
//                 to="/forgot-password"
//                 className="text-sm text-[#8B1538] hover:text-[#a5264b] font-medium"
//               >
//                 Forgot password?
//               </Link>
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-[#8B1538] text-white py-3 rounded-lg font-semibold hover:bg-[#a5264b] disabled:bg-[#d1919f] disabled:cursor-not-allowed transition-colors"
//             >
//               {isLoading ? 'Signing In...' : 'Sign In'}
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="my-6 flex items-center">
//             <div className="flex-1 border-t border-gray-300" />
//             <span className="px-4 text-sm text-gray-500">or</span>
//             <div className="flex-1 border-t border-gray-300" />
//           </div>

//           {/* Social Login */}
// <div className="space-y-3">
//   <GoogleLogin
//     onSuccess={async (credentialResponse) => {
//       try {
//         const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/google`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ token: credentialResponse.credential }),
//         });

//         const data = await res.json();

//         if (!data.success) {
//           setError(data.message || "Google login failed");
//           return;
//         }

//         // ✅ Save JWT and update global state
//         localStorage.setItem("token", data.token);
//         dispatch({ type: "LOGIN", payload: data.user });
//         navigate("/dashboard");
//       } catch (err) {
//         setError("Google login failed. Please try again.");
//       }
//     }}
//     onError={() => setError("Google login failed")}
//     useOneTap
//   />
// </div>


//           {/* Sign Up Link */}
//           <div className="text-center mt-6">
//             <p className="text-gray-600">
//               Don't have an account?{' '}
//               <Link
//                 to="/register"
//                 className="text-[#8B1538] hover:text-[#a5264b] font-medium"
//               >
//                 Sign up
//               </Link>
//             </p>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { motion } from 'framer-motion';
import { GoogleLogin } from "@react-oauth/google";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { dispatch } = useApp();
  const navigate = useNavigate();

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);
  setError('');

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!data.success) {
      setError(data.message || "Login failed");
      return;
    }

    // Save JWT to localStorage
    localStorage.setItem("token", data.token);

    // Update global state (context)
    dispatch({ type: "LOGIN", payload: data.user });

    navigate("/dashboard");
  } catch (err) {
    setError("Something went wrong. Please try again.");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-2 pb-8">
      <div className="max-w-md w-full mx-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          {/* Logo */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center mb-2">
              <img
                src="/Images/1345.png"
                alt="Homoeo-en-live Logo"
                className="h-36 w-72 object-contain mx-auto"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to your account</p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#f5c6d1]"
                  placeholder="Enter your email"
                />
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#f5c6d1]"
                  placeholder="Enter your password"
                />
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-[#8B1538] mr-2" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-[#8B1538] hover:text-[#a5264b] font-medium"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#8B1538] text-white py-3 rounded-lg font-semibold hover:bg-[#a5264b] disabled:bg-[#d1919f] disabled:cursor-not-allowed transition-colors mt-6"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-300" />
            <span className="px-4 text-sm text-gray-500">or</span>
            <div className="flex-1 border-t border-gray-300" />
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <GoogleLogin
              onSuccess={async (credentialResponse) => {
                try {
                  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/google`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ token: credentialResponse.credential }),
                  });

                  const data = await res.json();

                  if (!data.success) {
                    setError(data.message || "Google login failed");
                    return;
                  }

                  // Save JWT and update global state
                  localStorage.setItem("token", data.token);
                  dispatch({ type: "LOGIN", payload: data.user });
                  navigate("/dashboard");
                } catch (err) {
                  setError("Google login failed. Please try again.");
                }
              }}
              onError={() => setError("Google login failed")}
              useOneTap
            />
          </div>

          {/* Sign Up Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-[#8B1538] hover:text-[#a5264b] font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;