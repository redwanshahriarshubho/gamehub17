import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&h=400&fit=crop", title: "Discover Amazing Games" },
    { image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=400&fit=crop", title: "Support Indie Developers" },
    { image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&h=400&fit=crop", title: "Build Your Collection" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-96 overflow-hidden rounded-xl">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-transparent flex items-center">
            <div className="container mx-auto px-4">
              <h2 className="text-5xl font-bold text-white mb-4">{slide.title}</h2>
              <p className="text-xl text-gray-200">Your gateway to indie gaming excellence</p>
            </div>
          </div>
        </div>
      ))}
      
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full transition-colors"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>
    </div>
  );
};

export default Banner;