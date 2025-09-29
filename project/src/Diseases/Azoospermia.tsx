import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const AzoospermiaPage: React.FC = () => {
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
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
          url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/mens-health">Men's Health</a> » Azoospermia
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Azoospermia Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Comprehensive homoeopathic Male Fertility Care</div>
            
            <p className="hero-description">
              Our clinic provides personalized treatment for azoospermia, a condition characterized by absence of sperm in semen. Our natural approach targets hormonal imbalances, underlying reproductive issues, and overall male reproductive health to support natural conception safely and effectively.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Azoospermia */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-header">
              <div className="section-icon">
                <Shield size={24} />
              </div>
              <h2 className="section-title">Understanding Azoospermia</h2>
            </div>
            <p className="section-text">
              Azoospermia is a male infertility condition where the semen contains no sperm, preventing natural conception. It may result from blockages in the reproductive tract (obstructive azoospermia), hormonal or testicular dysfunction (non-obstructive), genetic issues, or lifestyle factors.
            </p>
            <p className="section-text">
              Early diagnosis is crucial. Treatment focuses on addressing the underlying cause and improving sperm production and reproductive function to enhance fertility naturally.
            </p>
          </motion.section>

          {/* Types of Azoospermia */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-header">
              <div className="section-icon">
                <Users size={24} />
              </div>
              <h2 className="section-title">Types of Azoospermia</h2>
            </div>
            <p className="section-text">
              Azoospermia is classified based on underlying cause:
            </p>
            
            <div className="types-grid">
              {[ 
                {
                  title: "Obstructive Azoospermia",
                  desc: "Sperm production is normal, but blockages in the reproductive tract prevent sperm from being present in semen. Causes include infections, surgery, or congenital absence of vas deferens."
                },
                {
                  title: "Non-Obstructive Azoospermia",
                  desc: "Sperm production is impaired due to testicular failure or hormonal imbalance. Causes include genetic abnormalities, varicocele, or certain medications."
                }
              ].map((type, index) => (
                <motion.div 
                  key={index}
                  className="type-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="type-title">{type.title}</div>
                  <div className="type-desc">{type.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Symptoms */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-header">
              <div className="section-icon">
                <Clock size={24} />
              </div>
              <h2 className="section-title">Symptoms of Azoospermia</h2>
            </div>
            <p className="section-text">
              Often, azoospermia shows no noticeable symptoms other than inability to conceive. However, some signs may indicate underlying male reproductive issues:
            </p>
            <div className="info-grid">
              {[
                {
                  title: "Infertility",
                  desc: "The main symptom is the inability to conceive naturally after one year of regular unprotected intercourse."
                },
                {
                  title: "Low Volume Ejaculate",
                  desc: "Some men may notice reduced semen volume, particularly in obstructive azoospermia."
                },
                {
                  title: "Testicular Changes",
                  desc: "Small, soft, or firm testicles may indicate testicular dysfunction."
                },
                {
                  title: "Hormonal Symptoms",
                  desc: "Low libido, erectile dysfunction, or fatigue due to hormonal imbalances."
                },
                {
                  title: "Pain or Swelling",
                  desc: "Rarely, pain, swelling, or lump in the scrotum may indicate blockage or infection."
                }
              ].map((symptom, index) => (
                <motion.div 
                  key={index}
                  className="info-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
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
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-header">
              <div className="section-icon">
                <Shield size={24} />
              </div>
              <h2 className="section-title">Causes of Azoospermia</h2>
            </div>
            <div className="info-grid">
              {[
                {
                  title: "Hormonal Imbalances",
                  desc: "Issues with testosterone, FSH, or LH can disrupt sperm production."
                },
                {
                  title: "Obstructions in Reproductive Tract",
                  desc: "Infections, vasectomy, or congenital absence of vas deferens."
                },
                {
                  title: "Genetic Causes",
                  desc: "Klinefelter syndrome or Y-chromosome microdeletions affecting sperm production."
                },
                {
                  title: "Testicular Failure",
                  desc: "Damage due to trauma, infection, chemotherapy, or varicocele."
                },
                {
                  title: "Lifestyle Factors",
                  desc: "Smoking, excessive alcohol, obesity, stress, or exposure to toxins can impair fertility."
                }
              ].map((cause, index) => (
                <motion.div 
                  key={index}
                  className="info-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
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
          <motion.section 
            className="lifestyle-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="lifestyle-title">Lifestyle Changes for Better Fertility</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>
              Healthy lifestyle habits can significantly support sperm production and male reproductive health.
            </p>
            <div className="lifestyle-grid">
              {[
                {
                  title: "Balanced Diet",
                  desc: "Eat nutrient-rich foods with vitamins C, E, zinc, and antioxidants to support sperm health."
                },
                {
                  title: "Regular Exercise",
                  desc: "Moderate exercise improves blood circulation and hormonal balance."
                },
                {
                  title: "Avoid Smoking & Alcohol",
                  desc: "Both can severely impair sperm count and motility."
                },
                {
                  title: "Stress Management",
                  desc: "Reduce stress via meditation, yoga, or relaxation techniques to enhance fertility."
                },
                {
                  title: "Environmental Awareness",
                  desc: "Avoid exposure to toxins, heavy metals, and excessive heat that affect sperm quality."
                }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  className="lifestyle-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="lifestyle-card-title">{item.title}</div>
                  <div className="lifestyle-card-desc">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Treatment Highlight */}
          <motion.section 
            className="treatment-highlight"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="treatment-title">
              <Award size={32} />
              homoeopathic Approach for Azoospermia
            </h3>
            <p className="treatment-text">
              homoeopathic treatment for azoospermia focuses on natural restoration of sperm production and male reproductive health. Each treatment plan is individualized, considering underlying causes, medical history, and overall wellness.
            </p>
            <p className="treatment-text">
              Safe, non-invasive, and holistic, homoeopathy addresses hormonal imbalances, testicular dysfunction, and lifestyle-related factors, improving the chances of natural conception.
            </p>
          </motion.section>

          {/* Benefits Section */}
          <section className="benefits-section">
            <div className="benefits-content">
              <div className="benefits-header">
                <motion.h2 
                  className="benefits-title"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  Restore Male Fertility Naturally
                </motion.h2>
                <motion.p 
                  className="benefits-subtitle"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  Our homoeopathic treatments provide safe, effective, and personalized care for azoospermia, improving sperm production, reproductive health, and overall well-being.
                </motion.p>
              </div>
              <div className="benefits-grid">
                {[
                  {
                    icon: <Shield size={20} />,
                    title: "100% Natural Treatment",
                    desc: "Safe, non-invasive remedies targeting root causes of azoospermia."
                  },
                  {
                    icon: <Clock size={20} />,
                    title: "Personalized Care",
                    desc: "Customized plans based on medical history, symptoms, and lifestyle factors."
                  },
                  {
                    icon: <Users size={20} />,
                    title: "Holistic Wellness",
                    desc: "Improves sperm production, hormonal balance, and overall reproductive health."
                  },
                  {
                    icon: <Award size={20} />,
                    title: "Supportive Approach",
                    desc: "Care that addresses both physical and emotional aspects of male fertility."
                  }
                ].map((benefit, index) => (
                  <motion.div 
                    key={index}
                    className="benefit-card"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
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

export default AzoospermiaPage;
