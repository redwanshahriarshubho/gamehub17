import { useState } from 'react';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
    setEmail('');
  };

  return (
    <section className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-8">
      <div className="max-w-2xl mx-auto text-center">
        <Mail className="w-12 h-12 text-purple-300 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-4">Stay Updated!</h2>
        <p className="text-gray-300 mb-6">
          Subscribe to our newsletter and get the latest game releases and updates directly in your inbox.
        </p>
        <form onSubmit={handleSubscribe} className="flex gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white border border-purple-500 focus:outline-none focus:border-purple-400"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Subscribe
          </button>
        </form>
        {subscribed && (
          <p className="text-green-400 mt-4">Thanks for subscribing! 🎮</p>
        )}
      </div>
    </section>
  );
};

export default Newsletter;