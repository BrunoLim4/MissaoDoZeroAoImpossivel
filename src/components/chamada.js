import React from 'react';
import './chamada.css';

// Importa os ícones do React Icons para um visual profissional
import { FaPalette, FaRocket } from 'react-icons/fa';

function Chamada() {
  return (
    <div className="app-container">
      <header className="header">
        <span className="corretora-text">PACK MISSÃO</span>
        <h1 className="title-text">ADQUIRA LANDING PAGES INCRÍVEIS</h1>
      </header>

      <main className="main-content">
        <p className="description-text">
          Chega de perder tempo com layouts complexos! Nosso pacote oferece 10 templates prontos, 100% responsivos e fáceis de editar, para você começar a vender em minutos e turbinar seu negócio digital.
        </p>

        <button className="cta-button">EM BREVE</button>
      </main>
    </div>
  );
}

export default Chamada;