import React from 'react';
import './About.css';
import { FaBook, FaHeart, FaShippingFast, FaGlobe } from 'react-icons/fa'; // Iconlar uchun

function About() {
  return (
    <div className="about-page-container">
      
      {/* 1. Sarlavha va Qisqacha Tanishuv */}
      <header className="about-header">
        <h1>📚 Biz Haqimizda - Kitoblar Dunyosiga Eshik</h1>
        <p className="header-text">
          Biz shunchaki kitob do'koni emasmiz; biz bilimga, tasavvurga va cheksiz hikoyalarga bo'lgan ishtiyoqimizni ulashuvchi hamjamiyatmiz.
        </p>
      </header>

      {/* 2. Bizning Missiyamiz */}
      <section className="about-section mission-vision">
        <h2>Bizning Missiyamiz va Falsafamiz</h2>
        <div className="mission-content">
          <div className="mission-card">
            <FaHeart className="icon" />
            <h3>Ishtiyoqni Ulashish</h3>
            <p>
              Har bir inson o'zi sevgan hikoyani topishga loyiq. Bizning maqsadimiz – kitobxonlar va mualliflar o'rtasida mustahkam ko'prik bo'lish.
            </p>
          </div>
          <div className="mission-card">
            <FaBook className="icon" />
            <h3>O'rganishni Rag'batlantirish</h3>
            <p>
              Kitoblar – bu o'zgarish kalitidir. Biz eng yangi professional adabiyotlardan tortib, eng chuqur falsafiy asarlargacha bo'lgan tanlovni taqdim etamiz.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Nima uchun biz? (Afzalliklar) */}
      <section className="about-section why-choose-us">
        <h2>Nima uchun bizni tanlashingiz kerak?</h2>
        <div className="features-grid">
          
          <div className="feature-item">
            <FaGlobe className="feature-icon" />
            <h4>Keng Assortiment</h4>
            <p>Dunyodagi eng mashhur va noyob kitoblarning katta katalogi.</p>
          </div>
          
          <div className="feature-item">
            <FaShippingFast className="feature-icon" />
            <h4>Tez va Ishonchli Yetkazib Berish</h4>
            <p>Buyurtmangizni O'zbekiston bo'ylab eng qisqa muddatda yetkazib beramiz.</p>
          </div>
          
          <div className="feature-item">
            <FaHeart className="feature-icon" />
            <h4>Kitobxonlarga Xizmat</h4>
            <p>Bizning do'stona jamoamiz doimo sizga to'g'ri kitobni tanlashda yordam berishga tayyor.</p>
          </div>
          
        </div>
      </section>

      {/* 4. Yakuniy Xabar */}
      <footer className="about-footer">
        <p>
          Bizga qo'shiling va kitoblar olamiga birgalikda sayohat qilaylik! Kitobxonlik madaniyatini rivojlantirishga hissa qo'shing.
        </p>
        <button className="cta-button" onClick={() => window.location.href='/allbooks'}>
          Katalogimizni Ko'rish
        </button>
      </footer>
    </div>
  );
}

export default About;