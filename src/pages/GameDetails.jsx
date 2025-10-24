import { useParams, Navigate } from 'react-router-dom';
import { Star, Download } from 'lucide-react';
import { gamesData } from '../data/gamesData';

const GameDetails = () => {
  const { id } = useParams();
  const game = gamesData.find(g => g.id === id);

  if (!game) {
    return <Navigate to="/404" />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl">
        <img src={game.coverPhoto} alt={game.title} className="w-full h-96 object-cover" />
        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{game.title}</h1>
              <p className="text-purple-400 text-lg">{game.developer}</p>
            </div>
            <div className="flex items-center space-x-2 bg-yellow-500/20 px-4 py-2 rounded-lg">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <span className="text-2xl font-bold text-white">{game.ratings}</span>
            </div>
          </div>

          <div className="mb-6">
            <span className="bg-purple-600 px-4 py-2 rounded-full text-white font-semibold">
              {game.category}
            </span>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">{game.description}</p>

          <a
            href={game.downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-lg text-white font-bold text-lg transition-all transform hover:scale-105"
          >
            <Download className="w-6 h-6" />
            <span>Download Game</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default GameDetails;