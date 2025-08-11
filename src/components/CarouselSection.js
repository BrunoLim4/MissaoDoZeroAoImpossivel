import React, { useRef, useState, useEffect, useCallback } from 'react';
import './CarouselSection.css';

const CarouselSection = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const items = [
    { id: 1, title: 'Perfeito para Advogados', description: 'Advocacia completo para o seu sucesso online.', imageUrl: process.env.PUBLIC_URL + '/img/advocacia.jpg' },
    { id: 2, title: 'Perfeito para Academias', description: 'Alcance o topo das buscas com técnicas avançadas.', imageUrl: '/img/academia.jpg' },
    { id: 3, title: 'Excelente para proficionais da Saude', description: 'Campanhas de anúncios que geram resultados.', imageUrl: '/img/Saude.jpg' },
    { id: 4, title: 'Otimo para converter em vendas', description: 'Conteúdo relevante que engaja e converte.', imageUrl: '/img/barbearia.jpg' },
    { id: 5, title: 'Feito para Desenvolvedores', description: 'Sites modernos, rápidos e otimizados.', imageUrl: '/img/Programador.jpg' },
    { id: 6, title: 'Excelente para E-commerce', description: 'Insights poderosos para tomadas de decisão.', imageUrl: '/img/ecommerce.jpg' },
    { id: 7, title: 'Pronto pra converter', description: 'Orientação especializada para seu negócio.', imageUrl: '/img/filmmaker.jpg' },
    { id: 8, title: 'Ótimo para vendas', description: 'Estratégias que impulsionam sua marca.', imageUrl: '/img/imobiliaria.jpg' },
    { id: 9, title: 'Perfeito pro Marketing', description: 'Criações visuais que encantam e vendem.', imageUrl: '/img/marketing.jpg' },
    { id: 10, title: 'Produto extremamente Sofistcado', description: 'Imagens de alta qualidade para seu negócio.', imageUrl: '/img/produtoSofisticado.jpg' }
  ];

  const scrollDebounceTimeout = useRef(null);

  // Função para centralizar um item específico
  const scrollToItem = useCallback((index) => {
    const container = carouselRef.current;
    if (!container) return;

    const itemElements = Array.from(container.children);
    const targetItem = itemElements[index];

    if (targetItem) {
      const itemWidth = targetItem.offsetWidth;
      const containerWidth = container.offsetWidth;
      // Calcula a posição de scroll para centralizar o item
      const scrollLeft = targetItem.offsetLeft - (containerWidth / 2) + (itemWidth / 2);

      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  }, []);

  // Monitora o scroll para atualizar o item ativo
  const handleScroll = useCallback(() => {
    // Adiciona um debounce para evitar múltiplos updates enquanto o usuário rola
    clearTimeout(scrollDebounceTimeout.current);
    scrollDebounceTimeout.current = setTimeout(() => {
      const container = carouselRef.current;
      if (!container) return;

      const itemElements = Array.from(container.children);
      let closestItemIndex = 0;
      let minDistance = Infinity;

      itemElements.forEach((item, index) => {
        const itemCenter = item.offsetLeft + (item.offsetWidth / 2);
        const containerCenter = container.scrollLeft + (container.offsetWidth / 2);
        const distance = Math.abs(itemCenter - containerCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestItemIndex = index;
        }
      });

      if (closestItemIndex !== activeIndex) {
        setActiveIndex(closestItemIndex);
      }
    }, 150); // Ajuste o debounce conforme a fluidez desejada
  }, [activeIndex]);

  // Efeito para centralizar o item ativo quando o componente é montado ou activeIndex muda
  useEffect(() => {
    scrollToItem(activeIndex);
  }, [activeIndex, scrollToItem]);

  // Efeito para adicionar e remover o event listener de scroll
  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll);
    return () => {
      container.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollDebounceTimeout.current); // Limpa debounce ao desmontar
    };
  }, [handleScroll]);

  return (
    <section id="carrossel" className="carousel-section">
      <div className="carousel-header">
        <h2>Pacote Missão: 10 landing-pages</h2>
        <p className="carousel-description">
          Descubra como podemos impulsionar sua presença online com pacotes personalizados e focados em resultados.
        </p>
      </div>

      <div className="carousel-main-container">
        <button
          className="carousel-nav-arrow left"
          onClick={() => scrollToItem(Math.max(0, activeIndex - 1))}
          disabled={activeIndex === 0}
        >
          &#x2039; {/* Left Chevron */}
        </button>

        <div className="carousel" ref={carouselRef} onScroll={handleScroll}>
          {items.map((item, i) => (
            <div
              className={`carousel-item ${i === activeIndex ? 'active' : ''}`}
              key={item.id}
              onClick={() => scrollToItem(i)}
            >
              <img src={item.imageUrl} alt={item.title} className="carousel-item-image" />
              <div className="carousel-item-details">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-nav-arrow right"
          onClick={() => scrollToItem(Math.min(items.length - 1, activeIndex + 1))}
          disabled={activeIndex === items.length - 1}
        >
          &#x203A; {/* Right Chevron */}
        </button>
      </div>

      <div className="carousel-indicators">
        {items.map((_, i) => (
          <span
            key={i}
            className={`indicator-dot ${i === activeIndex ? 'active' : ''}`}
            onClick={() => scrollToItem(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default CarouselSection;