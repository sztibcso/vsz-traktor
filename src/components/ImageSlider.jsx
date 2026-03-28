import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Képek és feliratok
  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200',
      title: 'Minőségi Traktorok',
      subtitle: 'Új és használt gépek széles választéka',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200',
      title: 'Megbízható Szolgáltatás',
      subtitle: 'Több mint 20 éves tapasztalat',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=1200',
      title: 'Versenyképes Árak',
      subtitle: 'A legjobb ár-érték arány',
    },
  ];

  // Automatikus váltás 5 másodpercenként
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
      {/* Képek */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Kép */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          
          {/* Sötét overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          
          {/* Szöveg */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
              {slide.title}
            </h2>
            <p className="text-xl md:text-2xl animate-fade-in-delay">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}

      {/* Navigációs nyilak */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-all"
        aria-label="Előző kép"
      >
        <FaChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-all"
        aria-label="Következő kép"
      >
        <FaChevronRight size={24} />
      </button>

      {/* Indikátor pontok */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={`${index + 1}. kép megjelenítése`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;