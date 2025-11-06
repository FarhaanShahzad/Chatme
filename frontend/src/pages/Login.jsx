import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SignupPage from './Signup';



// Define the functional component
function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');



  const handleSubmit = (event) => {
    event.preventDefault(); 
    
    // Logic for API call or validation would go here
    console.log('Login attempt with:', { username, password });
  };

  return (
    // Outer container: Full height, flexbox for centering on all screens
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      
      {/* Login Card/Form Container */}
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-xl">
        
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Username Field */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter your username"
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter your password"
            />
          </div>
          
          {/* Login Button */}
          <button 
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          >
            Sign In
          </button>
        </form>

        {/* Optional: Add a link for mobile/desktop */}
        <div className="mt-4 text-center">

  <Link
    to="/ForgotPass"
    className="text-sm text-indigo-600 hover:text-indigo-500"
  >
    Forgot password?
  </Link>
</div>
        <div className="mt-4 text-center">
  <p>Don't have an account?</p>
  <Link
    to="/signup"
    className="text-sm text-indigo-600 hover:text-indigo-500"
  >
    Sign up
  </Link>
</div>

      </div>
    </div>
  );
}

export default LoginPage;