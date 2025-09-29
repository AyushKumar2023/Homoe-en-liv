import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock, Stethoscope, Heart, AlertTriangle } from "lucide-react";

const ChronicCoughPage: React.FC = () => {
  return (
    <div>
      <style>{`
        :root {
          --primary-maroon: #8B1538;
          --light-maroon: #A01B4A;
          --maroon-50: #fdf2f8;
          --maroon-100: #fce7f3;
          --maroon-600: #8B1538;
          --maroon-700: #7A1230;
          --gray-50: #f9fafb;
          --gray-100: #f3f4f6;
          --gray-600: #4b5563;
          --gray-700: #374151;
          --gray-900: #111827;
          --red-600: #dc2626;
          --blue-600: #2563eb;
          --orange-600: #ea580c;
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

        .cause-description {
          color: var(--gray-600);
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .cause-highlight {
          background: var(--primary-maroon);
          color: white;
          padding: 0.5rem 0.75rem;
          border-radius: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
          display: inline-block;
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

        /* Risk Factors Section */
        .risk-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
        }

        .risk-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .risk-text {
          color: var(--gray-600);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .risk-highlight {
          background: white;
          padding: 1.5rem;
          border-radius: 0.75rem;
          border-left: 4px solid var(--primary-maroon);
        }

        .risk-highlight-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
        }

        .risk-stats {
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
          .prevention-grid,
          .complications-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          
          .treatment-highlight,
          .complications-section,
          .risk-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/respiratory-health">Respiratory Health</a> » Chronic Cough
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Chronic Cough Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Comprehensive homoeopathic Care for Persistent Cough</div>
            
            <p className="hero-description">
              A chronic cough lasting two months or longer can significantly impact your quality of life. Our homoeopathic approach targets the root causes of persistent cough, providing natural relief without side effects for GERD, asthma, and other underlying conditions.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Chronic Cough Section */}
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
              <h2 className="section-title">Understanding Chronic Cough</h2>
            </div>
            <p className="section-text">
              A chronic cough is defined as a cough that persists for two months or longer, often accompanied by excess mucus in the back of the throat, shortness of breath, stuffy nose, heartburn, and other uncomfortable symptoms. It may be caused by sinus infections, GERD, asthma, or other relevant respiratory conditions.
            </p>
            <p className="section-text">
              Chronic cough can also result from tobacco consumption or breathing passive smoke for extended periods. The persistent nature of this condition can significantly affect sleep, work productivity, and overall quality of life, making professional treatment essential for effective management.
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
              <h2 className="section-title">Recognizing Chronic Cough Symptoms</h2>
            </div>
            <p className="section-text">
              Chronic cough symptoms can vary but typically persist for weeks or months. Early recognition helps in seeking appropriate treatment before complications develop:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Stuffy or running nose',
                'Hoarse voice from throat irritation',
                'Persistent sore throat',
                'Sour taste in the mouth',
                'Irritating sensation in throat or chest',
                'Vocal cord dysfunction',
                'Difficulty sleeping due to coughing',
                'Throat clearing and excess mucus'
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
              <h2 className="section-title">Main Causes of Chronic Cough</h2>
            </div>
            <p className="section-text">
              Understanding the underlying causes of chronic cough is essential for effective treatment. Here are the primary conditions and factors that contribute to persistent coughing:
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
                  <div className="cause-category-icon"><Stethoscope size={16} /></div>
                  GERD (Gastro-Esophageal Reflux Disease)
                </div>
                <div className="cause-description">
                  A condition where stomach acid flows back into the throat, causing chronic irritation and persistent cough. This "heartburn cough" is one of the most common causes of chronic cough.
                </div>
                <div className="cause-highlight">Primary Trigger</div>
              </motion.div>

              <motion.div 
                className="cause-category"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="cause-category-title">
                  <div className="cause-category-icon"><Heart size={16} /></div>
                  Postnasal Drip
                </div>
                <div className="cause-description">
                  Mucus dripping down the back of the throat causes irritation and coughing. Often feels like "a tickle in the back of the throat" and can persist for weeks or months.
                </div>
                <div className="cause-highlight">Common Cause</div>
              </motion.div>

              <motion.div 
                className="cause-category"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="cause-category-title">
                  <div className="cause-category-icon"><Shield size={16} /></div>
                  Respiratory Conditions
                </div>
                <div className="cause-description">
                  Asthma, COPD, bronchitis, and other respiratory diseases can cause persistent cough. Blood pressure medications (ACE inhibitors) are also known triggers.
                </div>
                <div className="cause-highlight">Medical Conditions</div>
              </motion.div>

              <motion.div 
                className="cause-category"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="cause-category-title">
                  <div className="cause-category-icon"><AlertTriangle size={16} /></div>
                  Infections
                </div>
                <div className="cause-description">
                  Bacterial pneumonia, fungal infections, and tuberculosis can cause chronic cough. Pertussis (whooping cough) particularly affects adults and causes persistent symptoms.
                </div>
                <div className="cause-highlight">Infectious Causes</div>
              </motion.div>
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
              Potential Complications of Untreated Chronic Cough
            </h3>
            
            <div className="complications-grid">
              {[
                {
                  title: "Loss of Bladder Control",
                  desc: "Physical pressure from coughing can cause stress incontinence, leading to involuntary urine leakage during coughing episodes."
                },
                {
                  title: "Sleep Disruption",
                  desc: "Persistent nighttime coughing leads to frequent awakening, causing daytime fatigue and reduced quality of life."
                },
                {
                  title: "Severe Headaches",
                  desc: "Intense coughing can trigger primary or secondary headaches, classified by doctors as cough-induced headaches."
                },
                {
                  title: "Vomiting Episodes",
                  desc: "Powerful coughing can cause nausea and vomiting, often triggered by mucus dripping down the throat."
                },
                {
                  title: "Intense Sweating",
                  desc: "Chronic cough with blood in mucus may be accompanied by fever, chills, and excessive sweating."
                },
                {
                  title: "Rib Fractures",
                  desc: "Constant forceful coughing can exceed the elastic limits of ribs, causing fractures in the most susceptible areas."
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

          {/* Risk Factors Section */}
          <motion.section 
            className="risk-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="risk-title">
              <Users size={28} />
              Who Is at Higher Risk?
            </h3>
            <p className="risk-text">
              Chronic cough affects approximately 10% of the adult population and is connected to impaired quality of life. The majority of patients seeking medical assistance are adults, with some specific risk factors making certain groups more vulnerable.
            </p>
            
            <div className="risk-highlight">
              <div className="risk-highlight-title">Key Risk Demographics</div>
              <div className="risk-stats">
                • <strong>Smokers:</strong> Present and former smokers are at highest risk of developing chronic cough<br/>
                • <strong>Women:</strong> The disease is predominant in women, with more sensitive cough reflexes<br/>
                • <strong>Middle-aged & Older Adults:</strong> Community-dwelling populations face increased risk<br/>
                • <strong>Passive Smoke Exposure:</strong> Secondhand smoke significantly increases risk<br/>
                • <strong>Pollution Exposure:</strong> Environmental factors contribute to chronic cough development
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
                Prevention & Management Strategies
              </div>
              
              <div className="prevention-grid">
                <div className="prevention-item">
                  <div className="prevention-item-title">Steam Therapy</div>
                  <div className="prevention-item-desc">Take steam regularly to ease cough and soothe throat irritation - a traditional, effective method for relief.</div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Honey Intake</div>
                  <div className="prevention-item-desc">Honey helps loosen cough naturally. Note: Do not give honey to children under 1 year due to bacterial risks.</div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Stay Hydrated</div>
                  <div className="prevention-item-desc">Drink plenty of fluids including water, fruit juices, and warm beverages like tea or milk to soothe the throat.</div>
                </div>
                <div className="prevention-item">
                  <div className="prevention-item-title">Avoid Tobacco</div>
                  <div className="prevention-item-desc">Direct smoking and passive smoke exposure irritate lungs and worsen chronic cough symptoms significantly.</div>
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
              Effective homoeopathic Treatment for Chronic Cough
            </h3>
            <p className="treatment-text">
              The treatment of chronic cough is challenging because of its multifactorial nature, which is why it has been described as a distinct clinical syndrome. homoeopathy is very effective in treating all kinds of respiratory diseases, offering a natural approach that addresses root causes rather than just symptoms.
            </p>
            <p className="treatment-text">
              Our homoeopathic treatment for chronic cough helps patients minimize disease symptoms by implementing a healthy lifestyle and natural remedies. We focus on treating the underlying conditions such as GERD, asthma, and COPD that contribute to persistent cough, providing long-lasting relief without side effects.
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
                Find Relief from Persistent Cough Naturally
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience comprehensive healing that addresses the root causes of chronic cough with safe, natural homoeopathic treatment.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Root Cause Treatment",
                  desc: "Address underlying conditions like GERD, asthma, and postnasal drip that cause persistent cough."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Long-lasting Relief",
                  desc: "Natural remedies provide sustained improvement without the side effects of conventional medications."
                },
                {
                  icon: <Users size={20} />,
                  title: "Personalized Care",
                  desc: "Individual treatment plans based on your specific symptoms, triggers, and underlying health conditions."
                },
                {
                  icon: <Award size={20} />,
                  title: "Holistic Wellness",
                  desc: "Comprehensive approach that improves respiratory health, sleep quality, and overall quality of life."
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

export default ChronicCoughPage;