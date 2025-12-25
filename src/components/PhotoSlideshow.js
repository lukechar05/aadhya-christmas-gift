import React, { useState, useEffect } from 'react';

const PhotoSlideshow = () => {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const photos = [
    '/photo_1a.JPG',
    '/photo_2.jpeg',
    '/photo_3.jpeg',
    '/photo_4.jpeg',
    '/photo_5.JPG',
    '/photo_6.JPG'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPhoto((prev) => (prev + 1) % photos.length);
        setIsTransitioning(false);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, [photos.length]);

  const goToPhoto = (index) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPhoto(index);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="w-full px-4 pt-8 pb-12 md:pt-16 md:pb-16">
      {/* Title */}
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="font-serif text-4xl md:text-6xl mb-2 tracking-tight">
          Merry Christmas
        </h1>
        <p className="text-christmas-red text-sm md:text-base tracking-widest uppercase">
          December 25, 2025
        </p>
      </div>

      {/* Photo Container */}
      <div className="relative w-full aspect-[3/4] md:aspect-[4/3] max-w-2xl mx-auto overflow-hidden bg-white">
        <img
          src={photos[currentPhoto]}
          alt={`Memory ${currentPhoto + 1}`}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />
        
        {/* Photo Counter */}
        <div className="absolute top-4 right-4 bg-white bg-opacity-70 text-black px-3 py-1 text-xs tracking-wider">
          {currentPhoto + 1} / {photos.length}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center gap-3 mt-6">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={() => goToPhoto(index)}
            className={`w-2 h-2 transition-all duration-300 ${
              currentPhoto === index
                ? 'bg-christmas-red w-8'
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
            aria-label={`Go to photo ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default PhotoSlideshow;
