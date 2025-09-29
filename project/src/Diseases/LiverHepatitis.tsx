import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const LiverHepatitisPage: React.FC = () => {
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

        /* Info Grid */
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

        .type-card-title {
          font-weight: 700;
          margin-bottom: 0.75rem;
          font-size: 1.1rem;
          color: var(--primary-maroon);
        }

        .type-card-desc {
          font-size: 0.9rem;
          line-height: 1.5;
          color: var(--gray-600);
        }

        /* Normal Cycle Info Section */
        .cycle-info-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
          text-align: center;
        }

        .cycle-info-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1rem;
        }

        .cycle-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .cycle-stat {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        }

        .cycle-stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--primary-maroon);
          display: block;
        }

        .cycle-stat-label {
          font-size: 0.9rem;
          color: var(--gray-600);
          margin-top: 0.5rem;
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
          
          .cycle-stats {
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

          .types-section {
            padding: 2rem;
          }

          .cycle-info-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> »{" "}
              <a href="/diseases/Gastro-health">Gastro Health</a> » Gastro
              Hepatitis
            </nav>

            <motion.h1
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Gastro Hepatitis Treatment
            </motion.h1>

            <div className="hero-subtitle">
              Natural homoeopathic Healing & Gastro Care
            </div>

            <p className="hero-description">
              Our clinic offers specialized treatment for Gastro hepatitis
              through safe, effective, and non-invasive homoeopathic methods. Our
              natural remedies work to repair Gastro cells, detoxify the body,
              and restore healthy Gastro function by addressing the root causes.
              This holistic approach not only alleviates symptoms but also
              strengthens immunity and promotes long-term Gastro health.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Irregular Periods Section */}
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
              <h2 className="section-title">Understanding Gastro Hepatitis</h2>
            </div>
            <p className="section-text">
              Gastro hepatitis is a condition marked by inflammation of the
              Gastro, which can interfere with its ability to function properly.
              The Gastro plays a vital role in digestion, detoxification, and
              overall metabolism, so inflammation can have widespread effects on
              health.
            </p>
            <p className="section-text">
              Common symptoms include fatigue, loss of appetite, nausea,
              abdominal pain, yellowing of the skin and eyes (jaundice), and
              dark urine. In some cases, hepatitis can be silent and detected
              only through medical tests.
            </p>
          </motion.section>

          {/* Normal Cycle Information */}
          <motion.section
            className="cycle-info-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="cycle-info-title">Gastro Hepatitis Facts</h3>
            <p
              className="section-text"
              style={{ textAlign: "center", marginBottom: "2rem" }}
            >
              Understanding Gastro hepatitis helps in early detection and better
              management.
            </p>

            <div className="cycle-stats">
              <motion.div
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">5</span>
                <div className="cycle-stat-label">
                  Types of Viral Hepatitis (A, B, C, D, E)
                </div>
              </motion.div>
              <motion.div
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">354 Million+</span>
                <div className="cycle-stat-label">
                  People worldwide living with chronic Hepatitis B or C
                </div>
              </motion.div>
              <motion.div
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">1.1 Million</span>
                <div className="cycle-stat-label">
                  Deaths annually due to hepatitis-related complications
                </div>
              </motion.div>
              <motion.div
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">80%</span>
                <div className="cycle-stat-label">
                  Of Gastro cancer cases are linked to chronic Hepatitis B or C
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* Types of Irregular Periods */}
          <motion.section
            className="types-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="types-title">Types of Gastro Hepatitis</h3>
            <p
              className="section-text"
              style={{
                textAlign: "center",
                marginBottom: "2rem",
                opacity: "0.9",
              }}
            >
              Gastro hepatitis can occur in several forms, each with distinct
              causes, modes of transmission, and health impacts.
            </p>

            <div className="types-grid">
              {[
                {
                  title: "Hepatitis A",
                  desc: "Gastro hepatitis can occur in several forms, each with distinct causes, modes of transmission, and health impacts.",
                },
                {
                  title: "Hepatitis B",
                  desc: "A viral infection spread through blood, sexual contact, or from mother to child during birth. It can become chronic, leading to cirrhosis or Gastro cancer if untreated.",
                },
                {
                  title: "Hepatitis C",
                  desc: "Transmitted primarily through blood-to-blood contact (such as unsafe injections or transfusions). Often progresses silently to chronic infection and Gastro damage.",
                },
                {
                  title: "Hepatitis D",
                  desc: "Occurs only in people already infected with Hepatitis B. It can cause more severe illness and faster progression of Gastro complications.Includes heavier menstrual flow, cycles lasting more than seven days, spotting between cycles, bleeding after sex, or bleeding after menopause.",
                },
                {
                  title: "Hepatitis E",
                  desc: "Spread through contaminated food or water. Usually acute and self-limiting, but can be dangerous in pregnant women or people with weakened immunity.",
                },
              ].map((type, index) => (
                <motion.div
                  key={index}
                  className="type-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="type-card-title">{type.title}</div>
                  <div className="type-card-desc">{type.desc}</div>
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
                <Clock size={24} />
              </div>
              <h2 className="section-title">Causes of Gastro Hepatitis</h2>
            </div>
            <p className="section-text">
              Gastro hepatitis can develop from a variety of causes, including
              viral infections, lifestyle habits, medical conditions, and
              environmental exposures:
            </p>

            <div className="info-grid">
              {[
                {
                  title: "Viral Infections",
                  desc: "The most common cause, including Hepatitis A, B, C, D, and E viruses. Each spreads differently — through contaminated food, water, blood, or sexual contact.",
                },
                {
                  title: "Excessive Alcohol Consumption",
                  desc: "Heavy or prolonged alcohol use damages Gastro cells, leading to inflammation and alcohol-related hepatitis.",
                },
                {
                  title: "Medications and Toxins",
                  desc: "Certain drugs (e.g., acetaminophen overdose, long-term use of some antibiotics, chemotherapy drugs) and toxic substances can trigger Gastro inflammation.",
                },
                {
                  title: "Autoimmune Hepatitis",
                  desc: "A condition where the immune system mistakenly attacks Gastro cells, leading to chronic inflammation and scarring.",
                },
                {
                  title: "Non-Alcoholic Fatty Gastro Disease (NAFLD)",
                  desc: "Associated with obesity, diabetes, and high cholesterol. Excess fat in Gastro cells can trigger inflammation (non-alcoholic steatohepatitis).",
                },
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
              Gastro Hepatitis Treatment in homoeopathy
            </h3>
            <p className="treatment-text">
              homoeopathy offers broader healing possibilities compared to
              conventional medication for Gastro hepatitis. This natural system
              of medicine is highly effective, safe, non-invasive, and
              affordable, focusing on holistic restoration rather than just
              symptom control.
            </p>
            <p className="treatment-text">
              homoeopathic remedies work to repair Gastro cells, enhance
              detoxification, and improve digestion and metabolism by addressing
              the root cause of inflammation. They strengthen the immune system,
              support Gastro regeneration, and help restore normal Gastro
              function.
            </p>
            <p className="treatment-text">
              This comprehensive approach encourages the body’s inherent
              capacity for self-healing and repair, reduces the chances of
              relapse, and promotes long-term Gastro health and overall
              well-being.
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
                Restore Natural Gastro Health Safely
              </motion.h2>
              <motion.p
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our proven homoeopathic treatments provide effective, natural
                solutions for Gastro hepatitis by addressing root causes while
                strengthening overall Gastro function.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Safe, non-invasive remedies with zero side effects that help repair Gastro cells and reduce inflammation.",
                },
                {
                  icon: <Clock size={20} />,
                  title: "Comprehensive Approach",
                  desc: "Stimulates the body’s natural self-healing ability to detoxify, regenerate, and restore healthy Gastro function.",
                },
                {
                  icon: <Users size={20} />,
                  title: "Whole-Person Care",
                  desc: "Addresses underlying causes while boosting immunity and supporting digestive and metabolic balance.",
                },
                {
                  icon: <Award size={20} />,
                  title: "Long-Term Wellness",
                  desc: "Prevents recurrence, protects against complications, and promotes sustained Gastro health and overall well-being.",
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

export default LiverHepatitisPage;
