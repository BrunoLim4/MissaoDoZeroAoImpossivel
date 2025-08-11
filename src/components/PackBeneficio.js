import React from 'react';
import './PackBeneficios.css';
import { FaCheck } from 'react-icons/fa';

const PackBeneficio = () => {
  return (
    <section id="compra" className="pack-section">
      <h2 className="pack-title">O QUE VOCÊ GANHA COM ESSE PACK?</h2>
      <div className="pack-wrapper">
        <div className="pack-image">
          <img src={process.env.PUBLIC_URL + '/img/figma.png'} alt="Ebook cover" />
        </div>
        <div className="pack-benefits">
          <ul>
            <li><FaCheck className="check-icon" /> 10 modelos prontos para conversão</li>
            <li><FaCheck className="check-icon" /> Totalmente responsivos (funcionam em celular, tablet e PC)</li>
            <li><FaCheck className="check-icon" /> Design moderno e atrativo</li>
            <li><FaCheck className="check-icon" /> Fácil de personalizar com HTML/CSS</li>
            <li><FaCheck className="check-icon" /> Economize horas de trabalho e dinheiro com designers</li>
            <li><FaCheck className="check-icon" /> Ideal para afiliados, produtos próprios ou agências</li>
          </ul>
          <button className="buy-button">EM BREVE</button>
        </div>
      </div>
      <div className="pack-footer">
        <p className="secure-text">🔒 Compra 100% segura e garantia de satisfação</p>
        <p className="fine-print">
          Se por qualquer motivo você não estiver satisfeito em até 7 dias, devolvemos seu dinheiro. Sem perguntas.
        </p>
      </div>
    </section>
  );
};

export default PackBeneficio;