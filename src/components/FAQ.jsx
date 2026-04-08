import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Qual o horário de funcionamento da academia?",
      answer: "A IronForge Academy funciona de segunda a sexta-feira das 5h às 23h, e aos sábados e domingos das 8h às 18h. Os planos PRO têm acesso 24 horas por dia, 7 dias por semana."
    },
    {
      question: "Precisa de fidelidade?",
      answer: "Não! Nossos planos são sem fidelidade. Você pode cancelar quando quiser, sem multa ou burocracia. Acreditamos que a qualidade dos nossos serviços é o que mantém nossos alunos conosco."
    },
    {
      question: "Aceita convênio ou parceria com empresas?",
      answer: "Sim! Aceitamos os principais convênios e temos parcerias com diversas empresas. Entre em contato conosco para verificar se o seu convênio é aceito ou se sua empresa possui parceria."
    },
    {
      question: "Tem estacionamento próprio?",
      answer: "Sim! Contamos com estacionamento próprio e seguro para nossos alunos, com manobrista e vigilância 24 horas. As primeiras 2 horas são gratuitas para alunos."
    },
    {
      question: "Posso levar um amigo para treinar comigo?",
      answer: "Sim! Todo aluno tem direito a 2 visitas gratuitas por mês para convidar amigos. Basta falar com a recepção e agendar a visita do seu convidado."
    },
    {
      question: "Quais tipos de aula a academia oferece?",
      answer: "Oferecemos diversas modalidades: Musculação, CrossFit, Jiu-Jitsu, Muay Thai, Dança, Yoga, Pilates, Spinning, Natação e Funcional. Temos mais de 50 aulas semanais com os melhores professores."
    },
    {
      question: "Tem personal trainer incluso no plano?",
      answer: "Sim! Nos planos BLACK e PRO o acompanhamento de personal trainer está incluso. No plano START você pode contratar à parte com valor especial para alunos."
    },
    {
      question: "Como funciona a aula experimental?",
      answer: "A aula experimental é gratuita e sem compromisso. Você pode agendar pelo formulário no site ou pelo WhatsApp. Na primeira visita, um instrutor vai te acompanhar e apresentar toda a estrutura."
    },
    {
      question: "A academia possui aparelhos novos?",
      answer: "Sim! Investimos constantemente em equipamentos. Todos os nossos aparelhos são de última geração, com manutenção preventiva semanal e garantia de qualidade."
    },
    {
      question: "Tem nutricionista disponível?",
      answer: "Sim! Temos nutricionista parceiro que atende nossos alunos com preço especial. Nos planos PRO a consulta com nutricionista está inclusa mensalmente."
    },
    {
      question: "Qual a idade mínima para treinar?",
      answer: "Aceitamos alunos a partir de 14 anos, com autorização dos responsáveis. Para menores de 18 anos, é necessário um responsável no ato da matrícula."
    },
    {
      question: "Tem vestiário e chuveiro?",
      answer: "Sim! Contamos com vestiários masculino e feminino completos, com chuveiros quentes, lockers, secadores e produtos de higiene à disposição."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const styles = {
    section: {
      padding: '96px 0',
      background: 'linear-gradient(135deg, #000000, #111827)'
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
      textTransform: 'uppercase',
      display: 'inline-block',
      marginBottom: '16px'
    },
    title: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: '#ffffff'
    },
    subtitle: {
      fontSize: '1.1rem',
      color: '#9ca3af',
      maxWidth: '600px',
      margin: '0 auto'
    },
    divider: {
      width: '96px',
      height: '4px',
      background: '#dc2626',
      margin: '32px auto 0'
    },
    faqContainer: {
      maxWidth: '900px',
      margin: '0 auto'
    },
    faqItem: {
      marginBottom: '16px',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    },
    questionButton: {
      width: '100%',
      padding: '20px 24px',
      backgroundColor: 'transparent',
      border: 'none',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'left'
    },
    questionText: {
      fontSize: '1.1rem',
      fontWeight: 600,
      color: '#ffffff',
      margin: 0,
      flex: 1
    },
    icon: {
      fontSize: '24px',
      color: '#dc2626',
      transition: 'transform 0.3s ease',
      marginLeft: '16px'
    },
    answerContainer: {
      maxHeight: openIndex !== null ? '500px' : '0',
      overflow: 'hidden',
      transition: 'max-height 0.4s ease-out'
    },
    answerContent: {
      padding: '0 24px 24px 24px',
      color: '#d1d5db',
      lineHeight: 1.7,
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      marginTop: '0'
    },
    answerText: {
      margin: 0,
      paddingTop: '20px'
    },
    stillDoubt: {
      textAlign: 'center',
      marginTop: '64px',
      padding: '48px',
      backgroundColor: 'rgba(220, 38, 38, 0.1)',
      borderRadius: '16px',
      border: '1px solid rgba(220, 38, 38, 0.3)'
    },
    stillDoubtTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: '#ffffff'
    },
    stillDoubtText: {
      color: '#d1d5db',
      marginBottom: '24px'
    },
    contactButton: {
      background: '#dc2626',
      color: 'white',
      border: 'none',
      padding: '12px 32px',
      borderRadius: '50px',
      fontWeight: 'bold',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="faq" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} className="animate-fade-in">
          <span style={styles.badge}>DÚVIDAS FREQUENTES</span>
          <h2 style={styles.title}>Perguntas Frequentes</h2>
          <div style={styles.divider}></div>
          <p style={styles.subtitle}>
            Tire suas dúvidas sobre planos, horários, estrutura e muito mais
          </p>
        </div>

        <div style={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={styles.faqItem}
              className="animate-fade-in"
              style={{
                ...styles.faqItem,
                animationDelay: `${index * 50}ms`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(220, 38, 38, 0.5)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                style={styles.questionButton}
              >
                <span style={styles.questionText}>{faq.question}</span>
                <span style={{
                  ...styles.icon,
                  transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)'
                }}>
                  +
                </span>
              </button>
              
              <div style={{
                ...styles.answerContainer,
                maxHeight: openIndex === index ? '500px' : '0'
              }}>
                <div style={styles.answerContent}>
                  <p style={styles.answerText}>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.stillDoubt} className="animate-fade-in">
          <h3 style={styles.stillDoubtTitle}>❓ Ainda tem dúvidas?</h3>
          <p style={styles.stillDoubtText}>
            Fale diretamente com nossa equipe. Estamos prontos para te atender!
          </p>
          <button
            style={styles.contactButton}
            onClick={() => scrollToSection('contato')}
            onMouseEnter={(e) => {
              e.target.style.background = '#b91c1c';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#dc2626';
              e.target.style.transform = 'scale(1)';
            }}
          >
            FALAR COM ESPECIALISTA
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;