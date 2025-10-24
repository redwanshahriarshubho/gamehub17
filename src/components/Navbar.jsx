import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Gamepad2, Home, LogOut, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setShowProfileMenu(false);
  };

  return (
    <nav className="bg-dark-card/80 backdrop-blur-md text-white shadow-lg sticky top-0 z-50 border-b border-neon-teal/30">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 hover:scale-105 transition-transform">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="text-neon-teal"
            >
              <Gamepad2 className="w-8 h-8 glow-effect" />
            </motion.div>
            <span className="text-2xl font-bold text-neon-purple">🎮 GameHub</span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="flex items-center space-x-1 hover:text-neon-teal transition-colors">
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <Link to="/all-games" className="flex items-center space-x-1 hover:text-neon-teal transition-colors">
              <Gamepad2 className="w-4 h-4" />
              <span>Game Gallery</span>
            </Link>
            <Link to="/deals" className="flex items-center space-x-1 hover:text-neon-teal transition-colors">
              <span>Deals</span>
            </Link>
            {!user ? (
              <Link to="/login" className="bg-neon-teal hover:bg-neon-purple px-4 py-2 rounded-lg transition-all glow-effect">
                Login
              </Link>
            ) : (
              <div className="relative">
                <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center space-x-2">
                  <img src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} alt="Profile" className="w-10 h-10 rounded-full border-2 border-neon-teal" />
                </button>
                {showProfileMenu && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute right-0 mt-2 w-48 bg-dark-card/95 backdrop-blur-md rounded-lg shadow-xl py-2 border border-neon-teal/50"
                  >
                    <Link to="/profile" onClick={() => setShowProfileMenu(false)} className="px-4 py-2 hover:bg-neon-teal/20 flex items-center space-x-2 block">
                      <User className="w-4 h-4" /> <span>My Profile</span>
                    </Link>
                    <button onClick={handleLogout} className="px-4 py-2 hover:bg-red-500/20 w-full flex items-center space-x-2 text-red-400">
                      <LogOut className="w-4 h-4" /> <span>Logout</span>
                    </button>
                  </motion.div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden mt-4 space-y-2 border-t border-neon-teal/30 pt-4"
          >
            <Link to="/" className="block py-2 hover:text-neon-teal">Home</Link>
            <Link to="/all-games" className="block py-2 hover:text-neon-teal">Game Gallery</Link>
            <Link to="/deals" className="block py-2 hover:text-neon-teal">Deals</Link>
            {!user ? (
              <Link to="/login" className="block py-2 bg-neon-teal rounded-lg text-center">Login</Link>
            ) : (
              <div>
                <Link to="/profile" className="block py-2">My Profile</Link>
                <button onClick={handleLogout} className="block py-2 text-red-400 w-full text-left">Logout</button>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;