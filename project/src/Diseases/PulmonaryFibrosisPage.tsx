import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock, Stethoscope, Heart, AlertTriangle } from "lucide-react";

const PulmonaryFibrosisPage: React.FC = () => {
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
          background: linear-gradient(to bottom, var(--green-50) 0%, white 100%);
        }

        /* Header Section */
        .hero-header {
          background:linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),  url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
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
          color: #f9fafb;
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

        /* Risk Factors Section */
        .risk-factors-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 3rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .risk-factors-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .risk-factors-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .risk-factors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .risk-factor-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        }

        .risk-factor-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
        }

        .risk-factor-desc {
          color: var(--gray-600);
          font-size: 0.9rem;
          line-height: 1.5;
        }

        /* Complications Section */
        .complications-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 3rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .complications-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .complications-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .complications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .complication-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        }

        .complication-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
        }

        .complication-desc {
          color: var(--gray-600);
          font-size: 0.9rem;
          line-height: 1.5;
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

        /* Diagnosis Section */
        .diagnosis-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
        }

        .diagnosis-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .diagnosis-text {
          color: var(--gray-600);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .diagnosis-highlight {
          background: white;
          padding: 1.5rem;
          border-radius: 0.75rem;
          border-left: 4px solid var(--primary-maroon);
        }

        .diagnosis-highlight-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
        }

        .diagnosis-list {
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
          
          .causes-grid,
          .risk-factors-grid,
          .complications-grid,
          .prevention-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          
          .treatment-highlight,
          .risk-factors-section,
          .complications-section,
          .diagnosis-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/respiratory-health">Respiratory Health</a> » Pulmonary Fibrosis
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Pulmonary Fibrosis Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Advanced homoeopathic Care for Lung Scarring</div>
            
            <p className="hero-description">
              Pulmonary fibrosis is a chronic lung disease where lung tissues become damaged or thickened, preventing proper lung function. Our holistic homoeopathic approach counters underlying causes for effective treatment without side effects.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Pulmonary Fibrosis Section */}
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
              <h2 className="section-title">Understanding Pulmonary Fibrosis</h2>
            </div>
            <p className="section-text">
              Pulmonary fibrosis is a chronic stage lung disease in which lung tissues get damaged or thicken and prevent the lungs from working properly. The scarring related to the disease can be the result of many factors, by which, in most cases, medical experts get failed to find the exact reason for the problem.
            </p>
            <p className="section-text">
              The disease can cause breathlessness and may prevent your body from getting necessary oxygen, resulting in heart failure, respiratory failure, and other severe complications. This progressive condition naturally worsens with time, making early detection and treatment crucial for patient outcomes.
            </p>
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
              <h2 className="section-title">What Causes Pulmonary Fibrosis?</h2>
            </div>
            <p className="section-text">
              Pulmonary fibrosis can result from various factors, though in many cases the exact cause remains unknown (idiopathic). Understanding these causes helps in prevention and targeted treatment approaches:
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
                  <div className="cause-category-icon"><Shield size={16} /></div>
                  Autoimmune Diseases
                </div>
                <ul className="cause-list">
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Rheumatoid Arthritis
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Lupus erythematosus (commonly called lupus)
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Scleroderma
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Polymyositis and Dermatomyositis
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Vasculitis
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
                  <div className="cause-category-icon"><AlertTriangle size={16} /></div>
                  Environmental Factors
                </div>
                <ul className="cause-list">
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Asbestos fiber exposure
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Grain dust inhalation
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Silica dust exposure
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Harmful gas exposure
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Radiation exposure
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
                  <div className="cause-category-icon"><Heart size={16} /></div>
                  Medical & Other Causes
                </div>
                <ul className="cause-list">
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Certain medications
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Bacterial, viral, and hepatitis C infections
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Herpes and other viral infections
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Idiopathic (unknown cause)
                  </li>
                  <li className="cause-item">
                    <span className="cause-dot"></span>
                    Cigarette smoking
                  </li>
                </ul>
              </motion.div>
            </div>
          </motion.section>

          {/* Risk Factors Section */}
          <motion.section 
            className="risk-factors-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="risk-factors-title">
              <Users size={32} />
              Leading Risk Factors for Pulmonary Fibrosis
            </h3>
            
            <div className="risk-factors-grid">
              {[
                {
                  title: "Autoimmune Disease",
                  desc: "Having existing autoimmune conditions increases risk of developing lung scarring and fibrosis."
                },
                {
                  title: "Smoking History",
                  desc: "Current or former smokers have significantly higher risk due to lung damage from tobacco chemicals."
                },
                {
                  title: "Medication Use",
                  desc: "Regular intake of certain drugs associated with pulmonary fibrosis requires medical supervision."
                },
                {
                  title: "Occupational Exposure",
                  desc: "Working in farming, construction, or mining industries with dust and chemical exposure."
                },
                {
                  title: "Family History",
                  desc: "Genetic predisposition and family history of lung diseases increase susceptibility."
                },
                {
                  title: "Cancer Treatment",
                  desc: "Previous chest radiation therapy or chemotherapy treatments can damage lung tissue."
                }
              ].map((factor, index) => (
                <motion.div 
                  key={index}
                  className="risk-factor-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="risk-factor-title">{factor.title}</div>
                  <div className="risk-factor-desc">{factor.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Complications Section */}
          <motion.section 
            className="complications-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="complications-title">
              <AlertTriangle size={32} />
              Serious Complications of Untreated Pulmonary Fibrosis
            </h3>
            
            <div className="complications-grid">
              {[
                {
                  title: "Severe Breathing Difficulties",
                  desc: "Progressive lung scarring leads to increasingly severe shortness of breath and respiratory distress."
                },
                {
                  title: "Sleep Disturbances",
                  desc: "Breathing difficulties cause frequent nighttime awakening, resulting in daytime fatigue and exhaustion."
                },
                {
                  title: "Mental Health Impact",
                  desc: "Long-term breathing problems develop into depression, anxiety, and panic disorders affecting quality of life."
                },
                {
                  title: "Heart Failure Risk",
                  desc: "Reduced oxygen levels strain the heart, potentially leading to heart failure and cardiovascular complications."
                },
                {
                  title: "Respiratory Failure",
                  desc: "Advanced fibrosis can result in complete respiratory failure requiring emergency medical intervention."
                },
                {
                  title: "Reduced Life Expectancy",
                  desc: "Without proper treatment, progressive lung damage significantly impacts overall life expectancy and quality."
                }
              ].map((complication, index) => (
                <motion.div 
                  key={index}
                  className="complication-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="complication-title">{complication.title}</div>
                  <div className="complication-desc">{complication.desc}</div>
                </motion.div>
              ))}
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
                Prevention & Management Strategies
              </div>
              
              <div className="prevention-grid">
                <div className="prevention-item">
                  <div className="prevention-item-title">Quit Smoking</div>
                  <div className="prevention-item-desc">Make lifestyle changes and quit smoking completely. Avoid secondhand smoke as it's equally harmful to your lungs.</div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Nutritious Diet</div>
                  <div className="prevention-item-desc">Take calorie-rich foods due to difficulty eating and extra energy needed for breathing. Eat six mini-meals instead of three large meals daily.</div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Stay Active</div>
                  <div className="prevention-item-desc">Being physically active and regular exercise helps maintain normal lung functioning and keeps stress away.</div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Adequate Rest</div>
                  <div className="prevention-item-desc">Take 6-8 hours of sleep every day and rest during the day. This increases energy flow and helps deal with illness-related stress.</div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Diagnosis Section */}
          <motion.section 
            className="diagnosis-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="diagnosis-title">
              <Stethoscope size={28} />
              Early Diagnosis is Critical - Don't Delay!
            </h3>
            <p className="diagnosis-text">
              Early detection of symptoms and early diagnosis not only prevent the progression of the disease but help ensure long life by eliminating the menace of possible complications through proper treatment. The prognosis differs in patients depending on their overall health, severity, age, and lifestyle choices. According to healthcare researchers, older age usually means a worse prognosis.
            </p>
            
            <div className="diagnosis-highlight">
              <div className="diagnosis-highlight-title">Essential Diagnostic Tests for Pulmonary Fibrosis:</div>
              <div className="diagnosis-list">
                • <strong>Chest X-ray:</strong> Initial imaging to detect lung abnormalities<br/>
                • <strong>CT Scan:</strong> Detailed lung imaging for accurate assessment<br/>
                • <strong>Pulmonary Function Test:</strong> Measures lung capacity and efficiency<br/>
                • <strong>Arterial Blood Gas Test:</strong> Evaluates oxygen and carbon dioxide levels<br/>
                • <strong>Tissue Biopsy:</strong> Definitive diagnosis through lung tissue examination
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
              Holistic homoeopathic Treatment for Pulmonary Fibrosis
            </h3>
            <p className="treatment-text">
              At Our clinic, we focus not only on curing pulmonary fibrosis but also on countering its underlying causes. We use a holistic approach based upon the key factors of the symptoms and comfortability of the individual. Medications are provided after looking at the patient's causes, symptoms, and condition.
            </p>
            <p className="treatment-text">
              Our clinic has medically proved that lung function can be improved with time using homoeopathic medications. People under our homoeopathic pulmonary fibrosis treatment experience a general sense of well-being, improved breathing capacity, and enhanced quality of life through natural healing methods.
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
                Restore Your Lung Health Naturally
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience comprehensive healing that addresses root causes of pulmonary fibrosis with safe, natural homoeopathic treatment that improves lung function and overall well-being.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Holistic Approach",
                  desc: "Focus on countering underlying causes while treating symptoms for comprehensive lung health improvement."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Proven Recovery",
                  desc: "Medically proven that lung function can improve over time with personalized homoeopathic medications."
                },
                {
                  icon: <Users size={20} />,
                  title: "Individual Care",
                  desc: "Treatment based on patient's specific causes, symptoms, and condition for optimal comfort and results."
                },
                {
                  icon: <Award size={20} />,
                  title: "Enhanced Well-being",
                  desc: "Patients experience general sense of well-being, improved breathing, and better quality of life naturally."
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

export default PulmonaryFibrosisPage;