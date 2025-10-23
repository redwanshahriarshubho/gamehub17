import { GamepadIcon } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 text-white py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <GamepadIcon className="w-6 h-6 text-purple-400" />
          <span className="text-xl font-bold">GameHub</span>
        </div>
        <p className="text-gray-400">© 2025 GameHub. All rights reserved.</p>
        <p className="text-gray-500 text-sm mt-2">Discover and support indie game developers</p>
      </div>
    </footer>
  );
};

export default Footer;