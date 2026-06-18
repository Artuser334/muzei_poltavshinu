import React, { useState, useEffect } from 'react';

function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/news')
      .then(res => res.json())
      .then(data => setNews(data))
      .catch(err => console.error("Помилка завантаження новин:", err));
  }, []);

  return (
    <section className="news-section">
      <h2>Останні новини порталу</h2>
      <div className="news-grid">
        {news.length === 0 ? (
          <p>Новини завантажуються...</p>
        ) : (
          news.map(item => (
            <article key={item.id} className="news-card">
              <div className="news-img-holder">
                <img src={item.image_url || 'https://via.placeholder.com/300x200'} alt={item.title} />
              </div>
              <div className="news-body">
                <h3>{item.title}</h3>
                <p>{item.content.substring(0, 120)}...</p>
                <span className="news-date">{new Date(item.created_at).toLocaleDateString('uk-UA')}</span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default News;