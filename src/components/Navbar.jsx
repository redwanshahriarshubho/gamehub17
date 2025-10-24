import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Gamepad, HomeIcon, LogOut, User } from 'lucide-react'; // Use HomeIcon for home
import { useAuth } from '../context/AuthContext';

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
    <nav className="bg-black/80 backdrop-blur-md text-white shadow-lg sticky top-0 z-50 border-b border-teal-500/30">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 hover:scale-105 transition-transform">
            <Gamepad className="w-8 h-8 text-teal-400 glow-effect" />
            <span className="text-2xl font-bold text-teal-300">🕹️ GameStore</span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="flex items-center space-x-1 hover:text-teal-300 transition-colors">
              <HomeIcon className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <Link to="/all-games" className="flex items-center space-x-1 hover:text-teal-300 transition-colors">
              <Gamepad className="w-4 h-4" />
              <span>Game Gallery</span>
            </Link>
            {!user ? (
              <Link to="/login" className="bg-teal-600 hover:bg-teal-700 px-4 py-2 rounded-lg transition-all glow-effect">
                Login
              </Link>
            ) : (
              <div className="relative">
                <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center space-x-2">
                  <img src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} alt="Profile" className="w-10 h-10 rounded-full" />
                </button>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-black/95 backdrop-blur-md rounded-lg shadow-xl py-2 border border-teal-500/50">
                    <Link to="/profile" onClick={() => setShowProfileMenu(false)} className="px-4 py-2 hover:bg-teal-500/20 flex items-center space-x-2 block">
                      <User className="w-4 h-4" /> <span>My Profile</span>
                    </Link>
                    <button onClick={handleLogout} className="px-4 py-2 hover:bg-red-500/20 w-full flex items-center space-x-2 text-red-400">
                      <LogOut className="w-4 h-4" /> <span>Logout</span>
                    </button>
                  </div>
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
          <div className="md:hidden mt-4 space-y-2 border-t border-teal-500/30 pt-4">
            <Link to="/" className="block py-2 hover:text-teal-300">Home</Link>
            <Link to="/all-games" className="block py-2 hover:text-teal-300">Game Gallery</Link>
            {!user ? <Link to="/login" className="block py-2 bg-teal-600 rounded-lg text-center">Login</Link> : (
              <div>
                <Link to="/profile" className="block py-2">My Profile</Link>
                <button onClick={handleLogout} className="block py-2 text-red-400 w-full text-left">Logout</button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;