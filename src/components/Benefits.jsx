import React from 'react';
import { Dumbbell, Users, Clock, Trophy } from 'lucide-react';

const benefits = [
  { icon: <Dumbbell size={36} />, title: 'Equipamentos Modernos', desc: 'Aparelhos de última geração para máximo resultado' },
  { icon: <Users size={36} />, title: 'Profissionais Qualificados', desc: 'Personal trainers e nutricionistas à disposição' },
  { icon: <Clock size={36} />, title: 'Horário Flexível', desc: 'Funcionamento das 5h à 00h, todos os dias' },
  { icon: <Trophy size={36} />, title: 'Resultados Garantidos', desc: 'Metodologia comprovada com acompanhamento' }
];

const Benefits = () => {
  const styles = {
    section: {
      padding: '96px 0',
      background: 'linear-gradient(to bottom, #000000, #111827)'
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
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '32px'
    },
    card: {
      background: 'rgba(31, 41, 55, 0.5)',
      backdropFilter: 'blur(8px)',
      padding: '32px',
      borderRadius: '16px',
      border: '1px solid #374151',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    icon: {
      color: '#dc2626',
      marginBottom: '20px'
    },
    cardTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '12px'
    },
    cardDesc: {
      color: '#9ca3af',
      lineHeight: 1.6
    }
  };

  return (
    <section id="beneficios" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} className="animate-fade-in">
          <span style={styles.badge}>POR QUE ESCOLHER A IRONFORGE</span>
          <h2 style={styles.title}>Benefícios Exclusivos</h2>
          <div style={styles.divider}></div>
        </div>
        
        <div style={styles.grid}>
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              style={styles.card}
              className="animate-fade-in"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.borderColor = 'rgba(220, 38, 38, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#374151';
              }}
            >
              <div style={styles.icon}>{benefit.icon}</div>
              <h3 style={styles.cardTitle}>{benefit.title}</h3>
              <p style={styles.cardDesc}>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;