import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Stethoscope, Heart, AlertTriangle, Zap, Target, CheckCircle } from "lucide-react";

const AcneTreatmentPage: React.FC = () => {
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
          background:linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),  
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

        /* Stats Section - Smaller and at the end */
        .stats-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1rem;
          padding: 1.5rem;
          margin: 2rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .stats-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .stats-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-align: center;
          justify-content: center;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 1rem;
        }

        .stat-card {
          background: white;
          padding: 1rem;
          border-radius: 0.75rem;
          border: 1px solid var(--maroon-100);
          text-align: center;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(139, 21, 56, 0.1);
        }

        .stat-number {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary-maroon);
          margin-bottom: 0.25rem;
        }

        .stat-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--gray-700);
        }

        /* Triggers Grid */
        .triggers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }

        .trigger-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .trigger-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          border-left-color: var(--maroon-700);
        }

        .trigger-title {
          font-weight: 600;
          color: var(--gray-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .trigger-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--primary-maroon);
          border-radius: 50%;
        }

        /* How it Works Section - Smaller size */
        .how-it-works-section {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 3px solid var(--primary-maroon);
        }

        .how-it-works-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-align: center;
          justify-content: center;
        }

        .process-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 1rem;
        }

        .step-card {
          background: var(--gray-50);
          padding: 1rem;
          border-radius: 0.75rem;
          border-left: 3px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .step-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .step-number {
          background: var(--primary-maroon);
          color: white;
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          margin-bottom: 0.75rem;
          font-size: 0.75rem;
        }

        .step-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .step-desc {
          color: var(--gray-600);
          font-size: 0.8rem;
          line-height: 1.4;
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

        /* Benefits Section */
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
          
          .triggers-grid,
          .process-steps,
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          
          .treatment-highlight,
          .stats-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/skin-care">Skin Care</a> » Acne Treatment
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Acne Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Complete homoeopathic Solution for Clear Skin</div>
            
            <p className="hero-description">
              Acne is a common skin disorder affecting the oil glands at the base of hair follicles. Our homoeopathic treatment provides a comprehensive approach to treating all types of acne by addressing root causes, hormonal imbalances, and emotional factors without harmful side effects.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Acne Section */}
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
              <h2 className="section-title">Understanding Acne Formation</h2>
            </div>
            <p className="section-text">
              Acne occurs when oil or sebum is secreted from the sebaceous glands present in hair follicles. Hair follicles are connected to sebaceous glands, which secrete an oily substance known as sebum. When the small pores inside the follicle are filled up, the sebum spreads over the skin and gives an oily appearance to it.
            </p>
            <p className="section-text">
              If the secretion of oily substances from the sebum gland increases and there lies an excess of dead skin cells, the combination of the same can form a soft plug that obstructs the skin pore. If this condition is prolonged, this may result in inflammation in some portion of your face, consequently leading to a pimple.
            </p>
          </motion.section>

          {/* Triggers Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-header">
              <div className="section-icon">
                <AlertTriangle size={24} />
              </div>
              <h2 className="section-title">Common Acne Triggers</h2>
            </div>
            <p className="section-text">
              Factors like the menstrual cycle, stress, and anxiety can be one of the main risk factors behind pimple formation. Understanding these triggers helps in effective treatment and prevention:
            </p>
            
            <div className="triggers-grid">
              {[
                'Hormonal imbalance during puberty and menstruation',
                'Chemical cosmetics and harsh skincare products',
                'Imbalanced lifestyle and poor sleep patterns',
                'Overdosing medications and antibiotics',
                'Excessive sweating and poor hygiene',
                'Lack of water intake and dehydration',
                'Improper dietary schedule and high glycemic foods',
                'Genetics and family history of acne'
              ].map((trigger, index) => (
                <motion.div 
                  key={index}
                  className="trigger-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="trigger-title">
                    <span className="trigger-bullet"></span>
                    {trigger}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* How Acne Develops Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="how-it-works-section">
              <div className="how-it-works-title">
                <Zap size={20} />
                How Acne Develops in Your Skin
              </div>
              
              <div className="process-steps">
                <div className="step-card">
                  <div className="step-number">1</div>
                  <div className="step-title">Sebum Production</div>
                  <div className="step-desc">Sebaceous glands produce excess oil (sebum) that spreads over the skin surface, creating an oily appearance and potentially clogging pores.</div>
                </div>
                <div className="step-card">
                  <div className="step-number">2</div>
                  <div className="step-title">Pore Obstruction</div>
                  <div className="step-desc">Dead skin cells combine with excess sebum to form a soft plug that obstructs the skin pore, preventing normal oil flow.</div>
                </div>
                <div className="step-card">
                  <div className="step-number">3</div>
                  <div className="step-title">Bacterial Growth</div>
                  <div className="step-desc">The severity and frequency of acne formation depend on the strain of bacteria. Different bacterial strains can either trigger pimples or help keep skin clear.</div>
                </div>
                <div className="step-card">
                  <div className="step-number">4</div>
                  <div className="step-title">Inflammation</div>
                  <div className="step-desc">Prolonged obstruction leads to inflammation in affected areas of the face, resulting in the formation of visible pimples and acne lesions.</div>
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
              Revolutionary homoeopathic Acne Treatment
            </h3>
            <p className="treatment-text">
              homoeopathy can effectively counter all possible causes of acne and fix this condition from the root. The mechanism of purification and detoxification of harmful toxins is primarily used through various herbal medications and naturally driven treatment therapies. This feature makes homoeopathy a viable option to counter any possible cause of acne in the future as the body is wholly detoxed from within.
            </p>
            <p className="treatment-text">
              homoeopathy is the only medical field that focuses on the emotional and psychological side of the disease as it understands the importance of stress management in curing any condition. Thus, factors like grief, anger, agony, anxiety, fear, and depression are countered, and appropriate medications of antioxidant and antidepressant properties are provided. The results of our treatment are visible within a time span of a month.
            </p>
            <p className="treatment-text">
              There is no universal or standardized treatment for acne as the reasonable causes behind the occurrence of this condition vary from person to person. This is the reason why homoeopathic-based treatment options provide personalized treatment to each patient suffering from acne, addressing stress management, hormonal imbalance, lifestyle habits, dietary schedules, and skin allergies with different responses tailored to individual needs.
            </p>
          </motion.section>

          {/* Stats Section - Moved to end and made smaller */}
          <motion.section 
            className="stats-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="stats-title">
              <Target size={20} />
              Acne Facts and Statistics
            </h3>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">3/4</div>
                <div className="stat-label">People Affected</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">12-18</div>
                <div className="stat-label">Years Peak Age</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">5-10</div>
                <div className="stat-label">Years Duration</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">30+</div>
                <div className="stat-label">Can Continue Beyond</div>
              </div>
            </div>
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
                Clear Skin Naturally with homoeopathic Treatment
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience comprehensive acne treatment that addresses root causes, emotional factors, and provides long-lasting clear skin without harmful side effects.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Root Cause Treatment",
                  desc: "Addresses all possible causes of acne through purification and detoxification of harmful toxins using natural herbal medications."
                },
                {
                  icon: <Heart size={20} />,
                  title: "Emotional Balance",
                  desc: "Only medical field that focuses on emotional and psychological factors, managing stress, anxiety, depression, and anger effectively."
                },
                {
                  icon: <Users size={20} />,
                  title: "Personalized Approach",
                  desc: "Customized treatment for each patient as acne causes vary from person to person, ensuring optimal results for individual needs."
                },
                {
                  icon: <CheckCircle size={20} />,
                  title: "Visible Results",
                  desc: "Treatment results are visible within a month, providing long-lasting benefits and preventing future acne formation through complete detoxification."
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

export default AcneTreatmentPage;