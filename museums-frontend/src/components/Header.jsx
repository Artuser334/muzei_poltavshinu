import React, { useState } from 'react';

function Header({ setActivePage, activePage }) {
  // Стан для відстеження: відкрите меню на мобільному чи закрите
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    setActivePage(page);
    setIsMenuOpen(false); // Закриваємо меню після кліку 
  };

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Логотип сайту */}
        <div className="logo" onClick={() => handleNavClick('home')}>
          <span className="logo-icon">🏛️</span>
          <span className="logo-text">Музеї Полтавщини</span>
        </div>

        {/* Кнопка трьох ліній для мобільних екранів */}
        <button 
          className={`menu-toggle ${isMenuOpen ? 'open' : ''}`} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Переключити меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Навігаційне меню  */}
        <nav className={`navigation ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li className={activePage === 'home' ? 'active-link' : ''} onClick={() => handleNavClick('home')}>Головна</li>
            <li className={activePage === 'about' ? 'active-link' : ''} onClick={() => handleNavClick('about')}>Про сайт</li>
            <li className={activePage === 'gallery' ? 'active-link' : ''} onClick={() => handleNavClick('gallery')}>Галерея картинок</li>
            <li className={activePage === 'news' ? 'active-link' : ''} onClick={() => handleNavClick('news')}>Новини</li>
            <li className={activePage === 'contacts' ? 'active-link' : ''} onClick={() => handleNavClick('contacts')}>Контакти</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;