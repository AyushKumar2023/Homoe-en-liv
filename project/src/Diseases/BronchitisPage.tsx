import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock, Stethoscope, Heart } from "lucide-react";

const BronchitisPage: React.FC = () => {
  return (
    <div>
      <style>{`
        :root {
          --primary-maroon: #8B1538;
          --light-maroon: #A0426A;
          --maroon-50: #FDF2F6;
          --maroon-100: #FDE7ED;
          --maroon-600: #8B1538;
          --maroon-700: #6B1127;
          --gray-50: #f9fafb;
          --gray-100: #f3f4f6;
          --gray-600: #4b5563;
          --gray-700: #374151;
          --gray-900: #111827;
          --red-600: #8B1538;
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

        /* Header Section */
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
          color: var(--primary-maroon);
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

        /* Symptoms Grid */
        .symptoms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }

        .symptom-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .symptom-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          border-left-color: var(--maroon-700);
        }

        .symptom-title {
          font-weight: 600;
          color: var(--gray-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .symptom-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--primary-maroon);
          border-radius: 50%;
        }

        /* Causes Grid */
        .causes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }

        .cause-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .cause-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          border-left-color: var(--maroon-700);
        }

        .cause-title {
          font-weight: 600;
          color: var(--gray-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .cause-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--primary-maroon);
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

.type-header {
  font-weight: 700;
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
  color: var(--primary-maroon);
}

.type-description {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--gray-600);
}


        /* Prevention Section */
        .prevention-section {
          background: white;
          padding: 2.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 4px solid var(--primary-maroon);
        }

        .prevention-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .prevention-text {
          color: var(--gray-600);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .prevention-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .prevention-item {
          background: var(--gray-50);
          padding: 1.5rem;
          border-radius: 0.75rem;
          border-left: 3px solid var(--primary-maroon);
        }

        .prevention-item-title {
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 0.5rem;
        }

        .prevention-item-desc {
          color: var(--gray-600);
          font-size: 0.9rem;
          line-height: 1.5;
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
          max-width: 600px;
          margin: 0 auto;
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
          
          .symptoms-grid,
          .causes-grid,
          .types-grid,
          .prevention-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .treatment-highlight,
          .types-section {
            padding: 2rem;
          }

          .benefits-section {
            padding: 1rem 0;
          }

          .benefits-title {
            font-size: 1.3rem;
          }

          .benefits-subtitle {
            font-size: 0.9rem;
          }

          .benefit-card {
            padding: 0.75rem;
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> »{" "}
              <a href="/diseases/respiratory-health">Respiratory Health</a> »
              Bronchitis
            </nav>

            <motion.h1
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Bronchitis Treatment
            </motion.h1>

            <div className="hero-subtitle">
              Effective homoeopathic Treatment for Respiratory Recovery
            </div>

            <p className="hero-description">
              Bronchitis is a respiratory disease affecting the bigger airways
              called bronchi. Our comprehensive homoeopathic treatment addresses
              both acute and chronic bronchitis with personalized care,
              targeting inflammation and restoring healthy airway function
              naturally.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Bronchitis Section */}
          <motion.section
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-header">
              <div className="section-icon">
                <Stethoscope size={24} />
              </div>
              <h2 className="section-title">Understanding Bronchitis</h2>
            </div>
            <p className="section-text">
              Bronchitis is a lung disease in which the bigger airways called
              bronchi (classified as primary, secondary, and tertiary bronchi)
              become affected. Inflammation in the inner lining obstructs air
              flow, causing swelling and narrowing of bronchial airways.
            </p>
            <p className="section-text">
              An infection that generally starts in your nose or throat passes
              onto the bronchi through the bronchial tubes. Your body fights
              this infection, causing swelling in the affected parts and
              narrowing down the bronchial airways. This results in increased
              mucus production and persistent coughing as the primary symptoms.
            </p>
          </motion.section>

          {/* Symptoms Section */}
          <motion.section
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-header">
              <div className="section-icon">
                <Heart size={24} />
              </div>
              <h2 className="section-title">Recognizing Bronchitis Symptoms</h2>
            </div>
            <p className="section-text">
              In bronchitis, the small hair-like structures called cilia that
              move phlegm out of your lungs become damaged, causing mucus to be
              trapped in the lungs. This leads to irritated and swollen lung
              walls, narrowed airways, and trapped stale air instead of proper
              exhalation.
            </p>

            <div className="symptoms-grid">
              {[
                "Constant cough producing yellow, white, or green phlegm",
                "Wheezing and breathlessness during activities",
                "Shortness of breath during physical activities",
                "Persistent fatigue and weakness",
                "Swelling in foot, ankle, or legs",
                "Frequent headaches and discomfort",
                "Chest tightness and respiratory difficulty",
                "Difficulty sleeping due to coughing",
              ].map((symptom, index) => (
                <motion.div
                  key={index}
                  className="symptom-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="symptom-title">
                    <span className="symptom-bullet"></span>
                    {symptom}
                  </div>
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
                <Shield size={24} />
              </div>
              <h2 className="section-title">Main Causes of Bronchitis</h2>
            </div>
            <p className="section-text">
              Smoking is the leading cause of bronchitis and the main reason for
              acute bronchitis worsening to become chronic. Statistics show that
              more than 90% of people with bronchitis either smoke or used to
              smoke. However, there are other important causes to consider:
            </p>

            <div className="causes-grid">
              {[
                "Smoking tobacco (primary cause)",
                "Secondhand smoke exposure",
                "Air pollution irritants (ozone and nitrogen dioxide)",
                "Dust exposure (coal or grain dust)",
                "Chemical fumes (hairspray, paints, welding fumes)",
                "Engine exhaust and industrial emissions",
                "Viral and bacterial infections",
                "Weakened immune system",
              ].map((cause, index) => (
                <motion.div
                  key={index}
                  className="cause-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="cause-title">
                    <span className="cause-bullet"></span>
                    {cause}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Types of Bronchitis Section */}
          <motion.section
            className="types-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="types-title">
              <Users size={32} />
              Types of Bronchitis
            </h3>
            <p className="section-text">
              Bronchitis is classified into two main types based on severity and
              duration. Understanding the difference is crucial for proper
              treatment:
            </p>

            <div className="types-grid">
              <div className="type-card">
                <div className="type-header">
                  <div className="type-icon">⚡</div>
                  Acute Bronchitis
                </div>
                <div className="type-description">
                  Also called short-term bronchitis, this results from a viral
                  infection. The disease is contagious and causes inflammation
                  in the bronchial tubes. While a standard course of medicines
                  can help, it's often misjudged because it doesn't show major
                  complications initially. In many cases with healthy
                  metabolism, the body can eliminate it naturally.
                </div>
              </div>

              <div className="type-card">
                <div className="type-header">
                  <div className="type-icon">🔄</div>
                  Chronic Bronchitis
                </div>
                <div className="type-description">
                  This is a chronic stage resulting from neglect of acute
                  symptoms or due to lower metabolism levels. Patients
                  experience long-term inflammation of the bronchi (from 3
                  months to several years). It can contribute to chronic
                  obstructive pulmonary disease (COPD) and requires
                  comprehensive treatment.
                </div>
              </div>
            </div>
          </motion.section>

          {/* Prevention Section */}
          <motion.section
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="prevention-section">
              <div className="prevention-title">
                <Shield size={28} />
                Prevention Strategies
              </div>
              <p className="prevention-text">
                Early detection and prevention are crucial for managing
                bronchitis effectively. Here are key strategies for both acute
                and chronic bronchitis prevention:
              </p>

              <div className="prevention-grid">
                <div className="prevention-item">
                  <div className="prevention-item-title">Hand Hygiene</div>
                  <div className="prevention-item-desc">
                    Wash hands frequently with soap and water for at least 20
                    seconds to prevent viral infections.
                  </div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Vaccination</div>
                  <div className="prevention-item-desc">
                    Get updated flu and pneumonia vaccines to protect against
                    respiratory infections.
                  </div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Quit Smoking</div>
                  <div className="prevention-item-desc">
                    Stop smoking and avoid secondhand smoke - the number one
                    cause of bronchitis.
                  </div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Avoid Irritants</div>
                  <div className="prevention-item-desc">
                    Stay away from chemicals, aerosol sprays, and wear
                    protective equipment if working around dust or fumes.
                  </div>
                </div>
              </div>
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
              homoeopathic Bronchitis Treatment Excellence
            </h3>
            <p className="treatment-text">
              homoeopathy offers one of the most effective treatment methods
              through medicines derived from exhaustive laboratory experiments
              on natural substances. Our homoeopathic bronchitis treatment is
              specially formulated for each individual, proving immensely
              effective in relieving symptoms such as continuous/recurrent colds
              and cough.
            </p>
            <p className="treatment-text">
              Our personalized approach ultimately improves your immunity and
              general health while reducing the severity and frequency of
              symptoms in chronic bronchitis cases. Early diagnosis prevents
              disease progression and eliminates possible complications through
              proper natural treatment that supports long-term respiratory
              health.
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
                Restore Your Respiratory Health Naturally
              </motion.h2>
              <motion.p
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience comprehensive healing that addresses both acute and
                chronic bronchitis with safe, natural homoeopathic remedies that
                support long-term respiratory wellness.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={24} />,
                  title: "Natural Healing Process",
                  desc: "Gentle, natural remedies that work with your body's healing mechanisms without harmful side effects or chemical dependencies.",
                },
                {
                  icon: <Clock size={24} />,
                  title: "Comprehensive Recovery",
                  desc: "Addresses both acute and chronic bronchitis with personalized treatment plans for sustained respiratory improvement.",
                },
                {
                  icon: <Users size={24} />,
                  title: "Individual Care Approach",
                  desc: "Treatment specially formulated for each patient based on symptoms, health condition, and unique constitution.",
                },
                {
                  icon: <Award size={24} />,
                  title: "Immunity Enhancement",
                  desc: "Improves overall immunity and general health while reducing severity and frequency of respiratory symptoms.",
                },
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

export default BronchitisPage;
