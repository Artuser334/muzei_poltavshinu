import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Slider from './components/Slider';
import News from './components/News';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [museums, setMuseums] = useState([]);

  // Завантажуємо список музеїв з нашого REST-API для галереї/контактів
  useEffect(() => {
    fetch('http://localhost:5000/api/museums')
      .then(res => res.json())
      .then(data => setMuseums(data))
      .catch(err => console.error("Помилка завантаження музеїв:", err));
  }, []);

  return (
    <div className="site-wrapper">
      <Header setActivePage={setActivePage} activePage={activePage} />
      
      <main className="main-content">
        {activePage === 'home' && (
          <>
            <Slider />
            <News />
          </>
        )}

        {activePage === 'about' && (
          <section className="page-section">
            <h2>Про сайт</h2>
            <p>Цей портал створений для ознайомлення з унікальною культурною спадщиною Полтавщини. Тут зібрані найвідоміші музеї, інформація про їхні експонати, актуальні новини та події.</p>
          </section>
        )}

        {activePage === 'gallery' && (
          <section className="page-section">
            <h2>Галерея картинок</h2>
            <div className="gallery-grid">
              {museums.map(museum => (
                <div key={museum.id} className="gallery-item">
                  <img src={museum.image_url || 'https://via.placeholder.com/400x300'} alt={museum.name} />
                  <h3>{museum.name}</h3>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === 'news' && (
          <section className="page-section">
            <h2>Всі новини</h2>
            <News allNews={true} />
          </section>
        )}

        {activePage === 'contacts' && (
          <section className="page-section">
            <h2>Контакти</h2>
            <div className="contacts-container">
              <div className="contacts-info">
                <p><strong>Адреса підтримки:</strong> м. Полтава, вул. Небесної Сотні</p>
                <p><strong>Email:</strong> info@museums.pl.ua</p>
                <p><strong>Телефон:</strong> +38 (0532) 50-00-00</p>
              </div>
              {/* Інтеграція Google Карти через iframe*/}
              <div className="map-container">
                <iframe 
                  title="Google Map Poltava Museums"
                  src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d41363.53569850221!2d34.52495634063259!3d49.58413693246736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1z0LzRg9C30LXRliDQv9C-0LvRgtCw0LLQuA!5e0!3m2!1suk!2sua!4v1710000000000!5m2!1suk!2sua" 
                  width="100%" 
                  height="350" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;