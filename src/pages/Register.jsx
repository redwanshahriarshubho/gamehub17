import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
  const { register, loginWithGoogle, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', photoURL: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validatePassword = (password) => {
    if (password.length < 6) return 'Password too short (min 6 chars)';
    if (!/[A-Z]/.test(password)) return 'Needs uppercase letter';
    if (!/[a-z]/.test(password)) return 'Needs lowercase letter';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setLoading(true);
    try {
      const userCredential = await register(formData.email, formData.password);
      await updateUserProfile({ displayName: formData.name, photoURL: formData.photoURL });
      navigate('/');
    } catch (err) {
      setError('Signup failed—email in use? Try another.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/');
    } catch (err) {
      setError('Google signup hiccup—retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto"
    >
      <div className="bg-dark-card/50 backdrop-blur-md rounded-xl p-8 shadow-2xl border border-neon-teal/30">
        <motion.h2 
          className="text-3xl font-bold text-white mb-6 text-center"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
        >
          Join the Squad
        </motion.h2>
        
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Gamer Tag</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
              placeholder="EpicGamer42"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
              placeholder="epic@hub.com"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Avatar URL (Optional)</label>
            <input
              type="url"
              value={formData.photoURL}
              onChange={(e) => setFormData({ ...formData, photoURL: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
              placeholder="https://example.com/avatar.jpg"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors pr-10"
                placeholder="SecurePass123"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-gray-400 text-xs mt-1">
              6+ chars, 1 upper, 1 lower.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-neon-purple hover:bg-neon-teal text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-600"></div>
          <span className="px-4 text-gray-400">or</span>
          <div className="flex-1 border-t border-gray-600"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-white hover:bg-gray-100 text-gray-900 font-bold py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" className="w-5 h-5" />
          <span>Google Join</span>
        </button>

        <p className="text-center text-gray-400 mt-6">
          Already in? <Link to="/login" className="text-neon-purple hover:text-neon-teal font-semibold">Sign In</Link>
        </p>
      </div>
    </motion.div>
  );
};

export default Register;