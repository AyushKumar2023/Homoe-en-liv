import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const PCOSPCODPage: React.FC = () => {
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
          --blue-600: #ba3c3cff;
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
          border-left-color: var(--green-700);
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

        /* Comparison Section */
        .comparison-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
        }

        .comparison-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .comparison-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 4px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .comparison-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .comparison-card-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 1rem;
          text-align: center;
        }

        .comparison-card-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--gray-600);
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .comparison-features {
          list-style: none;
          padding: 0;
        }

        .comparison-features li {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
          color: var(--gray-600);
        }

        .comparison-bullet {
          width: 0.4rem;
          height: 0.4rem;
          background: var(--primary-maroon);
          border-radius: 50%;
          margin-top: 0.4rem;
          flex-shrink: 0;
        }

        /* Lifestyle Section */
        .lifestyle-section {
          background: linear-gradient(135deg, var(--blue-600) 0%, #ba3c3cff 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          color: white;
        }

        .lifestyle-title {
          font-size: 1.8rem;
          font-weight: 700;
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
          background: rgba(255, 255, 255, 0.1);
          padding: 1.5rem;
          border-radius: 1rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .lifestyle-card:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-2px);
        }

        .lifestyle-card-title {
          font-weight: 600;
          margin-bottom: 0.75rem;
          font-size: 1rem;
        }

        .lifestyle-card-desc {
          font-size: 0.9rem;
          line-height: 1.5;
          opacity: 0.9;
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
          
          .comparison-grid {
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

          .comparison-section {
            padding: 2rem;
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/womens-health">Women's Health</a> » PCOS/PCOD
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              PCOS/PCOD Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Natural homoeopathic Hormonal Balance</div>
            
            <p className="hero-description">
              Our clinic provides comprehensive treatment for PCOS and PCOD using individualized homoeopathic approaches. Our natural remedies work towards balancing hormones, regulating menstrual cycles, and addressing ovarian cysts without side effects.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding PCOS Section */}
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
              <h2 className="section-title">Understanding PCOS</h2>
            </div>
            <p className="section-text">
              PCOS is a prevalent hormonal disorder that affects women of reproductive age and is a significant public health concern. It is believed to affect 8–13% of women who are of reproductive age, and up to 70% of cases go undiagnosed.
            </p>
            <p className="section-text">
              PCOS's biological and psychological repercussions, especially those linked to infertility, obesity, and body image, may lead to mental health issues as well as social stigma. Women with PCOS are more likely to develop insulin resistance, which raises their risk of type 2 diabetes.
            </p>
          </motion.section>

          {/* PCOS vs PCOD Comparison */}
          <motion.section 
            className="comparison-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="comparison-title">PCOS vs PCOD: Understanding the Difference</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>
              While often used interchangeably, PCOS and PCOD are distinct conditions with different characteristics and implications.
            </p>
            
            <div className="comparison-grid">
              <motion.div 
                className="comparison-card"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="comparison-card-title">PCOS (Polycystic Ovarian Syndrome)</div>
                <div className="comparison-card-desc">
                  A complex hormonal disorder affecting reproductive-age women with metabolic implications.
                </div>
                <ul className="comparison-features">
                  <li><span className="comparison-bullet"></span>Affects 8-13% of reproductive-age women</li>
                  <li><span className="comparison-bullet"></span>Increased levels of luteinizing hormone</li>
                  <li><span className="comparison-bullet"></span>Decreased follicle-stimulating hormone</li>
                  <li><span className="comparison-bullet"></span>Excessive androgens (male hormones)</li>
                  <li><span className="comparison-bullet"></span>Underproduction of estrogens</li>
                  <li><span className="comparison-bullet"></span>Microscopic cysts on ovary surface</li>
                  <li><span className="comparison-bullet"></span>Higher diabetes and metabolic risks</li>
                </ul>
              </motion.div>

              <motion.div 
                className="comparison-card"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="comparison-card-title">PCOD (Polycystic Ovarian Disease)</div>
                <div className="comparison-card-desc">
                  A condition where ovaries produce partially or poorly developed eggs in reproductive age.
                </div>
                <ul className="comparison-features">
                  <li><span className="comparison-bullet"></span>Very common but often undiagnosed</li>
                  <li><span className="comparison-bullet"></span>Over 34% experience anxiety</li>
                  <li><span className="comparison-bullet"></span>Almost 45% encounter depression</li>
                  <li><span className="comparison-bullet"></span>Ovaries form cysts from undeveloped eggs</li>
                  <li><span className="comparison-bullet"></span>Ovaries enlarge due to cyst formation</li>
                  <li><span className="comparison-bullet"></span>Release excessive androgen hormones</li>
                  <li><span className="comparison-bullet"></span>Causes irregular periods and weight gain</li>
                </ul>
              </motion.div>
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
              <h2 className="section-title">PCOS Symptoms</h2>
            </div>
            <p className="section-text">
              PCOS symptoms can vary from woman to woman, but commonly include hormonal, physical, and emotional manifestations:
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Infertility",
                  desc: "Difficulty conceiving due to irregular ovulation patterns and hormonal imbalances affecting reproductive function."
                },
                {
                  title: "Acne or Oily Skin",
                  desc: "Increased androgen levels cause excessive oil production, leading to persistent acne and skin problems."
                },
                {
                  title: "Excessive Hair Growth",
                  desc: "Hirsutism - unwanted facial and body hair growth due to elevated male hormone levels in the body."
                },
                {
                  title: "Hair Thinning",
                  desc: "Male-pattern baldness or hair thinning on the scalp caused by hormonal imbalances and androgen excess."
                },
                {
                  title: "Irregular Periods",
                  desc: "Absent, infrequent, or prolonged menstrual periods due to disrupted ovulation and hormonal cycles."
                },
                {
                  title: "Weight Gain",
                  desc: "Particularly around the abdomen due to insulin resistance and metabolic changes associated with PCOS."
                },
                {
                  title: "Mental Health Impact",
                  desc: "Anxiety, depression, and poor body image due to physical symptoms and social stigma associated with PCOS."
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

          {/* PCOS and Infertility Section */}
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
              <h2 className="section-title">Does PCOS Cause Infertility?</h2>
            </div>
            <p className="section-text">
              Approximately one in five women of reproductive age suffer from PCOS, a complex hormonal disorder. The condition significantly affects fertility through multiple mechanisms that disrupt normal reproductive processes.
            </p>
            <p className="section-text">
              Women with PCOS frequently experience irregular menstrual periods as a result of hormonal abnormalities since they either rarely or never ovulate. This makes women with PCOS more likely to have infertility compared to other women.
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Hormonal Imbalances",
                  desc: "Increased luteinizing hormone levels and decreased follicle-stimulating hormone affect normal ovulation processes."
                },
                {
                  title: "Androgen Excess",
                  desc: "Excessive male hormones interfere with normal egg development and release from the ovaries."
                },
                {
                  title: "Estrogen Deficiency",
                  desc: "Underproduction of female hormones disrupts the normal menstrual cycle and ovulation timing."
                },
                {
                  title: "Ovarian Cysts",
                  desc: "Microscopic cysts on ovary surfaces interfere with normal egg maturation and release processes."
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

          {/* Lifestyle Recommendations */}
          <motion.section 
            className="lifestyle-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="lifestyle-title">Healthy Lifestyle for PCOS Management</h3>
            {/* <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem', opacity: '0.9' }}>
              Adopting a healthy lifestyle is the first step towards improving fertility and managing PCOS symptoms effectively.
            </p> */}
            
            <div className="lifestyle-grid">
              {[
                {
                  title: "Quit Smoking",
                  desc: "Eliminate tobacco use to improve hormonal balance and enhance overall reproductive health significantly."
                },
                {
                  title: "Maintain Healthy BMI",
                  desc: "Achieve and maintain optimal body weight to reduce insulin resistance and improve hormonal function."
                },
                {
                  title: "Reduce Alcohol",
                  desc: "Limit alcohol consumption to support liver function and maintain stable blood sugar levels."
                },
                {
                  title: "Balanced Diet",
                  desc: "Follow a nutritious diet rich in whole foods, lean proteins, and complex carbohydrates for hormonal balance."
                },
                {
                  title: "Adequate Sleep",
                  desc: "Ensure 7-9 hours of quality sleep nightly to support hormonal regulation and metabolic health."
                },
                {
                  title: "Stress Management",
                  desc: "Practice relaxation techniques, meditation, or yoga to reduce cortisol levels and improve PCOS symptoms."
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
              Is homoeopathy the Best Treatment for PCOS?
            </h3>
            <p className="treatment-text">
              Considering the negative consequences of conventional treatment and patients who do not react to these treatment procedures, there is a need for complementary therapy that will reduce PCOS symptoms without having adverse side effects.
            </p>
            <p className="treatment-text">
              homoeopathy is an alternative medical treatment that has been effectively used for a variety of illnesses, including PCOS. It uses an individualized medicinal approach to PCOS and PCOD treatment and works towards irregular menstrual periods and the associated symptoms, along with ovarian cysts, providing natural and sustainable relief.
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
                Restore Hormonal Balance Naturally with PCOS Treatment
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our proven homoeopathic treatments provide individualized solutions for PCOS management, addressing symptoms without side effects while supporting overall reproductive wellness.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Safe, individualized medicinal approach with zero adverse side effects targeting PCOS root causes."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Symptom Management",
                  desc: "Effective treatment for irregular periods, ovarian cysts, and associated PCOS symptoms naturally."
                },
                {
                  icon: <Users size={20} />,
                  title: "Complementary Therapy",
                  desc: "Alternative treatment approach for patients who don't respond to conventional PCOS treatments."
                },
                {
                  icon: <Award size={20} />,
                  title: "Hormonal Balance",
                  desc: "Individualized approach targeting hormonal imbalances and metabolic issues associated with PCOS."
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

export default PCOSPCODPage;
