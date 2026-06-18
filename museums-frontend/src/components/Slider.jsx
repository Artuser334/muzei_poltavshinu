import React, { useState, useEffect } from 'react';

function Slider() {
  // Дані для слайдів 
  const slides = [
    {
      id: 1,
      image: '/images/kraeznavchyi.jpg', 
      title: 'Полтавський краєзнавчий музей',
      description: 'Унікальний будинок земства в стилі українського модерну, створений Василем Кричевським.'
    },
    {
      id: 2,
      image: '/images/muz_gonchar.jpg',
      title: 'Музей-заповідник українського гончарства в Опішному',
      description: 'Всесвітньо відомий центр та столиця української кераміки.'
    },
    {
      id: 3,
      image: '/images/Kotlarevskuy.jpg',
      title: 'Музей-садиба Івана Котляревського',
      description: 'Острів українського побуту XVIII століття в самому серці Полтави.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Автоматичне перемикання слайдів кожні 5 секунд
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(timer); // Очищення таймера при виході з компонента
  }, [slides.length]);

  // Функції для ручного перемикання стрілками
  const nextSlide = () => {
    setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);
  };

  return (
    <div className="slider-container">
      {/* Кнопка "Назад" */}
      <button className="slider-arrow prev" onClick={prevSlide}>&#10094;</button>

      {/* Слайди */}
      {slides.map((slide, index) => (
        <div 
          className={`slide ${index === currentSlide ? 'slide-active' : ''}`} 
          key={slide.id}
        >
          {index === currentSlide && (
            <>
              <img src={slide.image} alt={slide.title} className="slide-image" />
              <div className="slide-content">
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Кнопка "Вперед" */}
      <button className="slider-arrow next" onClick={nextSlide}>&#10095;</button>

      {/* Точки знизу (індикатори слайдів) */}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <span 
            key={index} 
            className={`dot ${index === currentSlide ? 'dot-active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Slider;