import { motion } from 'framer-motion';

const Deals = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
        <span className="bg-gradient-to-r from-neon-teal to-orange-500 bg-clip-text text-transparent">
          Flash Drops
        </span>
      </h1>
      <p className="text-center text-gray-400 mb-8">Limited-time steals—grab before they vanish.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Mock 6 deals as cards */}
        {[...Array(6)].map((_, i) => (
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-dark-card p-6 rounded-xl border border-neon-teal/30 text-center"
          >
            <h3 className="text-xl font-bold text-white mb-2">Deal #{i+1}</h3>
            <p className="text-gray-400 mb-4">50% off epic title—ends soon!</p>
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-lg text-white font-bold">
              Claim Now
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Deals;