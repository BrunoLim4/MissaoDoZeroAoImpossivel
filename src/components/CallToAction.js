import React from 'react';
import './CallToAction.css';

function CallToAction() {
  return (
    <section id="ebooks" className="cta">
      <div className="cta-box">
        <div className="cta-img">
          <img src="/img/ebook.png" alt="Capa do eBook Missão: Do Zero ao Profissional" className="cta-image" />
        </div>
        <div className="cta-text">
          <h3>Comece sua jornada no Front-End agora!</h3>
          <p>Domine HTML, CSS e JavaScript do zero ao profissional e baixe gratuitamente o nosso eBook exclusivo.</p>
          <a href="#download" className="cta-btn">EM BREVE</a>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
