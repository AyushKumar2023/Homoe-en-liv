import React from "react";
import { motion } from "framer-motion";
import { Award, Shield, Stethoscope, Heart, AlertTriangle,  Target, CheckCircle } from "lucide-react";

const ChronicKidneyDiseasePage: React.FC = () => {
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
          background: linear-gradient(to bottom, var(--maroonn-50) 0%, white 100%);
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

        /* Causes Section - Smaller size */
        .causes-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1rem;
          padding: 1.5rem;
          margin: 2rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .causes-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .causes-title {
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

        .causes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .cause-card {
          background: white;
          padding: 1rem;
          border-radius: 0.75rem;
          border: 1px solid var(--maroon-100);
          transition: all 0.3s ease;
        }

        .cause-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.08);
        }

        .cause-card-title {
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .cause-card-desc {
          color: var(--gray-600);
          line-height: 1.4;
          font-size: 0.8rem;
        }

        /* Symptoms Grid - Smaller size */
        .symptoms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 0.75rem;
          margin-top: 1.5rem;
        }

        .symptom-card {
          background: white;
          padding: 1rem;
          border-radius: 0.75rem;
          border-left: 3px solid var(--primary-maroon);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
        }

        .symptom-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          border-left-color: var(--maroon-700);
        }

        .symptom-title {
          font-weight: 600;
          color: var(--gray-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          line-height: 1.4;
        }

        .symptom-bullet {
          width: 0.4rem;
          height: 0.4rem;
          background: var(--primary-maroon);
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Tests Section - Smaller size */
        .tests-section {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 3px solid var(--primary-maroon);
        }

        .tests-title {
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

        .tests-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .test-card {
          background: var(--gray-50);
          padding: 1rem;
          border-radius: 0.75rem;
          border-left: 3px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .test-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .test-card-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .test-card-desc {
          color: var(--gray-600);
          line-height: 1.4;
          font-size: 0.8rem;
        }

        /* homoeopathic Approach Section - Smaller size */
        .approach-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1rem;
          padding: 1.5rem;
          margin: 2rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .approach-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .approach-title {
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

        .approach-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .approach-card {
          background: white;
          padding: 1rem;
          border-radius: 0.75rem;
          border: 1px solid var(--maroon-100);
          transition: all 0.3s ease;
        }

        .approach-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.08);
        }

        .approach-card-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .approach-card-desc {
          color: var(--gray-600);
          line-height: 1.4;
          font-size: 0.8rem;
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
          
          .symptoms-grid,
          .causes-grid,
          .tests-grid,
          .approach-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/urinary-kidney-health">Urinary & Kidney Health</a> » Chronic Kidney Disease
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Chronic Kidney Disease Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Natural homoeopathic Treatment for CKD</div>
            
            <p className="hero-description">
              Chronic kidney disease involves a gradual loss of kidney function. The human kidneys filter wastes and excess fluids from blood with approximately 1 million functional units called nephrons. Our homoeopathic treatment addresses the root causes and supports kidney health naturally.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding CKD Section */}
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
              <h2 className="section-title">Understanding Chronic Kidney Disease</h2>
            </div>
            <p className="section-text">
              The human kidneys filter wastes and excess fluids from human blood that are ultimately excreted in the urine. The typical human kidney has approximately 1 million functional units engaged in the mechanism of filtration of impure blood. These units are known as nephrons.
            </p>
            <p className="section-text">
              The disorder in the nephrons is known as renal disorder, renal dysfunction, or "Kidney Disorder" in layman's language. When the kidney disease acquires a severe and challenging treatment, it is known as "Chronic Kidney Disease." Chronic kidney disease involves a loss of kidney function at a gradual pace and causes dangerous levels of fluid, electrolytes, and waste accumulation in the human body.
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
            <div className="causes-section">
              <div className="causes-title">
                <AlertTriangle size={20} />
                Major Causes of Chronic Kidney Disease
              </div>
              
              <div className="causes-grid">
                <div className="cause-card">
                  <div className="cause-card-title">Smoking</div>
                  <div className="cause-card-desc">Excessive smoking increases blood pressure, leading to increased duty on nephrons. This tremendous pressure on the kidney might ultimately lead to chronic kidney disease.</div>
                </div>

                <div className="cause-card">
                  <div className="cause-card-title">Improper Diet</div>
                  <div className="cause-card-desc">An imbalanced diet may cause disorders in the function of the kidneys, affecting their ability to filter waste effectively.</div>
                </div>

                <div className="cause-card">
                  <div className="cause-card-title">Bad Lifestyle</div>
                  <div className="cause-card-desc">Lack of physical exercise and a sedentary lifestyle may also compromise renal function and contribute to kidney damage.</div>
                </div>

                <div className="cause-card">
                  <div className="cause-card-title">Pre-existing Kidney Diseases</div>
                  <div className="cause-card-desc">The presence of other underlying renal conditions such as glomerulonephritis and cancer of the kidneys can lead to CKD.</div>
                </div>

                <div className="cause-card">
                  <div className="cause-card-title">Nutritional Deficiency in Pregnancy</div>
                  <div className="cause-card-desc">When young mothers do not receive adequate nutrition during pregnancy, they might deliver babies with improper renal function.</div>
                </div>

                <div className="cause-card">
                  <div className="cause-card-title">Genetic Factors</div>
                  <div className="cause-card-desc">Genetic defects in offspring born out of consanguine wedlock can result in kidney dysfunction and increased CKD risk.</div>
                </div>
              </div>
            </div>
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
              <h2 className="section-title">Early Signs of Chronic Kidney Disease</h2>
            </div>
            <p className="section-text">
              Gone are the days when CKD was confined to geriatric patients. Nowadays, almost every age group has been reporting incidents of acute to chronic level of kidney disease. Early recognition is crucial for timely intervention:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Edema: Swelling of feet and ankles due to fluid accumulation',
                'Vomiting and regurgitation of partially digested food',
                'Nausea and feeling of spasm in the food pipe',
                'Increased blood pressure (hypertension)',
                'Loss of appetite due to less acid secretion',
                'Decreased mental sharpness and intellectual impairment',
                'Dry, itchy skin due to circulating urea and impurities',
                'Fatigue and weakness with increased breathing rate',
                'Sleep problems and disturbed sleep patterns',
                'Urinating more or less due to sodium-potassium imbalance',
                'Shortness of breath if fluid accumulates in lungs',
                'Muscle cramps due to decreased blood flow to muscles'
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

          {/* Tests Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="tests-section">
              <div className="tests-title">
                <Target size={20} />
                Tests Recommended for CKD Patients
              </div>
              
              <div className="tests-grid">
                <div className="test-card">
                  <div className="test-card-title">Proteinuria Test</div>
                  <div className="test-card-desc">Detects abnormal traces of protein and blood in urine. Several reasons can cause protein release in urine, not all directly related to CKD.</div>
                </div>

                <div className="test-card">
                  <div className="test-card-title">Blood Pressure Test</div>
                  <div className="test-card-desc">Blood pressure significantly increases in CKD patients. This test checks whether blood pressure is within normal range or elevated.</div>
                </div>

                <div className="test-card">
                  <div className="test-card-title">EGFR Test</div>
                  <div className="test-card-desc">Estimated Glomerular Filtration Rate test measures the volume of blood the nephrons clean every minute based on patient's body size.</div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* homoeopathic Approach Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="approach-section">
              <div className="approach-title">
                <Shield size={20} />
                homoeopathic Approach in Kidney Disease Treatment
              </div>
              
              <div className="approach-grid">
                <div className="approach-card">
                  <div className="approach-card-title">Terebinthum Rubrics</div>
                  <div className="approach-card-desc">Used when blood is detected in urine and kidney irritation is aggravated. Treats urinary tract inflammation with uncontrollable hemorrhaging and edema. No side effects when consumed under guidance.</div>
                </div>

                <div className="approach-card">
                  <div className="approach-card-title">Juniperus Communis</div>
                  <div className="approach-card-desc">Used in treatment of catarrhal inflammation of kidneys. Stimulates release of fluid accumulated due to edema and helps in release of suppressed urine.</div>
                </div>

                <div className="approach-card">
                  <div className="approach-card-title">Belladonna Extract</div>
                  <div className="approach-card-desc">homoeopathic herb used to treat kidneys accumulated with stones of phosphates. The extract is used to treat various kidney disorders safely.</div>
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
              Revolutionary homoeopathic CKD Treatment
            </h3>
            <p className="treatment-text">
              The disorders related to the kidney are a potent cause of concern. Our homoeopathic approach provides natural remedies that work harmoniously with the body's healing mechanisms to restore kidney function and prevent further damage.
            </p>
            <p className="treatment-text">
              Chronic kidney disease is reported to cause dangerous levels of fluid, electrolytes, and waste accumulation to build up in the human body. Our treatment focuses on addressing the root causes, supporting nephron function, and improving overall kidney health through individualized homoeopathic remedies.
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
                Restore Kidney Function Naturally with homoeopathy
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience comprehensive kidney care that supports nephron function and prevents disease progression naturally.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Nephron Protection",
                  desc: "Supports the 1 million nephrons in each kidney, protecting their filtration function and preventing further damage."
                },
                {
                  icon: <Heart size={20} />,
                  title: "Natural Detoxification",
                  desc: "Helps remove dangerous accumulation of fluid, electrolytes, and waste products from the body safely."
                },
                {
                  icon: <CheckCircle size={20} />,
                  title: "Root Cause Treatment",
                  desc: "Addresses underlying causes like smoking, poor diet, lifestyle factors, and genetic predisposition comprehensively."
                },
                {
                  icon: <Award size={20} />,
                  title: "Multi-Age Treatment",
                  desc: "Effective for all age groups, from young adults to elderly patients, with personalized treatment approaches."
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

export default ChronicKidneyDiseasePage;