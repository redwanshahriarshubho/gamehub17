import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto"
    >
      <div className="bg-dark-card rounded-xl p-8 shadow-2xl border border-neon-teal/30">
        <motion.h2 
          className="text-3xl font-bold text-white mb-8 text-center"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
        >
          Your Dashboard
        </motion.h2>
        
        <div className="flex flex-col items-center mb-8">
          <img
            src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-neon-teal mb-4"
          />
          <h3 className="text-2xl font-bold text-white">{user.displayName || 'New Recruit'}</h3>
          <p className="text-gray-400">{user.email}</p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-dark-card/50 rounded-lg p-4">
            <h4 className="text-gray-400 text-sm mb-1">Gamer Tag</h4>
            <p className="text-white text-lg">{user.displayName || 'Set your tag'}</p>
          </div>
          
          <div className="bg-dark-card/50 rounded-lg p-4">
            <h4 className="text-gray-400 text-sm mb-1">Email</h4>
            <p className="text-white text-lg">{user.email}</p>
          </div>

          <div className="bg-dark-card/50 rounded-lg p-4">
            <h4 className="text-gray-400 text-sm mb-1">User ID</h4>
            <p className="text-white text-lg font-mono">{user.uid.slice(0, 8)}...</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          onClick={() => navigate('/update-profile')}
          className="w-full bg-neon-purple hover:bg-neon-teal text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <User className="w-5 h-5" />
          <span>Upgrade Profile</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Profile;