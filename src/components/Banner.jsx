import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { 
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&h=600&fit=crop",
      title: "Dive into Epic Worlds",
      subtitle: "Unleash chaos in battle royales and explore hidden realms",
      cta: "Start Gaming"
    },
    { 
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=600&fit=crop",
      title: "Heroes Await",
      subtitle: "Master agents and legends in tactical showdowns",
      cta: "Join the Fight"
    },
    { 
      image: "https://images.unsplash.com/photo-1611606066011-9c1b7a2a0e1e?w=1920&h=600&fit=crop",
      title: "Forge Your Legacy",
      subtitle: "Build, craft, and conquer in infinite adventures",
      cta: "Explore Now"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[500px] overflow-hidden rounded-2xl group mb-12">
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === currentSlide ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-8 md:px-12">
              <div className="max-w-2xl space-y-6">
                <motion.h2 
                  className="text-4xl md:text-6xl font-bold text-white leading-tight"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {slide.title}
                </motion.h2>
                <motion.p 
                  className="text-xl md:text-2xl text-gray-300"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {slide.subtitle}
                </motion.p>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-r from-neon-teal to-neon-purple hover:from-neon-purple hover:to-neon-teal px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-neon-teal/50 flex items-center space-x-2"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <Play className="w-5 h-5" fill="currentColor" />
                  <span>{slide.cta}</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
      
      {/* Navigation Buttons */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-neon-teal/80 p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-neon-teal/80 p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${index === currentSlide ? 'w-12 bg-neon-teal' : 'w-6 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;