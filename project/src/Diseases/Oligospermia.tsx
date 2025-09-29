import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const OligospermiaPage: React.FC = () => {
  return (
    <div>

         <style>{`
        :root {
           --primary-maroon: #800000;
          --light-maroon: #a83244;
          --maroon-50: #fff5f7;
          --maroon-100: #fde2e4;
          --maroon-600: #800000;
          --maroon-700: #8f2c2cff;
          --gray-50: #f9fafb;
          --gray-100: #f3f4f6;
          --gray-600: #4b5563;
          --gray-700: #374151;
          --gray-900: #111827;
          --red-600: #dc2626;
          --blue-600: #2563eb;  
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          line-height: 1.6;
          color: var(--gray-700);
        }

        .page-container {
          min-height: 100vh;
          background: linear-gradient(to bottom, var(--maroon-50) 0%, white 100%);
        }

        /* Header Section - Reduced Size */
        .hero-header {
          background:linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 2rem 0;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
          z-index: 2;
        }

        .breadcrumb {
          font-size: 0.875rem;
          margin-bottom: 0.75rem;
          opacity: 0.9;
        }

        .breadcrumb a {
          color: #ffffffff;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .breadcrumb a:hover {
          color: white;
          text-decoration: underline;
        }

        .hero-title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
          line-height: 1.1;
        }

        .hero-subtitle {
          font-size: 1rem;
          font-weight: 700;
          color: #4B2E2E; /* deep brown */
          background: rgba(255, 255, 255, 0.6); /* semi-transparent white */
          padding: 6px 12px; /* slightly smaller padding for inline look */
          border-radius: 6px;
          border-left: 4px solid #4B2E2E;
          display: inline-block; /* ✅ makes box wrap only the text */
        }

        .hero-description {
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 0;
          max-width: 700px;
          opacity: 0.95;
        }

        /* Content Section */
        .content-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .content-section {
          margin-bottom: 4rem;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .section-icon {
          width: 3rem;
          height: 3rem;
          background: var(--maroon-100);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-maroon);
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--gray-900);
        }

        .section-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--gray-600);
          margin-bottom: 1.5rem;
        }

        /* Types/Symptoms/Causes Grid */
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }

        .info-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .info-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          border-left-color: var(--maroon-700);
        }

        .info-title {
          font-weight: 600;
          color: var(--gray-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .info-desc {
          font-size: 0.9rem;
          color: var(--gray-600);
          line-height: 1.5;
        }

        .info-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--red-600);
          border-radius: 50%;
        }

        /* Types Section */
        .types-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .type-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 4px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .type-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .type-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 1rem;
        }

        .type-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--gray-600);
        }

        /* Lifestyle Section */
        .lifestyle-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
        }

        .lifestyle-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .lifestyle-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .lifestyle-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .lifestyle-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
        }

        .lifestyle-card-title {
          font-weight: 600;
          color: var(--primary-maroon);
          margin-bottom: 0.75rem;
          font-size: 1rem;
        }

        .lifestyle-card-desc {
          font-size: 0.9rem;
          line-height: 1.5;
          color: var(--gray-600);
        }

        /* Treatment Highlight */
        .treatment-highlight {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 3rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .treatment-highlight::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .treatment-title {
          font-size: 2.25rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .treatment-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--gray-600);
          margin-bottom: 1.5rem;
        }

        /* Benefits Section - Reduced Size */
        .benefits-section {
          background: linear-gradient(135deg, var(--primary-maroon) 0%, var(--maroon-700) 100%);
          color: white;
          padding: 1.5rem 0;
          margin-top: 4rem;
          position: relative;
        }

        .benefits-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .benefits-header {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .benefits-title {
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .benefits-subtitle {
          font-size: 1rem;
          opacity: 0.9;
          line-height: 1.5;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .benefit-card {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 0.75rem;
          padding: 1rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .benefit-card:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-2px);
        }

        .benefit-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .benefit-icon {
          width: 2rem;
          height: 2rem;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 0.375rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .benefit-name {
          font-size: 1rem;
          font-weight: 600;
        }

        .benefit-desc {
          font-size: 0.875rem;
          line-height: 1.4;
          opacity: 0.9;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero-header {
            padding: 1.5rem 0;
          }

          .hero-title {
            font-size: 2rem;
          }
          
          .section-title {
            font-size: 1.5rem;
          }
          
          .info-grid {
            grid-template-columns: 1fr;
          }
          
          .types-grid {
            grid-template-columns: 1fr;
          }
          
          .lifestyle-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
          }
          
          .treatment-highlight {
            padding: 2rem;
          }

          .benefits-section {
            padding: 2rem 0;
          }

          .benefits-title {
            font-size: 1.6rem;
          }

          .lifestyle-section {
            padding: 2rem;
          }
        }
      `}</style>

    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Hero Header */}
      <section className="hero-header">
        <div className="hero-content">
          <nav className="breadcrumb">
            <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/mens-health">Men's Health</a> » Oligospermia
          </nav>
          
          <motion.h1 
            className="hero-title"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Oligospermia Treatment
          </motion.h1>
          
          <div className="hero-subtitle">Comprehensive homoeopathic Male Fertility Care</div>
          
          <p className="hero-description">
            Our clinic provides specialized treatment for oligospermia, a condition characterized by low sperm count in semen. Our natural approach targets hormonal imbalances, lifestyle factors, and overall male reproductive health to support natural conception safely and effectively.
          </p>
        </div>
      </section>

      {/* Content Wrapper */}
      <div className="content-wrapper">
        {/* Understanding Oligospermia */}
        <motion.section className="content-section">
          <div className="section-header">
            <div className="section-icon">
              <Shield size={24} />
            </div>
            <h2 className="section-title">Understanding Oligospermia</h2>
          </div>
          <p className="section-text">
            Oligospermia is a male fertility condition where the semen contains fewer sperm than normal, reducing the chances of natural conception. It may result from hormonal imbalances, genetic issues, infections, varicocele, or lifestyle factors.
          </p>
          <p className="section-text">
            Early diagnosis is essential. Treatment focuses on improving sperm count, motility, and overall reproductive function through natural and holistic care.
          </p>
        </motion.section>

        {/* Types of Oligospermia */}
        <motion.section className="content-section">
          <div className="section-header">
            <div className="section-icon">
              <Users size={24} />
            </div>
            <h2 className="section-title">Types of Oligospermia</h2>
          </div>
          <p className="section-text">Oligospermia can be classified based on severity:</p>
          
          <div className="types-grid">
            {[
              {
                title: "Mild Oligospermia",
                desc: "Sperm count slightly below normal (10–15 million/mL). Fertility may still be possible naturally."
              },
              {
                title: "Moderate Oligospermia",
                desc: "Sperm count significantly reduced (5–10 million/mL), requiring medical intervention or assisted reproduction."
              },
              {
                title: "Severe Oligospermia",
                desc: "Sperm count very low (<5 million/mL), often requiring specialized treatment or assisted fertility techniques."
              }
            ].map((type, index) => (
              <motion.div key={index} className="type-card">
                <div className="type-title">{type.title}</div>
                <div className="type-desc">{type.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Symptoms */}
        <motion.section className="content-section">
          <div className="section-header">
            <div className="section-icon">
              <Clock size={24} />
            </div>
            <h2 className="section-title">Symptoms of Oligospermia</h2>
          </div>
          <p className="section-text">
            Often, oligospermia shows no obvious symptoms except difficulty in conceiving. However, some indicators may be present:
          </p>
          <div className="info-grid">
            {[
              { title: "Infertility", desc: "Difficulty conceiving naturally after one year of unprotected intercourse." },
              { title: "Low Semen Volume", desc: "Semen may be lower in volume than average." },
              { title: "Hormonal Symptoms", desc: "Low libido, erectile issues, fatigue due to hormonal imbalance." },
              { title: "Testicular Changes", desc: "Small or soft testicles may indicate reduced sperm production." }
            ].map((symptom, index) => (
              <motion.div key={index} className="info-card">
                <div className="info-title">
                  <span className="info-bullet"></span>
                  {symptom.title}
                </div>
                <div className="info-desc">{symptom.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Causes */}
        <motion.section className="content-section">
          <div className="section-header">
            <div className="section-icon">
              <Shield size={24} />
            </div>
            <h2 className="section-title">Causes of Oligospermia</h2>
          </div>
          <div className="info-grid">
            {[
              { title: "Hormonal Imbalances", desc: "Low testosterone or issues with FSH/LH affecting sperm production." },
              { title: "Varicocele", desc: "Enlarged veins in the scrotum reducing sperm count." },
              { title: "Infections", desc: "STDs or epididymitis can impair sperm production." },
              { title: "Genetic Factors", desc: "Chromosomal or gene abnormalities affecting fertility." },
              { title: "Lifestyle Factors", desc: "Smoking, alcohol, obesity, stress, or toxins impacting sperm quality." }
            ].map((cause, index) => (
              <motion.div key={index} className="info-card">
                <div className="info-title">
                  <span className="info-bullet"></span>
                  {cause.title}
                </div>
                <div className="info-desc">{cause.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Lifestyle Modifications */}
        <motion.section className="lifestyle-section">
          <h3 className="lifestyle-title">Lifestyle Changes for Better Fertility</h3>
          <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            Healthy habits can significantly improve sperm count and reproductive health.
          </p>
          <div className="lifestyle-grid">
            {[
              { title: "Balanced Diet", desc: "Include vitamins, minerals, and antioxidants to enhance sperm health." },
              { title: "Regular Exercise", desc: "Moderate exercise improves hormonal balance and circulation." },
              { title: "Avoid Smoking & Alcohol", desc: "Prevents further reduction in sperm count and quality." },
              { title: "Stress Management", desc: "Meditation, yoga, or relaxation techniques enhance fertility." },
              { title: "Environmental Awareness", desc: "Avoid toxins, heat, and harmful chemicals that reduce sperm count." }
            ].map((item, index) => (
              <motion.div key={index} className="lifestyle-card">
                <div className="lifestyle-card-title">{item.title}</div>
                <div className="lifestyle-card-desc">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Treatment Highlight */}
        <motion.section className="treatment-highlight">
          <h3 className="treatment-title">
            <Award size={32} />
            homoeopathic Approach for Oligospermia
          </h3>
          <p className="treatment-text">
            homoeopathy targets low sperm count by improving testicular function, hormonal balance, and overall reproductive health. Treatments are individualized, natural, and safe.
          </p>
          <p className="treatment-text">
            Non-invasive and holistic, homoeopathy enhances sperm count, motility, and fertility potential without surgery or adverse effects.
          </p>
        </motion.section>

        {/* Benefits Section */}
        <section className="benefits-section">
          <div className="benefits-content">
            <div className="benefits-header">
              <motion.h2 className="benefits-title">
                Restore Male Fertility Naturally
              </motion.h2>
              <motion.p className="benefits-subtitle">
                Our homoeopathic treatments provide safe, effective, and personalized care for oligospermia, enhancing sperm count, reproductive health, and overall wellness.
              </motion.p>
            </div>
            <div className="benefits-grid">
              {[
                { icon: <Shield size={20} />, title: "100% Natural Treatment", desc: "Safe remedies targeting root causes of low sperm count." },
                { icon: <Clock size={20} />, title: "Personalized Care", desc: "Customized plans based on history, lifestyle, and symptoms." },
                { icon: <Users size={20} />, title: "Holistic Wellness", desc: "Improves sperm count, motility, and reproductive health." },
                { icon: <Award size={20} />, title: "Supportive Approach", desc: "Care that addresses physical and emotional aspects of fertility." }
              ].map((benefit, index) => (
                <motion.div key={index} className="benefit-card">
                  <div className="benefit-header">
                    <div className="benefit-icon">{benefit.icon}</div>
                    <div className="benefit-name">{benefit.title}</div>
                  </div>
                  <div className="benefit-desc">{benefit.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </motion.div>
    </div>
  );
};

export default OligospermiaPage;
