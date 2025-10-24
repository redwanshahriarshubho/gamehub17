import { gamesData } from '../data/gamesData';
import GameCard from '../components/GameCard';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AllGames = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-white text-center"
      >
        <span className="bg-gradient-to-r from-neon-teal to-neon-purple bg-clip-text text-transparent">
          Full Arsenal
        </span>
      </motion.h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {gamesData.map(game => (
          <GameCard key={game.id} game={game} onClick={() => navigate(`/game/${game.id}`)} />
        ))}
      </div>
    </div>
  );
};

export default AllGames;