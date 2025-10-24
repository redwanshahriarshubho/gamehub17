import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { 
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&h=600&fit=crop",
      title: "Discover Epic Gaming Experiences",
      subtitle: "Play the best indie games from talented developers worldwide",
      cta: "Explore Games"
    },
    { 
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&h=600&fit=crop",
      title: "Battle Royale Madness",
      subtitle: "Join millions of players in intense multiplayer action",
      cta: "Join Now"
    },
    { 
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&h=600&fit=crop",
      title: "Adventure Awaits",
      subtitle: "Explore mysterious worlds and uncover hidden secrets",
      cta: "Start Adventure"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]); // Fixed: Added missing dependency

  return (
    <div className="relative h-[500px] overflow-hidden rounded-2xl group">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-8 md:px-12">
              <div className="max-w-2xl space-y-6">
                <h2 className="text-5xl md:text-7xl font-black text-white leading-tight animate-fadeIn">
                  {slide.title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-300 animate-fadeIn">
                  {slide.subtitle}
                </p>
                <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-2xl shadow-cyan-500/50 flex items-center space-x-2 animate-fadeIn">
                  <Play className="w-5 h-5" fill="currentColor" />
                  <span>{slide.cta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Buttons */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-cyan-500/80 p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-cyan-500/80 p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === currentSlide ? 'w-12 bg-cyan-400' : 'w-6 bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;