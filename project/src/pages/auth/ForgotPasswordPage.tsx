

// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Mail, ArrowLeft, Heart, CheckCircle } from 'lucide-react';
// import { motion } from 'framer-motion';

// const ForgotPasswordPage: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     // Simulate password reset process
//     await new Promise(resolve => setTimeout(resolve, 2000));
    
//     setIsLoading(false);
//     setIsSubmitted(true);
//   };

//   if (isSubmitted) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="max-w-md w-full mx-4">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-white rounded-2xl shadow-lg p-8 text-center"
//           >
//             <div className="w-16 h-16 bg-[#f5e6e9] rounded-full flex items-center justify-center mx-auto mb-6">
//               <CheckCircle className="w-8 h-8 text-[#8B1538]" />
//             </div>
            
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">Check your email</h2>
//             <p className="text-gray-600 mb-6">
//               We've sent a password reset link to <strong>{email}</strong>
//             </p>
            
//             <div className="space-y-4">
//               <button
//                 onClick={() => setIsSubmitted(false)}
//                 className="w-full bg-[#8B1538] text-white py-3 rounded-lg font-semibold hover:bg-[#a5264b] disabled:bg-[#d1919f] transition-colors"
//               >
//                 Try another email
//               </button>
              
//               <Link
//                 to="/login"
//                 className="block w-full py-3 text-[#8B1538] hover:text-[#a5264b] font-medium transition-colors"
//               >
//                 Back to Sign In
//               </Link>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//       <div className="max-w-md w-full mx-4">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-white rounded-2xl shadow-lg p-8"
//         >
//           {/* Back Button */}
//           <Link
//             to="/login"
//             className="inline-flex items-center space-x-2 text-[#8B1538] hover:text-[#a5264b] mb-6 transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//             <span>Back to Sign In</span>
//           </Link>

//           {/* Logo */}
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center space-x-2 mb-4">
//               <div className="w-12 h-12 bg-[#8B1538] rounded-full flex items-center justify-center">
//                 <Heart className="w-6 h-6 text-white" />
//               </div>
//               <div className="text-left">
//                 <h1 className="text-2xl font-bold text-[#8B1538]">Homeo-en-live</h1>
//                 <p className="text-sm text-gray-600">Natural Wellness</p>
//               </div>
//             </div>
//             <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
//             <p className="text-gray-600 mt-2">
//               Enter your email address and we'll send you a link to reset your password
//             </p>
//           </div>

//           {/* Reset Form */}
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
//                   className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#f5e6e9]"
//                   placeholder="Enter your email address"
//                 />
//                 <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-[#8B1538] text-white py-3 rounded-lg font-semibold hover:bg-[#a5264b] disabled:bg-[#d1919f] disabled:cursor-not-allowed transition-colors"
//             >
//               {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
//             </button>
//           </form>

//           {/* Help Text */}
//           <div className="mt-6 text-center">
//             <p className="text-sm text-gray-600">
//               Remember your password?{' '}
//               <Link
//                 to="/login"
//                 className="text-[#8B1538] hover:text-[#a5264b] font-medium"
//               >
//                 Sign in
//               </Link>
//             </p>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default ForgotPasswordPage;



import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate password reset process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-2 pb-8">
        <div className="max-w-md w-full mx-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-center"
          >
            <div className="w-16 h-16 bg-[#f5e6e9] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-[#8B1538]" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Check your email</h2>
            <p className="text-gray-600 mb-6">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            
            <div className="space-y-4">
              <button
                onClick={() => setIsSubmitted(false)}
                className="w-full bg-[#8B1538] text-white py-3 rounded-lg font-semibold hover:bg-[#a5264b] disabled:bg-[#d1919f] transition-colors"
              >
                Try another email
              </button>
              
              <Link
                to="/login"
                className="block w-full py-3 text-[#8B1538] hover:text-[#a5264b] font-medium transition-colors"
              >
                Back to Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-2 pb-8">
      <div className="max-w-md w-full mx-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          {/* Back Button */}
          <Link
            to="/login"
            className="inline-flex items-center space-x-2 text-[#8B1538] hover:text-[#a5264b] mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Sign In</span>
          </Link>

          {/* Logo */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center mb-2">
              <img
                src="/Images/1345.png"
                alt="Homoeo-en-live Logo"
                className="h-28 w-56 object-contain mx-auto"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Reset Password</h2>
              <p className="text-gray-600">
                Enter your email address and we'll send you a link to reset your password
              </p>
            </div>
          </div>

          {/* Reset Form */}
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
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#f5e6e9]"
                  placeholder="Enter your email address"
                />
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#8B1538] text-white py-3 rounded-lg font-semibold hover:bg-[#a5264b] disabled:bg-[#d1919f] disabled:cursor-not-allowed transition-colors mt-6"
            >
              {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Remember your password?{' '}
              <Link
                to="/login"
                className="text-[#8B1538] hover:text-[#a5264b] font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;