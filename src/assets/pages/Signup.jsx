import React, { useState } from 'react';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSignIn, setIsSignIn] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isSignIn && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (isSignIn) {
      console.log('Sign In:', { email: formData.email, password: formData.password });
      alert(`Signing in with: ${formData.email}`);
    } else {
      console.log('Sign Up:', formData);
      alert(`Account created for: ${formData.name}`);
    }
    
    setFormData({ name: '', email: '', password: '' });
  };

  const handleSocialLogin = (platform) => {
    alert(`${platform} login clicked`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-300 via-green-400 to-teal-600 flex items-center justify-center p-4 relative">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
          
          * {
            font-family: 'Poppins', sans-serif;
          }
          
          @keyframes slideInFromLeft {
            from {
              opacity: 0;
              transform: translateX(-50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slideInFromRight {
            from {
              opacity: 0;
              transform: translateX(50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          
          .animate-slide-left {
            animation: slideInFromLeft 0.6s ease-out;
          }
          
          .animate-slide-right {
            animation: slideInFromRight 0.6s ease-out;
          }
          
          .animate-fade {
            animation: fadeIn 0.8s ease-out;
          }
        `}
      </style>

      {/* Settings Icon */}
      <div className="absolute top-6 left-6 animate-fade">
        <div className="w-14 h-14 bg-teal-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-teal-700 transition-all duration-300 hover:scale-110 shadow-xl hover:shadow-2xl">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row w-full max-w-5xl min-h-[550px]">
        
        {/* Left Side - Welcome Back / Register Panel */}
        <div className="w-full md:w-5/12 bg-gradient-to-br from-teal-700 via-teal-800 to-teal-900 p-10 flex flex-col justify-center items-center text-white relative overflow-hidden animate-slide-left">
          {/* Decorative Circles */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-teal-600 rounded-full opacity-20"></div>
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-950 rounded-full opacity-30"></div>
          
          <div className="relative z-10 text-center max-w-xs">
            <h1 className="text-4xl font-bold mb-4 leading-tight">
              {isSignIn ? 'New Here?' : 'Welcome Back!'}
            </h1>
            <p className="text-teal-100 mb-8 text-base leading-relaxed">
              {isSignIn 
                ? 'Sign up and discover a great amount of new opportunities!' 
                : 'Provide your personal details to use all of site features'}
            </p>
            <button
              onClick={() => {
                setIsSignIn(!isSignIn);
                setFormData({ name: '', email: '', password: '' });
                setErrors({});
              }}
              className="bg-transparent border-2 border-white text-white font-semibold py-3 px-10 rounded-full hover:bg-white hover:text-teal-800 transition-all duration-300 uppercase text-sm tracking-wider shadow-lg hover:shadow-xl"
            >
              {isSignIn ? 'SIGN UP' : 'SIGN IN'}
            </button>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-white animate-slide-right">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            {isSignIn ? 'Sign In' : 'Register With'}
          </h2>

          {/* Social Login Icons */}
          <div className="flex justify-center gap-3 mb-5">
            <button
              onClick={() => handleSocialLogin('Google')}
              className="w-11 h-11 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-teal-600 hover:bg-teal-50 transition-all duration-300 hover:scale-110 hover:shadow-md"
            >
              <span className="font-bold text-gray-600 text-lg">G+</span>
            </button>
            <button
              onClick={() => handleSocialLogin('Facebook')}
              className="w-11 h-11 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-teal-600 hover:bg-teal-50 transition-all duration-300 hover:scale-110 hover:shadow-md"
            >
              <span className="font-bold text-blue-600 text-lg">f</span>
            </button>
            <button
              onClick={() => handleSocialLogin('Instagram')}
              className="w-11 h-11 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-teal-600 hover:bg-teal-50 transition-all duration-300 hover:scale-110 hover:shadow-md"
            >
              <span className="font-bold text-pink-600 text-lg">in</span>
            </button>
            <button
              onClick={() => handleSocialLogin('LinkedIn')}
              className="w-11 h-11 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-teal-600 hover:bg-teal-50 transition-all duration-300 hover:scale-110 hover:shadow-md"
            >
              <span className="font-bold text-blue-700 text-lg">in</span>
            </button>
          </div>

          {/* OR Divider */}
          <div className="text-center mb-5">
            <span className="text-gray-800 font-bold text-lg">OR</span>
          </div>

          {/* Instruction Text */}
          <p className="text-center text-gray-500 text-xs mb-6">
            {isSignIn 
              ? 'Use your email and password' 
              : 'Fill Out The Following Info For Registration'}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto w-full">
            {!isSignIn && (
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-5 py-3 bg-gray-200 rounded-lg border-2 ${
                    errors.name ? 'border-red-400' : 'border-transparent'
                  } focus:bg-white focus:border-teal-500 focus:outline-none transition-all duration-300 text-gray-700 placeholder-gray-500`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 ml-2">{errors.name}</p>
                )}
              </div>
            )}

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-5 py-3 bg-gray-200 rounded-lg border-2 ${
                  errors.email ? 'border-red-400' : 'border-transparent'
                } focus:bg-white focus:border-teal-500 focus:outline-none transition-all duration-300 text-gray-700 placeholder-gray-500`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 ml-2">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full px-5 py-3 bg-gray-200 rounded-lg border-2 ${
                  errors.password ? 'border-red-400' : 'border-transparent'
                } focus:bg-white focus:border-teal-500 focus:outline-none transition-all duration-300 text-gray-700 placeholder-gray-500`}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 ml-2">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-500 hover:to-lime-600 text-gray-800 font-bold py-3.5 px-6 rounded-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] uppercase text-sm tracking-wider mt-6"
            >
              {isSignIn ? 'SIGN IN' : 'SIGN UP'}
            </button>
          </form>

          {isSignIn && (
            <div className="text-center mt-5">
              <a href="#" className="text-sm text-gray-500 hover:text-teal-600 transition-colors duration-300 underline">
                Forgot your password?
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Footer Text */}
      <div className="absolute bottom-4 right-6 text-white text-xs opacity-70">
        © 2025 created by
      </div>
    </div>
  );
};

export default SignUp;