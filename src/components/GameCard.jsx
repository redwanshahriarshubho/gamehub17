import { Star, TrendingUp } from 'lucide-react';

const GameCard = ({ game, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 border border-gray-800 hover:border-cyan-500/50"
    >
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={game.coverPhoto} 
          alt={game.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center space-x-1 border border-yellow-500/30">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white font-bold text-sm">{game.ratings}</span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-cyan-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white">
          {game.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
          {game.title}
        </h3>
        
        <div className="flex items-center justify-between">
          <p className="text-gray-400 text-sm font-medium">{game.developer}</p>
          <TrendingUp className="w-4 h-4 text-cyan-400" />
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      </div>

      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500 -z-10"></div>
    </div>
  );
};

export default GameCard;