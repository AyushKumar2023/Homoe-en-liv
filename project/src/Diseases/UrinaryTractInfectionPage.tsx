import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const UrinaryTractInfectionPage: React.FC = () => {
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
          background: var(--green-50);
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/urinary-kidney-health">Urinary & Kidney Health</a> » Urinary Tract Infection
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Urinary Tract Infection Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Holistic homoeopathic UTI Care</div>
            
            <p className="hero-description">
              Our clinic provides comprehensive homoeopathic treatment for urinary tract infections using natural remedies. Our holistic approach treats the infection's underlying causes while improving your general well-being with no negative side effects.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding UTI Section */}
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
              <h2 className="section-title">Understanding Urinary Tract Infections</h2>
            </div>
            <p className="section-text">
              An infection in any area of the body's urinary tract can be referred to as a urinary tract infection (UTI). The bladder and urethra are two lower urinary tract organs that are typically affected by UTI infections.
            </p>
            <p className="section-text">
              A UTI will occur at least once in the lifetime for 12% of men and 60% of women. Patients who have untreated urinary tract infections may eventually develop kidney complications. homoeopathy treats urinary tract infections holistically, addressing the infection's underlying causes rather than just symptoms.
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
              <h2 className="section-title">Stages of UTI Disease</h2>
            </div>
            <p className="section-text">
              UTI disease progresses through three distinct stages, each with varying severity and symptoms:
            </p>
            
            <div className="stages-grid">
              {[
                {
                  stage: "Stage 1",
                  title: "Mild UTI",
                  desc: "Less bacterial infection occurs. GFR of 89 or above indicates kidneys are healthy and working well, but patient has minor UTI symptoms and signs."
                },
                {
                  stage: "Stage 2", 
                  title: "Moderate UTI",
                  desc: "More kidney damage than stage 1. Signs include protein in urine or physical kidney damage. Irritation in the urethra also occurs."
                },
                {
                  stage: "Stage 3",
                  title: "Severe UTI",
                  desc: "Causes moderate to serious kidney issues. Blood in urine and swelling in feet are common. Painful and bloody urination occurs frequently."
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
              <h2 className="section-title">Symptoms of UTI</h2>
            </div>
            <p className="section-text">
              Recognizing UTI symptoms is essential for early treatment and preventing complications:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Strong Urge to Urinate",
                  desc: "Frequent urge to urinate that disturbs daily activities and sleep patterns. Patient feels restless and cannot focus on routine tasks."
                },
                {
                  title: "Pelvic Pain in Women",
                  desc: "Extreme pain in the pelvic area and pubic bone region. This is one of the severe symptoms of UTI infection in women."
                },
                {
                  title: "Strong-Smelling Urine",
                  desc: "Concentrated ammonia smell in urine, especially when dehydrated. The stronger concentration indicates infection presence."
                },
                {
                  title: "Blood in Urine",
                  desc: "Called hematuria, urine becomes red, pink, or cola-colored due to red blood cells. Even small amounts can cause color changes."
                },
                {
                  title: "Burning Sensation",
                  desc: "Ammonia in concentrated urine irritates the inner soft lining of the ureter and urethra, causing burning during urination."
                },
                {
                  title: "Frequent Small Urination",
                  desc: "Patient experiences frequent urge to urinate with only small amounts of urine being passed each time."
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
              <h2 className="section-title">Causes of UTI</h2>
            </div>
            <p className="section-text">
              Understanding the root causes of UTI helps in developing effective prevention and treatment strategies:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Bacterial Infection",
                  desc: "UTIs typically occur when bacteria enter through the urethra and multiply in the bladder. Sometimes body defenses fail to prevent bacterial growth."
                },
                {
                  title: "Urethritis",
                  desc: "Infection spreads when gastrointestinal bacteria move from anus to urethra. STDs like gonorrhea, chlamydia can also cause urethritis."
                },
                {
                  title: "Cystitis",
                  desc: "Caused by Escherichia coli (E.coli), bacteria commonly found in the gastrointestinal system. Sexual intercourse may also cause cystitis."
                },
                {
                  title: "Spicy Food Consumption",
                  desc: "Excessive consumption of spicy items like coriander and black pepper can cause urethra inflammation leading to UTI."
                },
                {
                  title: "Unhealthy Food Habits",
                  desc: "Eating old foods like burgers, pizza, and fast foods may cause food poisoning, which can lead to UTI infections."
                },
                {
                  title: "Female Anatomy",
                  desc: "Women are at higher risk due to shorter urethra and proximity to vaginal area, making bacterial access easier."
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
              The homoeopathic Approach is highly appropriate for UTI patients' needs. We provide proper diet charts and genuine-quality homoeopathic UTI medicines to address both the infection and underlying complications.
            </p>
            <p className="treatment-text">
              Our patients who choose homoeopathic treatment report that disease-causing factors are properly addressed. Even after many follow-up rounds, patients receive careful attention and guidance. We treat all UTI-related complications so patients can live healthy lives without recurrence.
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
                Achieve Complete UTI Relief Naturally
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our proven homoeopathic treatments provide effective, natural solutions for UTI management and prevention of recurrence.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Safe, herbal medicines with zero side effects targeting root causes of urinary tract infections."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Holistic Healing",
                  desc: "Comprehensive treatment addressing infection causes and improving overall urinary system health."
                },
                {
                  icon: <Users size={20} />,
                  title: "Personalized Care",
                  desc: "Customized treatment plans with proper dietary guidance tailored to individual patient symptoms."
                },
                {
                  icon: <Award size={20} />,
                  title: "Ongoing Support",
                  desc: "Continuous follow-up care and monitoring to prevent recurrence and ensure long-term urinary health."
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

export default UrinaryTractInfectionPage;