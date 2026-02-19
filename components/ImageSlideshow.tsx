
import React, { useState, useEffect } from 'react';

const images = [
  "https://i.ibb.co/xtsqQddt/IMG-20260213-WA0064.jpg",
  "https://i.ibb.co/hxjBjxs7/IMG-20260213-WA0065.jpg",
  "https://i.ibb.co/chKMmFdM/46ff5ca6992e192ae5c8f184a9610f7d.jpg",
  "https://i.ibb.co/YFH7C35T/Pink-Purple-Blue-Gradient-Modern-and-Cool-Podcast-Instagram-Post-16.png",
  "https://i.ibb.co/YBZkZ2Qy/1723759224331.jpg",
  "https://i.ibb.co/wZTW1dVw/11391493-7-jpegaba4c12c0307ac56aedf5e7b2dadf69b.jpg",
  "https://i.ibb.co/Ps2qrcf5/46ff5ca6992e192ae5c8f184a9610f7d.jpg"
];

export const ImageSlideshow: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // 5 seconds per slide for a relaxed luxury feel

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full group overflow-hidden bg-slate-900">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-[2s] ease-in-out transform ${
            index === currentIndex 
              ? 'opacity-100 scale-100 z-10' 
              : 'opacity-0 scale-110 z-0'
          }`}
        >
          <img
            src={img}
            alt={`Luxury Fabric Showcase ${index + 1}`}
            className={`w-full h-full object-cover transition-transform duration-[10s] ease-linear ${
              index === currentIndex ? 'scale-110' : 'scale-100'
            }`}
          />
          {/* Elegant Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20"></div>
        </div>
      ))}
      
      {/* Decorative Corner Borders */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-yellow-500/50 z-20"></div>
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-yellow-500/50 z-20"></div>
      
      {/* Navigation Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="group py-2"
            aria-label={`Go to slide ${index + 1}`}
          >
            <div className={`h-1 transition-all duration-500 rounded-full ${
              index === currentIndex 
                ? 'bg-yellow-500 w-8 shadow-[0_0_15px_rgba(234,179,8,0.8)]' 
                : 'bg-white/20 w-4 group-hover:bg-white/40'
            }`} />
          </button>
        ))}
      </div>

      {/* Floating Status Badge */}
      <div className="absolute top-6 right-6 z-30">
        <div className="glass-dark px-4 py-1.5 rounded-full border border-yellow-500/30 flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(234,179,8,0.8)]"></div>
          <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest">In Stock</span>
        </div>
      </div>
    </div>
  );
};
