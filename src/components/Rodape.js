import React from 'react';
import './Rodape.css';

const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00bfff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);


const Rodape = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="news-icon-wrapper">
          <img src={process.env.PUBLIC_URL + 
'/img/news.png'} alt="Capa do eBook Missão: Do Zero ao Profissional" className="rodape-image" />
        </div>
        <div className="divider-wrapper">
          <div className="divider"></div>
        </div>
        <div className="social-icons-wrapper">
          <InstagramIcon />
        </div>
      </div>
    </footer>
  );
};

export default Rodape;