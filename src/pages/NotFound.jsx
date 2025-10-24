import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-screen bg-dark-bg text-white py-12"
    >
      <motion.h1 
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="text-9xl font-bold text-neon-teal mb-4"
      >
        404
      </motion.h1>
      <h2 className="text-4xl font-bold mb-4">Lost in the Void?</h2>
      <p className="text-gray-400 mb-8 text-center max-w-md">
        That level doesn't exist—maybe it's in beta or you took a wrong portal.
      </p>
      <div className="space-x-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate('/')}
          className="bg-neon-teal hover:bg-neon-purple text-white font-bold px-8 py-3 rounded-lg transition-colors"
        >
          Respawn Home
        </motion.button>
        <Link 
          to="/all-games" 
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-8 py-3 rounded-lg transition-colors"
        >
          Scout Games
        </Link>
      </div>
    </motion.div>
  );
};

export default NotFound;