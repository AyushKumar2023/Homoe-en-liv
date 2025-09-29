import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock, Stethoscope, Heart } from "lucide-react";

const AsthmaPage: React.FC = () => {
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
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .cause-category {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 4px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .cause-category:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        }

        .cause-category-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .cause-category-icon {
          width: 2rem;
          height: 2rem;
          background: var(--maroon-100);
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-maroon);
        }

        .cause-list {
          list-style: none;
          padding: 0;
        }

        .cause-item {
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--gray-100);
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--gray-600);
        }

        .cause-item:last-child {
          border-bottom: none;
        }

        .cause-dot {
          width: 0.375rem;
          height: 0.375rem;
          background: var(--primary-maroon);
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Types Section */
        .types-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .type-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border: 2px solid var(--maroon-100);
          transition: all 0.3s ease;
        }

        .type-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(139, 21, 56, 0.1);
        }

        .type-title {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.75rem;
        }

        .type-description {
          color: var(--gray-600);
          line-height: 1.6;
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
          .types-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .treatment-highlight {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/respiratory-health">Respiratory Health</a> » Asthma
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Asthma Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Natural homoeopathic Care for Long-term Relief</div>
            
            <p className="hero-description">
              Asthma is a long-term disorder of the lungs that makes it hard for you to breathe easily. Our homoeopathic treatment focuses on reducing mucus over-secretion from the bronchi and addressing the root causes naturally without side effects.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Asthma Section */}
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
              <h2 className="section-title">Understanding Asthma</h2>
            </div>
            <p className="section-text">
              Asthma occurs when your airways become swollen and inflamed, producing excess mucus that leads to wheezing and breathlessness. It is a prevalent respiratory disorder that can develop at any age, though people who smoke tobacco or are exposed to passive smoking regularly are more vulnerable.
            </p>
            <p className="section-text">
              Anyone can develop asthma anytime, but our homoeopathic approach treats and alleviates the over-secretion of mucus from the bronchi naturally, providing long-lasting relief without the side effects often associated with conventional medications.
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
              <h2 className="section-title">Recognizing Asthma Symptoms</h2>
            </div>
            <p className="section-text">
              Early recognition of asthma symptoms is crucial for effective treatment. Watch for these common signs that may indicate asthma:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Persistent cough, especially at night',
                'Rapid heartbeat during episodes',
                'Breathlessness and difficulty breathing',
                'Fatigue and feeling tired easily',
                'Chest tightness and pain',
                'Wheezing sounds when breathing',
                'Trouble sleeping due to breathlessness',
                'Decreased mental alertness'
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
              <h2 className="section-title">Main Causes of Asthma</h2>
            </div>
            <p className="section-text">
              Understanding the various triggers and causes of asthma helps in developing effective prevention strategies and personalized treatment plans:
            </p>
            
            <div className="causes-grid">
              <motion.div 
                className="cause-category"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="cause-category-title">
                  <div className="cause-category-icon">🧬</div>
                  Genetic & Environmental
                </div>
                <ul className="cause-list">
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Family history of asthma
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Environmental factors in childhood
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Viral infections (RSV)
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Passive smoking exposure
                  </li>
                </ul>
              </motion.div>

              <motion.div 
                className="cause-category"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="cause-category-title">
                  <div className="cause-category-icon">🚬</div>
                  Lifestyle Triggers
                </div>
                <ul className="cause-list">
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Tobacco smoke (active/passive)
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Obesity (BMI 30+)
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Stress and emotional factors
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Certain medications (NSAIDs)
                  </li>
                </ul>
              </motion.div>

              <motion.div 
                className="cause-category"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="cause-category-title">
                  <div className="cause-category-icon">🌿</div>
                  Allergens & Irritants
                </div>
                <ul className="cause-list">
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Pollen and dust mites
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Mold and pet dander
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Air pollution and chemicals
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Strong smells and cleaners
                  </li>
                </ul>
              </motion.div>
            </div>
          </motion.section>

          {/* Types of Asthma Section */}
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
              <h2 className="section-title">Types of Asthma</h2>
            </div>
            <p className="section-text">
              Different types of asthma require different treatment approaches. Understanding your specific type helps in developing the most effective treatment plan:
            </p>
            
            <div className="types-grid">
              {[
                {
                  title: "Allergic Asthma",
                  description: "Caused by allergens like pollens, molds, and other environmental triggers. This is the most common type of asthma."
                },
                {
                  title: "Non-Allergic Asthma",
                  description: "Triggered by external factors including stress, weather changes, exercise, and illness rather than allergens."
                },
                {
                  title: "Exercise-Induced Asthma",
                  description: "Occurs during physical activity when breathing in air that is drier than the air present in the lungs."
                },
                {
                  title: "Occupational Asthma",
                  description: "Affects people working in or near chemical industries, caused by workplace irritants and chemicals."
                },
                {
                  title: "Cough-Variant Asthma",
                  description: "Characterized primarily by a persistent, long-term cough that may be the only symptom present."
                },
                {
                  title: "Adult-Onset Asthma",
                  description: "More common in people over 40 years, often developing later in life due to various triggers."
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
                  <div className="type-description">{type.description}</div>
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
              Why Choose homoeopathy Over Conventional Treatment?
            </h3>
            <p className="treatment-text">
              Conventional allopathic medicines mainly focus on eliminating disease symptoms by influencing the body's natural defense mechanisms, while homoeopathy adopts the body's biological responses by stimulating natural healing and attacking the root cause of the disease.
            </p>
            <p className="treatment-text">
              homoeopathy follows the principle that "the source that causes the problem will also cure it." Our treatment provides relief based on the utilization of intensely diluted natural substances that help the body heal itself. We focus on minimal dosages for maximum effectiveness, using natural elements like belladonna, lavender, arnica, and phosphoric acid for safe, long-lasting results.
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
                Breathe Easy with Natural Asthma Treatment
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience the power of homoeopathic treatment that addresses root causes and provides lasting relief from asthma symptoms naturally.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={24} />,
                  title: "Natural & Safe Treatment",
                  desc: "No side effects or chemical dependencies. Our natural remedies work harmoniously with your body's healing mechanisms."
                },
                {
                  icon: <Clock size={24} />,
                  title: "Long-lasting Relief",
                  desc: "Address root causes rather than just symptoms for sustained improvement and reduced frequency of asthma attacks."
                },
                {
                  icon: <Users size={24} />,
                  title: "Personalized Care",
                  desc: "Individual treatment plans based on your specific triggers, symptoms, and health condition for optimal results."
                },
                {
                  icon: <Award size={24} />,
                  title: "Holistic Approach",
                  desc: "Comprehensive treatment that improves overall respiratory health, immunity, and general well-being."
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

export default AsthmaPage;