import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const ProteinuriaPage: React.FC = () => {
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

        .cta-container {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .cta-btn {
          padding: 1rem 2rem;
          border: none;
          border-radius: 0.75rem;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 4px 14px 0 rgba(0, 0, 0, 0.1);
        }

        .cta-primary {
          background: var(--red-600);
          color: white;
        }

        .cta-primary:hover {
          background: #b91c1c;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px 0 rgba(185, 28, 28, 0.3);
        }

        .cta-secondary {
          background: white;
          color: var(--primary-maroon);
          border: 2px solid white;
        }

        .cta-secondary:hover {
          background: var(--maroon-50);
          transform: translateY(-2px);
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
          color: var(--primary-green);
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

        /* Symptoms/Causes Grid */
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

        /* Stages Section */
        .stages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .stage-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 4px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .stage-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .stage-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
        }

        .stage-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 1rem;
        }

        .stage-desc {
          font-size: 0.95rem;
          line-height: 1.6;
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
          
          .cta-container {
            flex-direction: column;
            align-items: stretch;
          }
          
          .cta-btn {
            justify-content: center;
          }
          
          .info-grid {
            grid-template-columns: 1fr;
          }
          
          .stages-grid {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/urinary-kidney-health">Urinary & Kidney Health</a> » Proteinuria
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Proteinuria Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Advanced homoeopathic Kidney Care</div>
            
            <p className="hero-description">
              Our clinic provides comprehensive homoeopathic treatment for proteinuria using personalized natural remedies. Our holistic approach addresses the underlying conditions while combining medications and lifestyle changes for optimal kidney health.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Proteinuria Section */}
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
              <h2 className="section-title">Understanding Proteinuria</h2>
            </div>
            <p className="section-text">
              Proteinuria is a medical condition when protein levels in the urine increase significantly. This condition is often a symptom of underlying health issues, such as kidney disease or urinary tract infections, and could be a sign of kidney damage.
            </p>
            <p className="section-text">
              homoeopathy offers a holistic system of medicine that aims to stimulate the body's innate healing abilities. The selection of homoeopathic medicines depends upon the distinct symptoms and situations of each individual, making it a personalized approach for proteinuria treatment that addresses root causes rather than just symptoms.
            </p>
          </motion.section>

          {/* Disease Stages Section */}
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
              <h2 className="section-title">Stages of Proteinuria</h2>
            </div>
            <p className="section-text">
              Proteinuria progresses through three distinct stages, each indicating different levels of kidney function and protein loss:
            </p>
            
            <div className="stages-grid">
              {[
                {
                  stage: "Stage 1",
                  title: "Mild Proteinuria",
                  desc: "GFR of 90 or above indicates kidneys are working well, but patient has minor release of protein in urine. Kidney function remains largely intact."
                },
                {
                  stage: "Stage 2", 
                  title: "Moderate Proteinuria",
                  desc: "More kidney damage than previous stage. Signs include moderate amount of protein release in urine. Some foam in urine can be observed."
                },
                {
                  stage: "Stage 3",
                  title: "Severe Proteinuria",
                  desc: "Causes moderate to serious kidney issues. Swelling in hands and feet is common. Blood can be seen in urine with large amounts of foam."
                }
              ].map((stage, index) => (
                <motion.div 
                  key={index}
                  className="stage-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="stage-number">{stage.stage}</div>
                  <div className="stage-title">{stage.title}</div>
                  <div className="stage-desc">{stage.desc}</div>
                </motion.div>
              ))}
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
                <Users size={24} />
              </div>
              <h2 className="section-title">Symptoms of Proteinuria</h2>
            </div>
            <p className="section-text">
              Early recognition of proteinuria symptoms is crucial for timely intervention and preventing kidney complications:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Frequent Urination",
                  desc: "Patient feels the urge to urinate very frequently, which can disturb sleep patterns and daily routines significantly."
                },
                {
                  title: "Shortness of Breath",
                  desc: "Patient struggles to catch breath due to fluid accumulation and kidney function impairment affecting respiratory comfort."
                },
                {
                  title: "Tiredness and Fatigue",
                  desc: "Associated with increased breathing rate and restlessness. This is one of the most indicative symptoms of proteinuria progression."
                },
                {
                  title: "Nausea and Vomiting",
                  desc: "Patient may often feel nauseated, and persistent nausea can make the patient anxious and emotionally disturbed."
                },
                {
                  title: "Swelling in Body Parts",
                  desc: "Swelling in belly, feet, and face occurs due to fluid accumulation in cells caused by disturbed ionic composition."
                },
                {
                  title: "Muscle Cramps at Night",
                  desc: "Marked by muscle cramps during nighttime sleep, often disrupting rest and causing discomfort."
                },
                {
                  title: "Puffiness Around Eyes",
                  desc: "The eyes show signs of circular puffiness around the eye area, indicating fluid retention issues."
                },
                {
                  title: "Foamy or Bubbly Urine",
                  desc: "Patient's urine becomes noticeably foamy or bubbly, which is a key diagnostic indicator of proteinuria presence."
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
              <h2 className="section-title">Causes of Proteinuria</h2>
            </div>
            <p className="section-text">
              Understanding the underlying causes of proteinuria helps in developing targeted treatment strategies:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Multiple Myeloma",
                  desc: "Cancer of plasma cells that significantly weakens renal or kidney function, leading to protein leakage in urine."
                },
                {
                  title: "Acute Kidney Inflammation",
                  desc: "In glomerulonephritis, severe swelling and inflammation occur, resulting in protein being released into the urine."
                },
                {
                  title: "Auto-Immune Disorders",
                  desc: "Conditions like lupus where the body's immune system attacks its own tissues, causing increased protein excretion."
                },
                {
                  title: "Intravascular Hemolysis",
                  desc: "Destruction of red blood cells occurs with release of hemoglobin into blood circulation, affecting kidney filtration."
                },
                {
                  title: "Cardiovascular Disease",
                  desc: "Heart patients often experience degraded muscle repair processes, making proteinuria commonly observed in cardiac conditions."
                },
                {
                  title: "Kidney Cancer",
                  desc: "Kidney cancer is directly associated with protein presence in urine, making proteinuria helpful in diagnosing kidney diseases."
                },
                {
                  title: "Physical and Emotional Trauma",
                  desc: "Both emotional and physical trauma are linked with proteinuria development and abnormal protein release patterns."
                },
                {
                  title: "Congestive Heart Failure",
                  desc: "Patients with history of congestive heart failure frequently develop proteinuria as a secondary complication."
                },
                {
                  title: "Kidney Stone Presence",
                  desc: "Kidney stones decrease overall renal function, resulting in proteinuria becoming apparent as kidney efficiency declines."
                },
                {
                  title: "Intense Physical Exercise",
                  desc: "Increases muscle damage and protein release in urine. Creatinine levels become enriched during strenuous activity."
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
              Our homoeopathic Approach
            </h3>
            <p className="treatment-text">
              The homoeopathic Approach of Treatment is highly suitable to patients' individual needs. We provide proper diet charts and the best-quality homoeopathic medicines tailored to each patient's specific condition and symptoms.
            </p>
            <p className="treatment-text">
              Our patients who choose the homoeopathic approach believe that disorder-causing factors are treated scientifically and comprehensively. Even after many follow-up rounds post-treatment, patients receive careful attention and guidance. We address all proteinuria-related complications so patients can live healthy, fulfilling lives with optimal kidney function.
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
                Restore Optimal Kidney Function Naturally
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our proven homoeopathic treatments provide effective, personalized solutions for proteinuria management and complete kidney restoration.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Safe, herbal medicines with zero side effects targeting root causes of protein loss in urine."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Personalized Medicine",
                  desc: "Individualized treatment approach based on distinct symptoms and conditions of each patient."
                },
                {
                  icon: <Users size={20} />,
                  title: "Comprehensive Care",
                  desc: "Proper diet charts and lifestyle guidance combined with best-quality homoeopathic medicines."
                },
                {
                  icon: <Award size={20} />,
                  title: "Ongoing Support",
                  desc: "Continuous follow-up care and scientific treatment of all disorder-causing factors for long-term health."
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

export default ProteinuriaPage;