import React from 'react';
import { ArrowRight, Play, Zap } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const styles = {
    hero: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px',
      overflow: 'hidden'
    },
    overlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to right, black, rgba(0,0,0,0.8), transparent)',
      zIndex: 1
    },
    background: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      transform: 'scale(1.1)'
    },
    content: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px',
      width: '100%'
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: 'rgba(220, 38, 38, 0.2)',
      backdropFilter: 'blur(8px)',
      padding: '8px 16px',
      borderRadius: '50px',
      border: '1px solid rgba(220, 38, 38, 0.3)',
      marginBottom: '24px'
    },
    title: {
      fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
      fontWeight: 900,
      lineHeight: 1.2,
      marginBottom: '24px'
    },
    titleRed: {
      color: '#dc2626'
    },
    description: {
      fontSize: 'clamp(1rem, 4vw, 1.25rem)',
      color: '#d1d5db',
      marginBottom: '32px',
      maxWidth: '600px'
    },
    buttons: {
      display: 'flex',
      gap: '16px',
      marginBottom: '48px',
      flexWrap: 'wrap'
    },
    stats: {
      display: 'flex',
      gap: '48px',
      flexWrap: 'wrap'
    },
    statNumber: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#dc2626'
    },
    statLabel: {
      fontSize: '14px',
      color: '#9ca3af'
    }
  };

  return (
    <section id="inicio" style={styles.hero}>
      <div style={styles.overlay}></div>
      <div style={styles.background}></div>
      
      <div style={styles.content}>
        <div className="animate-slide-left">
          <div style={styles.badge}>
            <Zap size={18} color="#dc2626" />
            <span style={{ color: '#fca5a5', fontSize: '14px', fontWeight: 600 }}>MAIS DE 2000 ALUNOS ATIVOS</span>
          </div>
          
          <h1 style={styles.title}>
            TRANSFORME SEU <span style={styles.titleRed}>CORPO</span><br/>
            E SUA <span style={styles.titleRed}>MENTE</span>
          </h1>
          
          <p style={styles.description}>
            Treine com os melhores equipamentos, profissionais qualificados e uma comunidade que te impulsiona para o próximo nível.
          </p>
          
          <div style={styles.buttons}>
            <button className="btn-primary" onClick={() => scrollToSection('contato')}>
              COMEÇAR AGORA <ArrowRight size={20} />
            </button>
            <button onClick={e => {
              window.open('https://www.youtube.com/watch?v=B4VTm9nLN9I', '_blank')
            }} 
            className="btn-secondary">
              <Play size={20} /> VER TOUR
            </button>
          </div>
          
          <div style={styles.stats}>
            <div><span style={styles.statNumber}>+2000</span><p style={styles.statLabel}>Alunos ativos</p></div>
            <div><span style={styles.statNumber}>50+</span><p style={styles.statLabel}>Aulas semanais</p></div>
            <div><span style={styles.statNumber}>24/7</span><p style={styles.statLabel}>Acesso premium</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;