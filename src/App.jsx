import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AllGames from './pages/AllGames';
import GameDetails from './pages/GameDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import UpdateProfile from './pages/UpdateProfile';
import NotFound from './pages/NotFound';
import Deals from './pages/Deals';
import PrivateRoute from './components/PrivateRoute';

// Dynamic Title Updater
function TitleUpdater() {
  const location = useLocation();
  useEffect(() => {
    const titles = {
      '/': 'GameHub - Dive into Epic Worlds',
      '/all-games': 'Game Gallery - GameHub',
      '/login': 'Login - GameHub',
      '/register': 'Register - GameHub',
      '/profile': 'My Profile - GameHub',
      '/update-profile': 'Update Profile - GameHub',
      '/forgot-password': 'Forgot Password - GameHub',
      '/deals': 'Hot Deals - GameHub',
    };
    
    if (location.pathname.startsWith('/game/')) {
      document.title = 'Game Details - GameHub';
    } else {
      document.title = titles[location.pathname] || 'Page Not Found - GameHub';
    }
  }, [location]);
  return null;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <TitleUpdater />
        <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-black text-white flex flex-col">
          <Navbar />
          <main className="flex-1 container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/all-games" element={<AllGames />} />
              <Route 
                path="/game/:id" 
                element={
                  <PrivateRoute>
                    <GameDetails />
                  </PrivateRoute>
                } 
              />
              <Route path="/deals" element={<Deals />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route 
                path="/profile" 
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/update-profile" 
                element={
                  <PrivateRoute>
                    <UpdateProfile />
                  </PrivateRoute>
                } 
              />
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