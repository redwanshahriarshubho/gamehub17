import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import AllGames from './pages/AllGames';
import GameDetails from './pages/GameDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import UpdateProfile from './pages/UpdateProfile';
import ForgotPassword from './pages/ForgotPassword';
import NotFound from './pages/NotFound';

// Component to handle dynamic title
function DynamicTitle() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      '/': 'GameHub - Discover Amazing Games',
      '/all-games': 'All Games - GameHub',
      '/login': 'Login - GameHub',
      '/register': 'Register - GameHub',
      '/profile': 'My Profile - GameHub',
      '/update-profile': 'Update Profile - GameHub',
      '/forgot-password': 'Forgot Password - GameHub',
    };
    
    if (location.pathname.startsWith('/game/')) {
      document.title = 'Game Details - GameHub';
    } else {
      document.title = titles[location.pathname] || '404 Not Found - GameHub';
    }
  }, [location]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <DynamicTitle />
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col">
          <Navbar />
          <main className="flex-1 container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/all-games" element={<AllGames />} />
              <Route path="/game/:id" element={
                <ProtectedRoute>
                  <GameDetails />
                </ProtectedRoute>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/update-profile" element={
                <ProtectedRoute>
                  <UpdateProfile />
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;