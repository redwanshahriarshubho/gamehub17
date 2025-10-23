import { useNavigate } from 'react-router-dom';
import { gamesData } from '../data/gamesData';
import GameCard from '../components/GameCard';

const AllGames = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8 text-center">
        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          All Games
        </span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gamesData.map(game => (
          <GameCard
            key={game.id}
            game={game}
            onClick={() => navigate(`/game/${game.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default AllGames;