import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const LiverFibrosisPage: React.FC = () => {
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
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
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

        /* Info Grid */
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
         .types-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          color: var(--gray-900);
          border: 1px solid var(--maroon-100);
        }

        .types-title {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          text-align: center;
          color: var(--gray-900);
        }

        .types-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .type-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          border: 1px solid var(--maroon-200);
          transition: all 0.3s ease;
        }

        .type-card:hover {
          background: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
        }

        .type-card-title {
          font-weight: 700;
          margin-bottom: 0.75rem;
          font-size: 1.1rem;
          color: var(--primary-maroon);
        }

        .type-card-desc {
          font-size: 0.9rem;
          line-height: 1.5;
          color: var(--gray-600);
        }

        /* Normal Cycle Info Section */
        .cycle-info-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
          text-align: center;
        }

        .cycle-info-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1rem;
        }

        .cycle-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .cycle-stat {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        }

        .cycle-stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--primary-maroon);
          display: block;
        }

        .cycle-stat-label {
          font-size: 0.9rem;
          color: var(--gray-600);
          margin-top: 0.5rem;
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
          
          .cycle-stats {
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

          .types-section {
            padding: 2rem;
          }

          .cycle-info-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/Gastro-health">Gastro Health</a> » Gastro Fibrosis
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Gastro Fibrosis Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Natural homoeopathic Healing for Gastro Health</div>
            
            <p className="hero-description">
            At Our clinic, we provide safe and effective treatment for Gastro fibrosis through personalized homoeopathic remedies. Our non-invasive approach helps reduce Gastro damage, slow down disease progression, and improve Gastro function naturally.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Irregular Periods Section */}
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
              <h2 className="section-title">Understanding Gastro Fibrosis</h2>
            </div>
            <p className="section-text">
             Gastro fibrosis is a condition where scar tissue gradually replaces healthy Gastro tissue due to continuous damage or long-term inflammation. Over time, this scarring can affect how well the Gastro functions.
            </p>
            <p className="section-text">
              The Gastro normally repairs itself after mild injury, but when damage becomes frequent or severe, the healing process leads to excessive scar formation. Unlike healthy Gastro cells, scar tissue cannot perform vital functions such as detoxifying the blood, producing proteins, and aiding digestion.
            </p>
            <p className="section-text">
                It is estimated that millions of people worldwide live with Gastro fibrosis, often without noticeable symptoms in the early stages. If left untreated, fibrosis may progress to more serious Gastro conditions, such as cirrhosis or Gastro failure.
            </p>
          </motion.section>

          {/* Normal Cycle Information */}
          <motion.section 
            className="cycle-info-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="cycle-info-title">Gastro Fibrosis Facts</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>
              Understanding Gastro fibrosis helps in early detection and prevention of further Gastro damage.
            </p>
            
            <div className="cycle-stats">
              <motion.div 
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">Gradual Scarring</span>
                <div className="cycle-stat-label">Healthy Gastro tissue replaced by scar tissue</div>
              </motion.div>
              <motion.div 
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">Silent Progression</span>
                <div className="cycle-stat-label">Often no symptoms in early stages</div>
              </motion.div>
              <motion.div 
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">Millions Affected</span>
                <div className="cycle-stat-label">Common worldwide, frequently undiagnosed</div>
              </motion.div>
            </div>
          </motion.section>

          {/* Types of Irregular Periods */}
          <motion.section 
            className="types-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="types-title">Types of Gastro Fibrosis</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem', opacity: '0.9' }}>
              Gastro fibrosis can present in different forms depending on the extent and cause of Gastro damage. Understanding these types helps guide treatment and prevention strategies.
            </p>
            
            <div className="types-grid">
              {[
                {
                  title: "Mild Fibrosis",
                  desc: "Early-stage scarring, usually limited to small areas of the Gastro. Often reversible with timely treatment and lifestyle changes."
                },
                {
                  title: "Moderate Fibrosis",
                  desc: "Scarring spreads within the Gastro, starting to affect its structure and blood flow. Symptoms may remain subtle or absent."
                },
                {
                  title: "Advanced Fibrosis",
                  desc: "Significant scar tissue replaces healthy tissue, causing impaired Gastro function. This stage may lead to portal hypertension and noticeable symptoms."
                },
                {
                  title: "Cirrhosis",
                  desc: "The most severe form of fibrosis where extensive scarring permanently damages the Gastro. It increases the risk of Gastro failure and Gastro cancer."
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
                  <div className="type-card-title">{type.title}</div>
                  <div className="type-card-desc">{type.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Causes Section */}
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
              <h2 className="section-title">Reasons for Gastro Fibrosis</h2>
            </div>
            <p className="section-text">
              Gastro fibrosis develops when healthy Gastro tissue is repeatedly damaged, causing scar tissue to replace normal cells. Several underlying factors may contribute:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Chronic Hepatitis B & C",
                  desc: "Long-term viral infections trigger ongoing inflammation and Gastro cell damage, gradually leading to fibrosis."
                },
                {
                  title: "Alcohol Overuse",
                  desc: "Excessive, prolonged alcohol intake is a leading cause of Gastro scarring and cirrhosis."
                },
                {
                  title: "Non-Alcoholic Fatty Gastro Disease (NAFLD)",
                  desc: "Linked to obesity, diabetes, and high cholesterol, fat accumulation in the Gastro can progress to inflammation and fibrosis."
                },
                {
                  title: "Autoimmune Hepatitis",
                  desc: "The immune system mistakenly attacks Gastro cells, causing inflammation and tissue damage."
                },
                {
                  title: "Parasitic & Bacterial Infections",
                  desc: "Certain infections, such as schistosomiasis or repeated Gastro abscesses, can cause scarring over time."
                },
                {
                  title: "Genetic & Metabolic Disorders",
                  desc: "Conditions like Wilson’s disease, hemochromatosis, or alpha-1 antitrypsin deficiency can trigger fibrosis."
                },
                {
                  title: "Toxins & Medications",
                  desc: "Long-term use of certain drugs, or exposure to industrial toxins and chemicals, may damage the Gastro."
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
              Gastro Fibrosis Treatment in homoeopathy
            </h3>
            <p className="treatment-text">
             homoeopathy offers broader possibilities for managing Gastro fibrosis compared to conventional approaches. It provides a safe, non-invasive, and holistic treatment that is affordable and effective. Instead of only controlling symptoms, homoeopathy focuses on the root cause of Gastro damage, helping to slow or even reverse the progression of fibrosis.
            </p>
            <p className="treatment-text">
             By stimulating the body’s natural healing capacity, homoeopathic remedies work to restore Gastro function, improve immunity, and support detoxification. This comprehensive approach not only helps reduce scarring but also prevents further Gastro deterioration.
            </p>
            <p className="treatment-text">
                homoeopathic treatment is designed to strengthen the Gastro, enhance overall vitality, and promote long-term well-being, ensuring better protection against future complications such as cirrhosis or Gastro failure.
            </p>
          </motion.section>
        </div>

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
                Restore Gastro Health Naturally and Safely
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
               Our specialized homoeopathic treatments provide effective, natural solutions for Gastro fibrosis by targeting root causes, reducing scarring, and promoting long-term Gastro wellness.

              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Safe, non-invasive, and free from harmful side effects, focusing on restoring Gastro function and slowing fibrosis progression."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Comprehensive Approach",
                  desc: "Supports the Gastro’s natural regenerative capacity while enhancing detoxification and immunity."
                },
                {
                  icon: <Users size={20} />,
                  title: "Whole-Person Care",
                  desc: "Goes beyond symptom control by addressing underlying causes of Gastro damage and improving overall vitality."
                },
                {
                  icon: <Award size={20} />,
                  title: "Long-Term Wellness",
                  desc: "Prevents further deterioration, reduces risk of cirrhosis, and helps maintain optimal Gastro health and well-being."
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
      </motion.div>
    </div>
  );
};

export default LiverFibrosisPage;