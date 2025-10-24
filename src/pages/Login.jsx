import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Invalid credentials—try again or reset password.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setError('Google sign-in glitch—refresh and retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen flex items-center justify-center py-12 px-4"
    >
      <div className="max-w-md w-full bg-dark-card/50 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-neon-teal/30">
        <motion.h2 
          className="text-3xl font-bold text-white mb-6 text-center flex items-center justify-center space-x-2"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
        >
          <span>🔥</span>
          <span>Sign In</span>
        </motion.h2>
        <p className="text-gray-400 mb-6 text-center">Enter the arena—your adventure awaits.</p>
        
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-xl mb-4"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
              placeholder="gamer@hub.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors pr-10"
                placeholder="••••••••"
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2">
                {showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}
              </button>
            </div>
          </div>

          <Link to="/forgot-password" state={{ email: formData.email }} className="text-neon-teal hover:text-neon-purple text-sm block text-right transition-colors">
            Forgot Password?
          </Link>

          <button type="submit" disabled={loading} className="w-full bg-neon-teal hover:bg-neon-purple text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-neon-teal/50 disabled:opacity-50">
            {loading ? 'Entering...' : 'Sign In'}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-600/50"></div>
          <span className="px-4 text-gray-400">or</span>
          <div className="flex-1 border-t border-gray-600/50"></div>
        </div>

        <button onClick={handleGoogleLogin} disabled={loading} className="w-full bg-white hover:bg-gray-100 text-gray-900 font-bold py-3 rounded-xl flex items-center justify-center space-x-2 mb-3 transition-colors disabled:opacity-50">
          <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" className="w-5 h-5" />
          <span>Google Sign-In</span>
        </button>

        <p className="text-center text-gray-400 mt-6">
          New to GameHub? <Link to="/register" className="text-neon-teal hover:text-neon-purple font-semibold">Create Account</Link>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;