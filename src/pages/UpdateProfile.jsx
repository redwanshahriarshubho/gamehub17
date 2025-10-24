import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const UpdateProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    photoURL: user?.photoURL || ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await updateUserProfile(formData);
      setMessage('Profile upgraded—back to dashboard.');
      setTimeout(() => navigate('/profile'), 1500);
    } catch (err) {
      setMessage('Update failed—check connection.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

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
          Level Up
        </motion.h2>

        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border px-4 py-3 rounded-lg mb-4 ${message.includes('upgraded') ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-red-500/20 border-red-500 text-red-400'}`}
          >
            {message}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Gamer Tag</label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
              placeholder="Your epic tag"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Avatar URL</label>
            <input
              type="url"
              value={formData.photoURL}
              onChange={(e) => setFormData({ ...formData, photoURL: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
              placeholder="https://example.com/avatar.jpg"
            />
          </div>

          {formData.photoURL && (
            <div className="flex justify-center">
              <img
                src={formData.photoURL}
                alt="Preview"
                className="w-24 h-24 rounded-full border-2 border-neon-teal"
                onError={(e) => {
                  e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`;
                }}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-neon-purple hover:bg-neon-teal text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Upgrading...' : 'Update'}
          </button>
        </form>

        <button
          onClick={() => navigate('/profile')}
          className="w-full mt-4 text-neon-teal hover:text-neon-purple font-semibold"
        >
          Cancel
        </button>
      </div>
    </motion.div>
  );
};

export default UpdateProfile;