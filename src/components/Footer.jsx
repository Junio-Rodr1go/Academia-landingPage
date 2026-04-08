import React from 'react';
import { Dumbbell } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const styles = {
    footer: {
      backgroundColor: '#0a0a0a',
      borderTop: '1px solid #1f2937',
      padding: '48px 0'
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px'
    },
    content: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '24px'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer'
    },
    logoText: {
      fontSize: '24px',
      fontWeight: 'bold'
    },
    logoRed: {
      color: '#dc2626'
    },
    nav: {
      display: 'flex',
      gap: '32px',
      flexWrap: 'wrap'
    },
    navLink: {
      background: 'none',
      border: 'none',
      color: '#9ca3af',
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'color 0.3s ease'
    },
    copyright: {
      color: '#6b7280',
      fontSize: '14px'
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.logo} onClick={() => scrollToSection('inicio')}>
            <Dumbbell color="#dc2626" size={28} />
            <span style={styles.logoText}>
              IRON<span style={styles.logoRed}>FORGE</span>
            </span>
          </div>
          
          <div style={styles.nav}>
            <button style={styles.navLink} onClick={() => scrollToSection('inicio')} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>Início</button>
            <button style={styles.navLink} onClick={() => scrollToSection('planos')} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>Planos</button>
            <button style={styles.navLink} onClick={() => scrollToSection('beneficios')} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>Benefícios</button>
            <button style={styles.navLink} onClick={() => scrollToSection('contato')} onMouseEnter={(e) => e.target.style.color = 'white'} onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>Contato</button>
          </div>
          
          <div style={styles.copyright}>
            © 2025 IronForge Academy. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;