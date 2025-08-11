import React from 'react';
import './PackCompra.css';

const ProductPage = () => {
  return (
    <div className="container">
      {/* Container para o empilhamento dos cards */}
      <div className="card-stack">
        <div className="card">
          <img src="/img/ebook.png" alt="Capa do eBook Missão: Do Zero ao Profissional" className="card-image" />
        </div>
        <div className="card">
          <img src="/img/ebook.png" alt="Capa do eBook Missão: Do Zero ao Profissional" className="card-image" />
        </div>
        <div className="card">
          <img src="/img/ebook.png" alt="Capa do eBook Missão: Do Zero ao Profissional" className="card-image" />
        </div>
      </div>

      {/* Container para o texto e o botão */}
      <div className="cta-container">
        <p>Adquira agora o seu pack e</p>
        <p>comece a vender hoje mesmo!</p>
        <button className="buy-button">Adquirir por 27,90</button>
      </div>
    </div>
  );
};

export default ProductPage;