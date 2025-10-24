import { Facebook, Twitter, Youtube, Users } from 'lucide-react';  // Changed Discord to Users

const Footer = () => {
  return (
    <footer className="bg-black/80 backdrop-blur-md text-white py-8 mt-auto border-t border-teal-500/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold text-teal-300">🎮 GameHub</span>
            </div>
            <p className="text-gray-400">Your ultimate destination for next-gen gaming experiences. Dive. Conquer. Connect.</p>
          </div>
          <div>
            <h4 className="text-teal-300 font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-teal-300 transition-colors">Home</a></li>
              <li><a href="/all-games" className="hover:text-teal-300 transition-colors">Gallery</a></li>
              <li><a href="/deals" className="hover:text-teal-300 transition-colors">Deals</a></li>
              <li><a href="#categories" className="hover:text-teal-300 transition-colors">Categories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-teal-300 font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#contact" className="hover:text-teal-300 transition-colors">Contact</a></li>
              <li><a href="#faqs" className="hover:text-teal-300 transition-colors">FAQs</a></li>
              <li><a href="#privacy" className="hover:text-teal-300 transition-colors">Privacy</a></li>
              <li><a href="#terms" className="hover:text-teal-300 transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="text-teal-400 hover:text-teal-300 transition-colors"><Facebook size={24} /></a>
          <a href="#" className="text-teal-400 hover:text-teal-300 transition-colors"><Twitter size={24} /></a>
          <a href="#" className="text-teal-400 hover:text-teal-300 transition-colors"><Youtube size={24} /></a>
          <a href="#" className="text-teal-400 hover:text-teal-300 transition-colors"><Users size={24} /></a>  {/* Users replaces Discord */}
        </div>
        <p className="text-center text-gray-500">© {new Date().getFullYear()} T.M.Redwan Shahriar. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;