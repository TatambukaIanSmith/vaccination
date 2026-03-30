
import React, { useState } from 'react';

interface AuthProps {
  onLogin: (user: any) => void;
  onGuestLogin?: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, onGuestLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isSignup ? '/api/auth/register' : '/api/auth/login';
      const payload = isSignup
        ? { email, password, firstName, lastName }
        : { email, password };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Authentication failed');
      }

      // Store tokens
      if (data.data.accessToken) {
        localStorage.setItem('accessToken', data.data.accessToken);
        localStorage.setItem('refreshToken', data.data.refreshToken);
      }

      // Call onLogin with user data
      onLogin(data.data.user || data.data);
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    if (onGuestLogin) {
      onGuestLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#a8edec] to-[#3e6d8a] p-4">
      <div className="bg-white w-full max-w-md p-8 md:p-10 rounded-2xl shadow-2xl animate-fade-in text-center">
        <div className="flex justify-center items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 flex items-center">
            <i className="fas fa-syringe text-vax-secondary mr-2 text-2xl"></i> 
            <span className="text-vax-primary">VaxApp</span>
            <span className="text-vax-secondary text-sm font-bold ml-1">.UG</span>
          </h1>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6 uppercase tracking-wider">
          {isSignup ? 'Create Account' : 'Welcome Back'}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <>
              <input 
                type="text" 
                placeholder="First Name" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-vax-accent outline-none transition-all"
                required 
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-vax-accent outline-none transition-all"
                required 
              />
            </>
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-vax-accent outline-none transition-all"
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-vax-accent outline-none transition-all"
            required 
          />
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-vax-accent text-white py-3 rounded-xl font-bold shadow-lg hover:bg-blue-600 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? 'Loading...' : (isSignup ? 'SIGN UP' : 'LOG IN')}
          </button>
        </form>

        {!isSignup && (
          <>
            <div className="my-6 flex items-center">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="mx-4 text-xs font-bold text-gray-400">OR</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>

            <button
              onClick={handleGuestLogin}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold shadow-sm hover:bg-gray-200 transition-all mb-4"
            >
              CONTINUE AS GUEST
            </button>
          </>
        )}

        <p className="mt-8 text-sm text-gray-500">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <button 
            onClick={() => { setIsSignup(!isSignup); setError(''); }}
            className="ml-1 text-vax-accent font-bold hover:underline"
          >
            {isSignup ? 'Log In' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
