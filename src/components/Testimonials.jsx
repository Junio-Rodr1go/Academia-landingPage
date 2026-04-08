import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  { 
    name: 'Carlos Silva', 
    result: '-15kg em 3 meses', 
    text: 'Mudei completamente minha vida! A estrutura e os profissionais são incríveis. Consegui resultados que nunca imaginei possível.', 
    rating: 5, 
    image: 'https://randomuser.me/api/portraits/men/32.jpg' 
  },
  { 
    name: 'Mariana Santos', 
    result: 'Ganho de massa + definição', 
    text: 'Melhor academia que já treinei. Equipamentos novos, ambiente motivador e professores atenciosos.', 
    rating: 5, 
    image: 'https://randomuser.me/api/portraits/women/44.jpg' 
  },
  { 
    name: 'Rafael Lima', 
    result: 'Hipertrofia + saúde', 
    text: 'Os planos são acessíveis e valem cada centavo. O acompanhamento profissional faz toda diferença.', 
    rating: 5, 
    image: 'https://randomuser.me/api/portraits/men/75.jpg' 
  }
];

const Testimonials = () => {
  const styles = {
    section: {
      padding: '96px 0',
      background: 'linear-gradient(to bottom, #111827, #000000)'
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '64px'
    },
    badge: {
      color: '#dc2626',
      fontWeight: 600,
      letterSpacing: '1px',
      fontSize: '14px',
      textTransform: 'uppercase'
    },
    title: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 'bold',
      marginTop: '12px',
      marginBottom: '16px'
    },
    divider: {
      width: '96px',
      height: '4px',
      background: '#dc2626',
      margin: '0 auto'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '32px'
    },
    card: {
      position: 'relative',
      background: 'rgba(31, 41, 55, 0.4)',
      backdropFilter: 'blur(8px)',
      padding: '24px',
      borderRadius: '16px',
      border: '1px solid #374151',
      transition: 'all 0.3s ease'
    },
    quoteIcon: {
      position: 'absolute',
      bottom: '16px',
      right: '16px',
      opacity: 0.1
    },
    profile: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '20px'
    },
    avatar: {
      width: '56px',
      height: '56px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '2px solid #dc2626'
    },
    name: {
      fontWeight: 'bold',
      fontSize: '18px',
      marginBottom: '4px'
    },
    result: {
      color: '#fca5a5',
      fontSize: '14px',
      fontWeight: 500
    },
    stars: {
      display: 'flex',
      gap: '4px',
      marginBottom: '16px'
    },
    text: {
      color: '#d1d5db',
      fontStyle: 'italic',
      lineHeight: 1.6
    }
  };

  return (
    <section id="depoimentos" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} className="animate-fade-in">
          <span style={styles.badge}>DEPOIMENTOS REAIS</span>
          <h2 style={styles.title}>O que nossos alunos dizem</h2>
          <div style={styles.divider}></div>
        </div>
        
        <div style={styles.grid}>
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              style={styles.card}
              className="animate-fade-in"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgba(220, 38, 38, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#374151';
              }}
            >
              <Quote size={48} style={styles.quoteIcon} />
              <div style={styles.profile}>
                <img src={test.image} alt={test.name} style={styles.avatar} />
                <div>
                  <h4 style={styles.name}>{test.name}</h4>
                  <p style={styles.result}>{test.result}</p>
                </div>
              </div>
              <div style={styles.stars}>
                {[...Array(test.rating)].map((_, i) => <Star key={i} size={18} fill="#dc2626" color="#dc2626" />)}
              </div>
              <p style={styles.text}>"{test.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;