import React from 'react';

function Footer() {
  
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Ліва частина: інформація про курс / автора */}
        <div className="footer-info">
          <p>© {currentYear} Інформаційний портал «Найвідоміші музеї Полтавщини»</p>
          <p className="footer-subtext">Курсова робота з дисципліни «Веб-програмування та веб-дизайн»</p>
        </div>

        {/* Права частина: посилання на корисні ресурси або соцмережі */}
        <div className="footer-links">
          <a href="https://www.culture.pl.ua" target="_blank" rel="noopener noreferrer">Департамент культури</a>
          <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">Google Карти</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;