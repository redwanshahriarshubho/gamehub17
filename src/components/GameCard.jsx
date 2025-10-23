import { Star } from 'lucide-react';

const GameCard = ({ game, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50"
    >
      <img src={game.coverPhoto} alt={game.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold text-white mb-2 truncate">{game.title}</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-purple-400 text-sm">{game.category}</span>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white font-semibold">{game.ratings}</span>
          </div>
        </div>
        <p className="text-gray-400 text-sm">{game.developer}</p>
      </div>
    </div>
  );
};

export default GameCard;