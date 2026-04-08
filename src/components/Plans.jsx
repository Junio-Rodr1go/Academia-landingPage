import React from 'react';
import { CheckCircle, Crown } from 'lucide-react';

const plans = [
  { 
    name: 'PLANO START', 
    price: '89,90', 
    period: 'mês', 
    features: ['Acesso Livre', 'Avaliação Física', 'App exclusivo', 'Área de musculação'], 
    popular: false 
  },
  { 
    name: 'PLANO BLACK', 
    price: '129,90', 
    period: 'mês', 
    features: ['Tudo do Start +', 'Aulas de Grupo', 'Personal online', 'Área VIP', 'Toalha inclusa'], 
    popular: true 
  },
  { 
    name: 'PLANO PRO', 
    price: '199,90', 
    period: 'mês', 
    features: ['Tudo do Black +', 'Personal presencial', 'Nutricionista', 'Massagem pós-treino', 'Acesso 24h'], 
    popular: false 
  }
];

const Plans = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const styles = {
    section: {
      padding: '96px 0',
      backgroundColor: '#000000'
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
      backgroundColor: '#111827',
      borderRadius: '16px',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    },
    popularBadge: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      backgroundColor: '#dc2626',
      color: 'white',
      padding: '4px 12px',
      borderRadius: '50px',
      fontSize: '12px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      zIndex: 1
    },
    cardHeader: {
      padding: '32px',
      textAlign: 'center'
    },
    cardHeaderStart: {
      background: 'linear-gradient(135deg, #374151, #111827)'
    },
    cardHeaderBlack: {
      background: 'linear-gradient(135deg, #dc2626, #991b1b)'
    },
    cardHeaderPro: {
      background: 'linear-gradient(135deg, #6b21a5, #4c1d95)'
    },
    planName: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '16px'
    },
    price: {
      fontSize: '48px',
      fontWeight: 'bold'
    },
    pricePeriod: {
      fontSize: '16px',
      color: '#9ca3af'
    },
    cardBody: {
      padding: '32px'
    },
    features: {
      listStyle: 'none',
      marginBottom: '32px'
    },
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '16px',
      color: '#d1d5db'
    },
    button: {
      width: '100%',
      padding: '12px',
      borderRadius: '50px',
      fontWeight: 'bold',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    }
  };

  const getHeaderStyle = (planName) => {
    if (planName === 'PLANO START') return styles.cardHeaderStart;
    if (planName === 'PLANO BLACK') return styles.cardHeaderBlack;
    return styles.cardHeaderPro;
  };

  return (
    <section id="planos" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} className="animate-fade-in">
          <span style={styles.badge}>INVESTIMENTO</span>
          <h2 style={styles.title}>Planos Feitos Para Você</h2>
          <div style={styles.divider}></div>
        </div>
        
        <div style={styles.grid}>
          {plans.map((plan, idx) => (
            <div
              key={idx}
              style={styles.card}
              className="animate-fade-in"
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {plan.popular && (
                <div style={styles.popularBadge}>
                  <Crown size={14} /> MAIS POPULAR
                </div>
              )}
              <div style={{ ...styles.cardHeader, ...getHeaderStyle(plan.name) }}>
                <h3 style={styles.planName}>{plan.name}</h3>
                <div>
                  <span style={styles.price}>R$ {plan.price}</span>
                  <span style={styles.pricePeriod}>/{plan.period}</span>
                </div>
              </div>
              <div style={styles.cardBody}>
                <ul style={styles.features}>
                  {plan.features.map((feature, i) => (
                    <li key={i} style={styles.featureItem}>
                      <CheckCircle size={18} color="#dc2626" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  style={{
                    ...styles.button,
                    background: plan.popular ? '#dc2626' : '#1f2937',
                    color: 'white'
                  }}
                  onClick={() => scrollToSection('contato')}
                  onMouseEnter={(e) => {
                    if (plan.popular) {
                      e.target.style.background = '#b91c1c';
                    } else {
                      e.target.style.background = '#374151';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (plan.popular) {
                      e.target.style.background = '#dc2626';
                    } else {
                      e.target.style.background = '#1f2937';
                    }
                  }}
                >
                  ASSINAR AGORA
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;