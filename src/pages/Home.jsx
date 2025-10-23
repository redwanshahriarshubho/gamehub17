import { useNavigate } from 'react-router-dom';
import { gamesData } from '../data/gamesData';
import Banner from '../components/Banner';
import GameCard from '../components/GameCard';
import Newsletter from '../components/Newsletter';

const Home = () => {
  const navigate = useNavigate();
  const popularGames = [...gamesData]
    .sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings))
    .slice(0, 3);

  return (
    <div className="space-y-12">
      <Banner />
      
      <section>
        <h2 className="text-4xl font-bold text-white mb-8 text-center">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Popular Games
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularGames.map(game => (
            <GameCard
              key={game.id}
              game={game}
              onClick={() => navigate(`/game/${game.id}`)}
            />
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default Home;