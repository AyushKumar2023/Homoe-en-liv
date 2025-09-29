import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const FemaleInfertilityPage: React.FC = () => {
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

        /* Types/Symptoms/Causes Grid */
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
        .types-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .type-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 4px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .type-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .type-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 1rem;
        }

        .type-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--gray-600);
        }

        /* Lifestyle Section */
        .lifestyle-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
        }

        .lifestyle-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .lifestyle-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .lifestyle-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .lifestyle-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
        }

        .lifestyle-card-title {
          font-weight: 600;
          color: var(--primary-maroon);
          margin-bottom: 0.75rem;
          font-size: 1rem;
        }

        .lifestyle-card-desc {
          font-size: 0.9rem;
          line-height: 1.5;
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
          
          .info-grid {
            grid-template-columns: 1fr;
          }
          
          .types-grid {
            grid-template-columns: 1fr;
          }
          
          .lifestyle-grid {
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

          .lifestyle-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/womens-health">Women's Health</a> » Female Infertility
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Female Infertility Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Compassionate homoeopathic Fertility Care</div>
            
            <p className="hero-description">
              Our clinic provides comprehensive homoeopathic treatment for female infertility using thoughtfully personalized remedies. Our holistic approach addresses root causes, hormonal imbalances, and underlying health conditions to support your journey to motherhood naturally and safely.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Female Infertility Section */}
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
              <h2 className="section-title">Understanding Female Infertility</h2>
            </div>
            <p className="section-text">
              Female infertility is a condition in which a woman has difficulty conceiving or maintaining a pregnancy to full term after one year (or six months for women over 35) of regular, unprotected intercourse. This issue can arise from a range of factors, including hormonal imbalances, lifestyle choices, or underlying health conditions.
            </p>
            <p className="section-text">
              It is important to note that infertility is not only a female's problem rather, it must be regarded as a couple's issue, and both partners must get tested if they are facing difficulty in conceiving. Every woman deserves a chance to nurture life, with care that nurtures her too.
            </p>
          </motion.section>

          {/* Types of Infertility Section */}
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
              <h2 className="section-title">Types of Female Infertility</h2>
            </div>
            <p className="section-text">
              Female infertility can be classified into two distinct subtypes based on previous pregnancy history:
            </p>
            
            <div className="types-grid">
              {[
                {
                  title: "Primary Infertility",
                  desc: "This occurs when a woman has never been pregnant or has been unable to give birth to a baby at any time after conceiving. Women with primary infertility have never experienced a successful pregnancy that resulted in a live birth."
                },
                {
                  title: "Secondary Infertility",
                  desc: "This refers to a situation where a woman has had one or more successful pregnancies in the past and has given birth to a child but is currently unable to conceive again despite trying for an extended period."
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
                  <div className="type-desc">{type.desc}</div>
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
                <Clock size={24} />
              </div>
              <h2 className="section-title">Female Infertility Symptoms</h2>
            </div>
            <p className="section-text">
              The most notable symptom is the inability to conceive, even after numerous attempts or experiencing repeated miscarriages. Additional symptoms may indicate underlying fertility issues:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Menstrual Cycle Issues",
                  desc: "Cycles too long (40+ days), too short (less than 21 days), irregular, or missing periods indicating hormonal imbalances."
                },
                {
                  title: "Pain Symptoms",
                  desc: "Painful periods, back pain, pelvic pain, or severe cramps that may indicate underlying reproductive conditions."
                },
                {
                  title: "Bleeding Irregularities",
                  desc: "Heavy bleeding, lighter bleeding than normal, or abnormal bleeding patterns between cycles."
                },
                {
                  title: "Physical Symptoms",
                  desc: "Feeling very tired, nausea, irregular bowel movements, or pain during intercourse affecting reproductive health."
                },
                {
                  title: "Hormonal Changes",
                  desc: "Acne, facial hair growth, changes in breast size or pain, mood swings indicating hormonal imbalances."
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
              <h2 className="section-title">Leading Causes of Female Infertility</h2>
            </div>
            <p className="section-text">
              From serious health conditions to lifestyle disorders, women can experience infertility due to multiple factors:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Uterine Issues",
                  desc: "Uterine fibroids and polyps can block fallopian tubes or hinder fertilized egg implantation. These growths range from seed-size to larger masses."
                },
                {
                  title: "Fallopian Tube Problems",
                  desc: "Blockages from infections like PID or damage from endometriosis can prevent sperm from reaching eggs or embryos from entering the uterus."
                },
                {
                  title: "Ovulation Disorders",
                  desc: "PCOS/PCOD with irregular cycles, elevated androgens, and ovarian cysts. Affects ovaries during reproductive ages causing fertility issues."
                },
                {
                  title: "Endometriosis",
                  desc: "Tissue similar to uterine lining grows outside the uterus, causing swelling, scarring, and adhesions. Affects 30-40% of women with fertility difficulties."
                },
                {
                  title: "Egg Quality and Quantity",
                  desc: "Women are born with finite eggs that diminish with age. Quality decreases over time, with bodies using healthiest eggs first."
                },
                {
                  title: "Lifestyle Factors",
                  desc: "Smoking, excessive alcohol, obesity, and environmental contaminants significantly affect egg quality and overall reproductive health."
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

          {/* Lifestyle Modifications Section */}
          <motion.section 
            className="lifestyle-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="lifestyle-title">Lifestyle Modifications for Enhanced Fertility</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>
              In addition to medical treatment, adopting these lifestyle changes can significantly benefit women experiencing fertility issues:
            </p>
            
            <div className="lifestyle-grid">
              {[
                {
                  title: "Balanced Diet",
                  desc: "Consume fresh organic fruits, green vegetables, whole grains, lean proteins, and healthy fats. Limit refined carbohydrates for optimal fertility."
                },
                {
                  title: "Regular Exercise",
                  desc: "Engage in moderate activities like morning jogging, cycling, Zumba, or yoga. Avoid excessive exercise that may negatively impact ovulation."
                },
                {
                  title: "Weight Management",
                  desc: "Achieve healthy BMI to restore hormonal balance, improve blood sugar levels, and decrease insulin resistance for enhanced fertility."
                },
                {
                  title: "Stress Management",
                  desc: "Chronic stress affects hormonal balance and ovulation. Practice meditation, yoga, or deep breathing to manage stress effectively."
                },
                {
                  title: "Avoid Toxins",
                  desc: "Eliminate smoking and alcohol. Minimize exposure to pesticides by choosing organic produce and supporting sustainable farming methods."
                },
                {
                  title: "Environmental Safety",
                  desc: "Reduce exposure to chemicals in fertilizers, pesticides, and plastics. Wash fruits and vegetables thoroughly for better reproductive health."
                }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  className="lifestyle-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="lifestyle-card-title">{item.title}</div>
                  <div className="lifestyle-card-desc">{item.desc}</div>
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
              Being diagnosed with fertility issues can be challenging for patients to accept. However, most female infertility issues are curable with the application of homoeopathic treatment plans. Each treatment is thoughtfully personalized after thorough analysis of the patient's past medical history, unique symptoms, and causative factors.
            </p>
            <p className="treatment-text">
              This comprehensive approach not only addresses the root cause of infertility but also uplifts the overall well-being of the female patient. Due to its safe, natural, and non-operational methodologies, homoeopathic treatment for infertility has been regarded as the best option for female patients seeking to conceive naturally.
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
                Nurture Your Journey to Motherhood Naturally
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our proven homoeopathic treatments provide safe, personalized solutions for female infertility, addressing root causes while supporting overall reproductive wellness.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Safe, non-operational methodologies with zero side effects targeting root causes of infertility."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Personalized Care",
                  desc: "Thoughtfully customized treatment plans based on thorough analysis of medical history and symptoms."
                },
                {
                  icon: <Users size={20} />,
                  title: "Holistic Wellness",
                  desc: "Comprehensive approach addressing infertility while uplifting overall well-being and reproductive health."
                },
                {
                  icon: <Award size={20} />,
                  title: "Compassionate Support",
                  desc: "Understanding care that nurtures both your physical health and emotional journey to motherhood."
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

export default FemaleInfertilityPage;