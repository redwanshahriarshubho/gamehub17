import { useState } from 'react';
import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Mock API call
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
    setEmail('');
  };

  return (
    <section className="bg-gradient-to-r from-neon-purple/20 to-neon-teal/20 rounded-xl p-8 mb-12">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="mb-4"
        >
          <Mail className="w-12 h-12 text-neon-teal mx-auto" />
        </motion.div>
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="text-3xl font-bold text-white mb-4"
        >
          Stay in the Loop!
        </motion.h2>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 mb-6"
        >
          Get exclusive drops, betas, and dev updates straight to your inbox.
        </motion.p>
        <form onSubmit={handleSubscribe} className="flex gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-lg bg-dark-card/50 text-white border border-neon-purple/50 focus:border-neon-teal focus:outline-none transition-colors"
          />
          <button
            type="submit"
            className="bg-neon-teal hover:bg-neon-purple px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Subscribe
          </button>
        </form>
        {subscribed && (
          <motion.p 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-green-400 mt-4"
          >
            Locked in! 🎮 Check your inbox.
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default Newsletter;