import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">My Profile</h2>
        
        <div className="flex flex-col items-center mb-8">
          <img
            src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-purple-500 mb-4"
          />
          <h3 className="text-2xl font-bold text-white">{user?.displayName || 'Gamer'}</h3>
          <p className="text-gray-400">{user?.email}</p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h4 className="text-gray-400 text-sm mb-1">Display Name</h4>
            <p className="text-white text-lg">{user?.displayName || 'Not set'}</p>
          </div>
          
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h4 className="text-gray-400 text-sm mb-1">Email Address</h4>
            <p className="text-white text-lg">{user?.email}</p>
          </div>

          <div className="bg-gray-700/50 rounded-lg p-4">
            <h4 className="text-gray-400 text-sm mb-1">User ID</h4>
            <p className="text-white text-lg font-mono">{user?.uid}</p>
          </div>
        </div>

        <button
          onClick={() => navigate('/update-profile')}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <User className="w-5 h-5" />
          <span>Update Information</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;