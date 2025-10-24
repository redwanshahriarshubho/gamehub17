import { useNavigate } from 'react-router-dom';
import { gamesData } from '../data/gamesData';
import Banner from '../components/Banner';
import GameCard from '../components/GameCard';
import Newsletter from '../components/Newsletter';
import { Flame, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();
  const popularGames = [...gamesData]
    .sort((a, b) => b.ratings - a.ratings)
    .slice(0, 3);

  return (
    <div className="space-y-12">
      <Banner />
      
      <section className="relative">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-white mb-8 text-center"
        >
          <span className="bg-gradient-to-r from-neon-teal to-neon-purple bg-clip-text text-transparent">
            Top Picks
          </span>
        </motion.h2>
        <p className="text-center text-gray-400 mb-8">Elite titles dominating the charts.</p>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularGames.map(game => (
              <GameCard key={game.id} game={game} onClick={() => navigate(`/game/${game.id}`)} />
            ))}
          </div>
          {/* Trending Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="hidden lg:block bg-dark-card/50 backdrop-blur-sm rounded-2xl p-4 border border-neon-teal/30 h-fit sticky top-20"
          >
            <h3 className="text-xl font-bold text-neon-teal mb-4 flex items-center space-x-2">
              <Flame className="w-5 h-5 text-orange-400" />
              <span>Hot Drops</span>
            </h3>
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=400&fit=crop" alt="Hot Game" className="w-full rounded-xl" loading="lazy" />
              <h4 className="text-white font-semibold">Apex Outbreak</h4>
              <p className="text-gray-400 text-sm">This week's frenzy</p>
              <div className="flex items-center space-x-1 text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <span>4.7</span>
              </div>
            </div>
          </motion.div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate('/all-games')} 
          className="mx-auto mt-8 block bg-neon-teal hover:bg-neon-purple px-8 py-3 rounded-xl text-white font-semibold transition-all glow-effect"
        >
          View All Titles →
        </motion.button>
      </section>

      <Newsletter />
    </div>
  );
};

export default Home;