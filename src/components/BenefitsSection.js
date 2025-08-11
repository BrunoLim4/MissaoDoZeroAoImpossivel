import React from 'react';
import './BenefitsSection.css';
import { FaCode, FaPaintBrush, FaLightbulb } from 'react-icons/fa';

function BenefitsSection() {
  return (
    <section id="benefits" className="benefits">
      <h5>Ganhe dinheiro com design pronto e profissional!</h5>
      <h2>Um grande passo na sua <br /> carreira tech</h2>
      <div className="cards">
        <div className="cardbenefits">
          <FaCode className="icon" />
          <p>Crie aplicações web fantásticas e construa um portfólio alinhado com o mercado.</p>
        </div>
        <div className="cardbenefits">
          <FaPaintBrush className="icon" />
          <p className='text-p'>Desenvolva designs incríveis e melhore a experiência do usuário.</p>
        </div>
        <div className="cardbenefits">
          <FaLightbulb className="icon" />
          <p>Implemente soluções digitais inovadoras para um público corporativo diverso.</p>
        </div>
      </div>
      <button className="blue-button">EM BREVE</button>
    </section>
  );
}

export default BenefitsSection;
