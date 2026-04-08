import React, { useState } from 'react';
import { MapPin, Phone, Mail, Calendar, CheckCircle, ChevronRight, Heart } from 'lucide-react';
import emailjs from 'emailjs-com';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' , message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        from_phone: formData.phone,
        from_message: formData.message
      };
      

      emailjs.send('service_tscuitg', 'template_jynsant', templateParams, 'J2b9WI4PLWxZRg7TQ')
        .then(() => {
          setIsSubmitted(true);
          setFormData({ name: '', email: '', phone: '', message: '' });
        })
        .catch((error) => {
          alert('Erro ao enviar: ' + error);
          setFormData({ name: '', email: '', phone: '', message: '' });
        });
    }
  };


  const styles = {
    ctaSection: {
      padding: '80px 0',
      position: 'relative',
      overflow: 'hidden'
    },
    ctaOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.3), rgba(0,0,0,0.9))'
    },
    ctaBackground: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'url("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    },
    ctaContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '0 24px'
    },
    ctaTitle: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 'bold',
      marginBottom: '16px'
    },
    ctaText: {
      fontSize: '18px',
      color: '#d1d5db',
      marginBottom: '32px'
    },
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
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '48px'
    },
    infoSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    },
    infoItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    infoIcon: {
      backgroundColor: 'rgba(220, 38, 38, 0.2)',
      padding: '12px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    infoText: {
      color: '#d1d5db'
    },
    infoLabel: {
      fontSize: '14px',
      color: '#6b7280',
      marginTop: '4px'
    },
    formCard: {
      backgroundColor: 'rgba(17, 24, 39, 0.5)',
      backdropFilter: 'blur(8px)',
      padding: '32px',
      borderRadius: '16px',
      border: '1px solid #1f2937'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      color: '#d1d5db',
      fontWeight: 500
    },
    input: {
      padding: '12px 16px',
      backgroundColor: '#1f2937',
      border: '1px solid #374151',
      borderRadius: '8px',
      color: 'white',
      fontSize: '16px',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    submitButton: {
      backgroundColor: '#dc2626',
      color: 'white',
      padding: '14px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: 'bold',
      fontSize: '16px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      transition: 'all 0.3s ease'
    },
    successMessage: {
      textAlign: 'center',
      padding: '48px 0'
    },
    successIcon: {
      width: '64px',
      height: '64px',
      backgroundColor: 'rgba(34, 197, 94, 0.2)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px'
    },
    successTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '8px'
    }
  };

  return (
    <>
      {/* CTA Banner */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaBackground}></div>
        <div style={styles.ctaOverlay}></div>
        <div style={styles.ctaContent} className="animate-fade-in">
          <h2 style={styles.ctaTitle}>AULA EXPERIMENTAL GRÁTIS</h2>
          <p style={styles.ctaText}>Agende sua primeira aula sem compromisso e conheça nossa estrutura</p>
          <button className="btn-primary" style={{ padding: '16px 40px', fontSize: '18px' }}>
            GARANTIR MINHA AULA <Heart size={22} />
          </button>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contato" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.header} className="animate-fade-in">
            <span style={styles.badge}>FALE CONOSCO</span>
            <h2 style={styles.title}>Comece Sua Transformação Hoje</h2>
            <div style={styles.divider}></div>
          </div>

          <div style={styles.grid}>
            <div style={styles.infoSection} className="animate-slide-left">
              <div style={styles.infoItem}>
                <div style={styles.infoIcon}><MapPin color="#dc2626" size={24} /></div>
                <div>
                  <p style={styles.infoText}>Av. Paulista, 1000 - Bela Vista</p>
                  <p style={styles.infoLabel}>São Paulo - SP</p>
                </div>
              </div>
              <div style={styles.infoItem}>
                <div style={styles.infoIcon}><Phone color="#dc2626" size={24} /></div>
                <div>
                  <p style={styles.infoText}>(11) 3456-7890</p>
                  <p style={styles.infoLabel}>WhatsApp: (11) 91234-5678</p>
                </div>
              </div>
              <div style={styles.infoItem}>
                <div style={styles.infoIcon}><Mail color="#dc2626" size={24} /></div>
                <div>
                  <p style={styles.infoText}>contato@ironforgeacademy.com</p>
                  <p style={styles.infoLabel}>Resposta em até 2h</p>
                </div>
              </div>
              <div style={styles.infoItem}>
                <div style={styles.infoIcon}><Calendar color="#dc2626" size={24} /></div>
                <div>
                  <p style={styles.infoText}>Seg-Sex: 5h às 00h | Sáb-Dom: 8h às 20h</p>
                  <p style={styles.infoLabel}>Acesso 24h para planos PRO</p>
                </div>
              </div>
            </div>

            <div style={styles.formCard} className="animate-slide-right">
              {isSubmitted ? (
                <div style={styles.successMessage}>
                  <div style={styles.successIcon}>
                    <CheckCircle size={32} color="#22c55e" />
                  </div>
                  <h3 style={styles.successTitle}>Recebemos sua mensagem!</h3>
                  <p style={{ color: '#9ca3af' }}>Em breve nossa equipe entrará em contato.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={styles.form}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Nome completo *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      style={styles.input}
                      placeholder="Digite seu nome"
                      onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                      onBlur={(e) => e.target.style.borderColor = '#374151'}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>E-mail *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      style={styles.input}
                      placeholder="seuemail@exemplo.com"
                      onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                      onBlur={(e) => e.target.style.borderColor = '#374151'}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>WhatsApp</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="(11) 99999-9999"
                      onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                      onBlur={(e) => e.target.style.borderColor = '#374151'}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Mensagem</label>
                      <textarea 
                      type="areatext"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      style={{...styles.input, resize: 'none',}}
                      placeholder="Sua mensagem..."
                      onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                      onBlur={(e) => e.target.style.borderColor = '#374151'}>
                      </textarea>
                  </div>
                  <button
                    type="submit"
                    style={styles.submitButton}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#b91c1c'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#dc2626'}
                  >
                    SOLICITAR AULA GRÁTIS <ChevronRight size={20} />
                  </button>
                  <p style={{ fontSize: '12px', color: '#6b7280', textAlign: 'center', marginTop: '8px' }}>
                    *Campos obrigatórios. Ao enviar, você concorda com nossa política de privacidade.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;