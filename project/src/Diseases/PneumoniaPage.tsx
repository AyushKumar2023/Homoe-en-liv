import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock, Stethoscope, Heart, AlertTriangle } from "lucide-react";

const PneumoniaPage: React.FC = () => {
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
          background: linear-gradient(to bottom, var(--gray-50) 0%, white 100%);
        }

        /* Header Section */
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
          color: #fff5f7;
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
          border-left-color: var(--green-700);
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

        /* Risk Factors Section */
        .risk-factors-section {
          background: linear-gradient(135deg, var(--green-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 3rem;
          margin: 3rem 0;
          border: 1px solid var(--green-100);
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
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .risk-factors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .risk-factor-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          border: 2px solid var(--maroon-100);
          transition: all 0.3s ease;
        }

        .risk-factor-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(34, 197, 94, 0.1);
        }

        .risk-factor-header {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .risk-factor-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: var(--maroon-100);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
        }

        .risk-factor-description {
          color: var(--gray-600);
          line-height: 1.6;
        }

        /* Types Section */
        .types-section {
          background: white;
          padding: 2.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 4px solid var(--primary-maroon);
        }

        .types-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .types-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .type-card {
          background: var(--gray-50);
          padding: 1.5rem;
          border-radius: 0.75rem;
          border-left: 3px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .type-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .type-card-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.75rem;
          font-size: 1.125rem;
        }

        .type-card-desc {
          color: var(--gray-600);
          font-size: 0.9rem;
          line-height: 1.5;
        }

        /* Stages Section */
        .stages-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 3rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
        }

        .stages-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stages-text {
          color: var(--gray-600);
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .stages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .stage-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        }

        .stage-number {
          background: var(--primary-maroon);
          color: white;
          width: 2rem;
          height: 2rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .stage-title {
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 0.5rem;
        }

        .stage-desc {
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
          .stages-grid,
          .risk-factors-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          
          .treatment-highlight,
          .risk-factors-section,
          .stages-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/respiratory-health">Respiratory Health</a> » Pneumonia
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Pneumonia Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Comprehensive homoeopathic Care for Lung Infections</div>
            
            <p className="hero-description">
              Pneumonia is an illness that can impact one or both lungs, causing fluid or pus buildup in the alveoli. Our homoeopathic treatment provides a comprehensive approach to healing bacterial, viral, and fungal pneumonia without adverse side effects.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Pneumonia Section */}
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
              <h2 className="section-title">Understanding Pneumonia</h2>
            </div>
            <p className="section-text">
              Pneumonia is an illness that affects one or both lungs, causing fluid or pus to build up in the alveoli (air sacs). It can be a complication of the flu but can also be brought on by bacterial, viral, or fungal infections that lead to lung inflammation.
            </p>
            <p className="section-text">
              The severity of pneumonia can vary from mild to severe depending on the patient's age, what caused the infection, and the patient's overall health. It typically causes breathing difficulties, fever, and a cough that produces green, yellow, or bloody mucus, requiring prompt and effective treatment.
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
              <h2 className="section-title">Recognizing Pneumonia Symptoms</h2>
            </div>
            <p className="section-text">
              Pneumonia symptoms can range from minor to severe. Early recognition is crucial for effective treatment and preventing complications:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Fever and high body temperature',
                'Persistent nausea and vomiting',
                'Diarrhea and digestive issues',
                'Feeling cold and experiencing chills',
                'Significant breathlessness',
                'Chest discomfort while breathing or coughing',
                'Cough accompanied by thick phlegm',
                'Viscous mucus produced in the lungs'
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
              <h2 className="section-title">Main Causes of Pneumonia</h2>
            </div>
            <p className="section-text">
              The primary cause of pneumonia is infection, often brought on by bacteria, viruses, fungi, or other microorganisms. When airborne bacteria enter the lungs due to inhalation, they trigger an inflammatory response, filling the air sacs with fluid or pus.
            </p>
            
            <div className="causes-grid">
              {[
                'Streptococcus pneumoniae (bacterial pneumonia)',
                'Influenza virus and respiratory syncytial virus',
                'Common cold viruses and complications',
                'Pneumococcal disease infections',
                'Pneumocystis jirovecii fungal infections',
                'Weakened immune system responses',
                'Environmental pollutants and irritants',
                'Hospital-acquired bacterial infections'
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

          {/* Risk Factors Section */}
          <motion.section 
            className="risk-factors-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="risk-factors-title">
              <AlertTriangle size={32} />
              Major Risk Factors for Pneumonia
            </h3>
            
            <div className="risk-factors-grid">
              <div className="risk-factor-card">
                <div className="risk-factor-header">
                  <div className="risk-factor-icon"><Users size={16} /></div>
                  Age Groups
                </div>
                <div className="risk-factor-description">
                  Children and elderly individuals are at highest risk. Children have developing immune systems, while elderly people have weakened immunity with age.
                </div>
              </div>

              <div className="risk-factor-card">
                <div className="risk-factor-header">
                  <div className="risk-factor-icon"><Shield size={16} /></div>
                  Weak Immune System
                </div>
                <div className="risk-factor-description">
                  Chronic conditions like asthma, COPD, diabetes, and heart disease weaken infection-fighting ability. HIV/AIDS and immunosuppressive medications increase risk.
                </div>
              </div>

              <div className="risk-factor-card">
                <div className="risk-factor-header">
                  <div className="risk-factor-icon"><AlertTriangle size={16} /></div>
                  Environment & Occupation
                </div>
                <div className="risk-factor-description">
                  Living in crowded areas, breathing hazardous fumes daily, and exposure to contaminated environments significantly increase pneumonia risk.
                </div>
              </div>

              <div className="risk-factor-card">
                <div className="risk-factor-header">
                  <div className="risk-factor-icon"><Heart size={16} /></div>
                  Lifestyle Habits
                </div>
                <div className="risk-factor-description">
                  Smoking damages respiratory systems increasing bacterial/viral pneumonia risk. Alcohol consumption affects immune function and aspiration risk.
                </div>
              </div>
            </div>
          </motion.section>

          {/* Types Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="types-section">
              <div className="types-title">
                <Users size={28} />
                Different Types of Pneumonia
              </div>
              
              <div className="types-grid">
                <div className="type-card">
                  <div className="type-card-title">Bacterial Pneumonia</div>
                  <div className="type-card-desc">Most common type caused by bacteria like Staphylococcus aureus and Streptococcus pneumoniae. Features fever and chest pain, ranging from moderate to severe.</div>
                </div>
                <div className="type-card">
                  <div className="type-card-title">Viral Pneumonia</div>
                  <div className="type-card-desc">Responsible for one-third of cases, caused by influenza, COVID-19, and respiratory syncytial virus. Characterized by dry cough and shortness of breath.</div>
                </div>
                <div className="type-card">
                  <div className="type-card-title">Fungal Pneumonia</div>
                  <div className="type-card-desc">Caused by fungi like Aspergillus and Pneumocystis jirovecii. More common in immunocompromised individuals and those exposed to contaminated environments.</div>
                </div>
                <div className="type-card">
                  <div className="type-card-title">Atypical Pneumonia</div>
                  <div className="type-card-desc">Also called "walking pneumonia," caused by Mycoplasma pneumoniae. Features milder symptoms resembling cold or flu.</div>
                </div>
                <div className="type-card">
                  <div className="type-card-title">Aspiration Pneumonia</div>
                  <div className="type-card-desc">Occurs when food, beverages, or other substances are inhaled into lungs instead of swallowed, causing infection and inflammation.</div>
                </div>
                <div className="type-card">
                  <div className="type-card-title">Hospital-Acquired Pneumonia</div>
                  <div className="type-card-desc">Develops during hospital stays. More problematic due to treatment-resistant pathogens commonly found in hospital settings.</div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Stages Section */}
          <motion.section 
            className="stages-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="stages-title">
              <Clock size={28} />
              Understanding Pneumonia Progression Stages
            </h3>
            <p className="stages-text">
              India bears a 23% share of the worldwide pneumonia burden, with fatality rates ranging from 14% to 30%. Understanding the different stages helps in early recognition and treatment.
            </p>
            
            <div className="stages-grid">
              <div className="stage-card">
                <div className="stage-number">1</div>
                <div className="stage-title">Congestion</div>
                <div className="stage-desc">Early stage with lung congestion. Inflammation and fluid buildup occur in alveoli and capillaries within the first 24 hours.</div>
              </div>
              <div className="stage-card">
                <div className="stage-number">2</div>
                <div className="stage-title">Red Hepatization</div>
                <div className="stage-desc">After 24 hours, symptoms worsen as red blood cells and immune cells accumulate. Lung tissue becomes firmer, reducing oxygen transport.</div>
              </div>
              <div className="stage-card">
                <div className="stage-number">3</div>
                <div className="stage-title">Grey Hepatization</div>
                <div className="stage-desc">Red blood cells break down and hemosiderin proteins accumulate. Lung tissue takes on a gray appearance due to cellular changes.</div>
              </div>
              <div className="stage-card">
                <div className="stage-number">4</div>
                <div className="stage-title">Resolution</div>
                <div className="stage-desc">Recovery stage where enzymatic activity liquefies fibrinous content, restoring aeration. Immune system works to heal lung damage.</div>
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
              Revolutionary homoeopathic Pneumonia Treatment
            </h3>
            <p className="treatment-text">
              Despite the availability of various treatment procedures, many patients opt for conventional treatment which can have serious side effects such as rashes, swelling, itching, or even difficulty breathing. This is where homoeopathic pneumonia treatment becomes relevant, providing an all-encompassing approach to treating both symptoms and underlying causes.
            </p>
            <p className="treatment-text">
              Based on the principle that "like cures like," our homoeopathic treatment provides an alternative solution for people who want to avoid adverse effects of conventional medication. The foundation of homoeopathy stands on the idea that, with the correct stimulus, the body is capable of healing itself naturally and safely.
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
                Heal from Pneumonia Naturally and Safely
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience comprehensive healing that addresses all types of pneumonia with safe, natural homoeopathic remedies that support your body's healing mechanisms.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "No Side Effects",
                  desc: "Safe, natural treatment without the adverse effects like rashes, swelling, or breathing difficulties associated with conventional medication."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Comprehensive Healing",
                  desc: "All-encompassing approach treating both symptoms and underlying causes of bacterial, viral, and fungal pneumonia."
                },
                {
                  icon: <Users size={20} />,
                  title: "Natural Recovery",
                  desc: "Stimulates the body's self-healing mechanisms with minimal medication needed to initiate the healing response."
                },
                {
                  icon: <Award size={20} />,
                  title: "Proven Alternative",
                  desc: "Evidence-based homoeopathic approach for patients seeking effective treatment without conventional medication risks."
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

export default PneumoniaPage;