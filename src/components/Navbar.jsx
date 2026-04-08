import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navStyles = {
    navbar: {
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      backgroundColor: isScrolled ? 'rgba(0, 0, 0, 0.95)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      borderBottom: isScrolled ? '1px solid #1f2937' : 'none'
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      userSelect: 'none'
    },
    logoText: {
      fontSize: '24px',
      fontWeight: 'bold',
      letterSpacing: '-0.5px'
    },
    logoRed: {
      color: '#dc2626'
    },
    desktopMenu: {
      display: 'flex',
      gap: '32px',
      alignItems: 'center'
    },
    navLink: {
      background: 'none',
      border: 'none',
      color: '#d1d5db',
      fontSize: '1rem',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'color 0.3s ease'
    },
    mobileMenuButton: {
      display: 'none',
      background: 'none',
      border: 'none',
      color: 'white',
      cursor: 'pointer'
    },
    mobileMenu: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      padding: '20px 24px',
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      backdropFilter: 'blur(10px)',
      borderTop: '1px solid #1f2937'
    }
  };

  const navItems = ['Início', 'Benefícios', 'Planos', 'Depoimentos', 'FAQ', 'Contato'];
  const sectionIds = ['inicio', 'beneficios', 'planos', 'depoimentos', 'faq', 'contato'];

  return (
    <nav style={navStyles.navbar}>
      <div style={navStyles.container}>
        <div style={navStyles.logo} onClick={() => scrollToSection('inicio')}>
          <Dumbbell color="#dc2626" size={32} />
          <span style={navStyles.logoText}>
            IRON<span style={navStyles.logoRed}>FORGE</span>
          </span>
        </div>
        
        <div style={{ ...navStyles.desktopMenu, display: window.innerWidth < 768 ? 'none' : 'flex' }}>
          {navItems.map((item, idx) => (
            <button
              key={idx}
              style={navStyles.navLink}
              onClick={() => scrollToSection(sectionIds[idx])}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              {item}
            </button>
          ))}
          <button
            className="btn-primary"
            style={{ padding: '10px 24px' }}
            onClick={() => scrollToSection('contato')}
          >
            MATRICULE-SE
          </button>
        </div>
        
        <button
          style={{ ...navStyles.mobileMenuButton, display: window.innerWidth < 768 ? 'block' : 'none' }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      
      {isMenuOpen && (
        <div style={navStyles.mobileMenu}>
          {navItems.map((item, idx) => (
            <button
              key={idx}
              style={{ ...navStyles.navLink, textAlign: 'left', padding: '12px 0' }}
              onClick={() => scrollToSection(sectionIds[idx])}
            >
              {item}
            </button>
          ))}
          <button
            className="btn-primary"
            style={{ width: '100%', textAlign: 'center' }}
            onClick={() => scrollToSection('contato')}
          >
            MATRICULE-SE
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;