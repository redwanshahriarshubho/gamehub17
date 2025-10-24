import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = location.state?.email || '';
  const [email, setEmail] = useState(emailFromState);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await resetPassword(email);
      setMessage('Reset link sent! Check your inbox.');
      setTimeout(() => {
        window.open('https://mail.google.com', '_blank');
        navigate('/login');
      }, 2000);
    } catch (err) {
      setMessage('Email not found—double-check and try again.');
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
        <button onClick={() => navigate('/login')} className="flex items-center space-x-2 text-gray-400 mb-4 hover:text-neon-teal transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Login</span>
        </button>
        
        <motion.div className="text-center mb-6">
          <Mail className="w-12 h-12 text-neon-teal mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-2">Reset Access</h2>
          <p className="text-gray-400">We'll send a recovery link to your email.</p>
        </motion.div>

        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border px-4 py-3 rounded-lg mb-4 ${message.includes('sent') ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-red-500/20 border-red-500 text-red-400'}`}
          >
            {message}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="gamer@hub.com"
              required
              className="w-full px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
            />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-neon-teal hover:bg-neon-purple text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50">
            {loading ? 'Sending...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default ForgotPassword;