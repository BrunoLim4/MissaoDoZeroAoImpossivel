import React from 'react';
import './HeroSection.css';
import './Header.css'; 
import { FaArrowDown } from 'react-icons/fa';

function HeroSection() {
  return (
    
    <section className="hero">
      <header className="cabecalho">
        <div className="cabecalho-container">
          <a href="/" className="logo-link">
            <img src="/img/missao.logo.png" alt="Logo da Empresa" className="logo" />
          </a>
          
          <nav className="navbar">
            <ul className="nav-list">
              <li className="nav-item"> 
                <a href="#benefits" className="nav-link">Benefícios</a>
              </li>
              <li className="nav-item">
                <a href="#ebooks" className="nav-link">Ebook</a>
              </li>
              <li className="nav-item">
                <a href="#carrossel" className="nav-link">Pack</a>
              </li>
              <li className="nav-item">
                <a href="#compra" className="nav-link">Desafio</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Aprenda a programar <br /> interfaces incríveis!
          </h1>
          <p>
            Acesse o curso completo de Front-End gratuito, adquira seu eBook exclusivo
            sobre padrões de layout e aprenda a criar projetos reais.
          </p>
          <button onClick={() => console.log('Cliquei!')} className="arrow-button">
            <FaArrowDown className="arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

