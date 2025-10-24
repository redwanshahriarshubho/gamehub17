import { useNavigate } from 'react-router-dom';
import { gamesData } from '../data/gamesData';
import Banner from '../components/Banner';
import GameCard from '../components/GameCard';
import { Fire, Star } from 'lucide-react'; // Add Fire for trending

const Home = () => {
  const navigate = useNavigate();
  const popularGames = [...gamesData]
    .sort((a, b) => b.ratings - a.ratings)
    .slice(0, 3);

  return (
    <div className="space-y-12">
      <Banner />
      
      <section className="relative">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
          <span className="bg-gradient-to-r from-teal-400 to-green-500 bg-clip-text text-transparent">
            Popular Games
          </span>
        </h2>
        <p className="text-center text-gray-400 mb-8">This are popular Games.</p>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
          {/* Trending Sidebar - Hidden on Mobile */}
          <div className="hidden lg:block bg-black/50 backdrop-blur-sm rounded-2xl p-4 border border-teal-500/30 h-fit sticky top-20">
            <h3 className="text-xl font-bold text-teal-300 mb-4 flex items-center space-x-2">
              <Fire className="w-5 h-5 text-orange-400" />
              <span>Trending Now</span>
            </h3>
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d37?w=300&h=400&fit=crop" alt="Apex Legends" className="w-full rounded-xl" />
              <h4 className="text-white font-semibold">Apex Legends</h4>
              <p className="text-gray-400 text-sm">Popular games this week</p>
              <div className="flex items-center space-x-1 text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <span>4.6</span>
              </div>
            </div>
          </div>
        </div>
        <button 
          onClick={() => navigate('/all-games')} 
          className="mx-auto mt-8 block bg-teal-600 hover:bg-teal-700 px-8 py-3 rounded-xl text-white font-semibold transition-all glow-effect"
        >
          View All Games →
        </button>
      </section>
    </div>
  );
};

export default Home;