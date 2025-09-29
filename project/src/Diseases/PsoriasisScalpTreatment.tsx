import React from "react";
import { motion } from "framer-motion";
import {  Award, Shield,  Stethoscope, Heart, AlertTriangle, Zap, Target, CheckCircle } from "lucide-react";

const PsoriasisScalpTreatmentPage: React.FC = () => {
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

        /* Header Section */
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

        /* Root Cause Section - Smaller size */
        .root-cause-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1rem;
          padding: 1.5rem;
          margin: 2rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .root-cause-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .root-cause-title {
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

        .root-cause-text {
          color: var(--gray-600);
          line-height: 1.6;
          font-size: 0.95rem;
        }

        /* How homoeopathy Works Section - Smaller size */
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

        .how-it-works-text {
          color: var(--gray-600);
          line-height: 1.6;
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }

        .study-highlight {
          background: var(--maroon-50);
          padding: 1rem;
          border-radius: 0.75rem;
          border-left: 3px solid var(--primary-maroon);
          margin-top: 1rem;
        }

        .study-text {
          color: var(--gray-700);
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

        /* Stats Section - Small size at end */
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
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.1);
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
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          
          .treatment-highlight,
          .root-cause-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/skin-care">Skin Care</a> » Psoriasis on Scalp
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Psoriasis on Scalp Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Permanent homoeopathic Solution for Scalp Psoriasis</div>
            
            <p className="hero-description">
              Psoriasis is known as a skin disorder in which skin cells grow at abnormal levels. Psoriasis on the scalp is a common disease characterized by red and flaky patches on the scalp. Our homoeopathic treatment provides a permanent solution that improves general health rather than just suppressing symptoms.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Scalp Psoriasis Section */}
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
              <h2 className="section-title">Understanding Scalp Psoriasis</h2>
            </div>
            <p className="section-text">
              Psoriasis is known as a skin disorder in which skin cells grow at abnormal levels. Usually, cell regeneration occurs and balances with dead skin cells. However, as skin cells grow abnormally, they rise to the top of your skin and die, leaving behind red plaque covered with white scales.
            </p>
            <p className="section-text">
              Psoriasis on the scalp is a common disease characterized by red and flaky patches on the scalp. It may consist of one large or several small patches. These patches remain covered with hair but gradually reach the forehead, neck, and behind the ears. It is not an infectious disease but hereditary. However, if someone in your family has had psoriasis on the scalp, your chances of getting it increase.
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
              <h2 className="section-title">Recognizing Scalp Psoriasis Symptoms</h2>
            </div>
            <p className="section-text">
              In the problem of scalp psoriasis, there is a problem of red-colored rashes and excessive dandruff on the patient's scalp. Patients should contact the doctor immediately if scalp psoriasis symptoms appear:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Hair fall and excessive hair loss',
                'Scalp dryness and flaky skin',
                'Dandruff problem with white scales',
                'Red rash on the scalp surface',
                'Excessive itching problem throughout the day',
                'Wounds and burn problems on affected areas'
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

          {/* Root Cause Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="root-cause-section">
              <div className="root-cause-title">
                <AlertTriangle size={20} />
                The Root Cause of Scalp Psoriasis
              </div>
              <p className="root-cause-text">
                The dandruff problem is more in people as soon as summer starts. Dandruff in the hair for a long time can be a symptom of psoriasis on the scalp. Scalp psoriasis is an autoimmune problem that can cause dandruff and small patches on the scalp. If the issue of scalp psoriasis is severe, it can spread to your ears, neck, and hairline. Scalp psoriasis is a serious problem that can take a serious form if not treated immediately.
              </p>
              <p className="root-cause-text">
                The problem of psoriasis on the scalp can be pimples, dandruff, and patches on your scalp. It is a severe problem that can happen due to many reasons. The issue of scalp psoriasis does not vary from person to person. Therefore, it is not a contagious problem but can be passed from generation to generation. People suffering from this problem may have scalp psoriasis problems in their families or the coming generation.
              </p>
            </div>
          </motion.section>

          {/* How homoeopathy Cures Section */}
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
                How homoeopathy Cures Scalp Psoriasis
              </div>
              <p className="how-it-works-text">
                Although many effective treatments for psoriasis are available in traditional medicine, such as ultraviolet light, the side effects caused by these treatments are undeniable. Also, these treatments do not cure the problem forever, but even after treatment, the disease recurs. homoeopathy gives permanent solution for psoriasis differently and aims at improving a person's general health rather than suppressing the symptoms.
              </p>
              <p className="how-it-works-text">
                Psoriasis is a chronic disease that an experienced and skilled homoeopathic practitioner should check. All chronic skin diseases, including psoriasis, require patience and time for complete recovery.
              </p>
              
              <div className="study-highlight">
                <p className="study-text">
                  A study was recently conducted to learn more about the effectiveness of homoeopathic remedies in controlling several skin diseases, including psoriasis. This study reveals the safety and efficacy of homoeopathic remedies. As per the study, the outpatient clinic administered individualized homoeopathic remedies for at least three months to children and adults with various skin problems. Of the 49 participants, 59% saw significant improvement in symptoms, 37% did not complete treatment, and 4% showed no improvement. In addition, no side effects were observed in any patient.
                </p>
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
              Revolutionary homoeopathic Scalp Psoriasis Treatment
            </h3>
            <p className="treatment-text">
              If you see the symptoms of the problem of psoriasis on the scalp, you must contact the doctor. Depending on your symptoms, a homoeopathic specialist may add homoeopathic medicines to your general treatment. Apart from this, if your symptoms are severe, medications are also used to prevent problems on the scalp.
            </p>
            <p className="treatment-text">
              Apart from medicines, it would be best if you took special care of the cleanliness of the scalp to avoid this problem. To overcome this problem, consuming a beneficial diet for hair is very useful. Personalized homoeopathy can be a very effective therapy for controlling the symptoms associated with skin diseases and may help treat psoriasis permanently.
            </p>
            <p className="treatment-text">
              The homoeopathic approach focuses on treating the root cause rather than just managing symptoms, providing long-term relief and preventing recurrence of scalp psoriasis while improving overall health and immune system function.
            </p>
          </motion.section>

          {/* Stats Section - Small and at the end */}
          <motion.section 
            className="stats-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="stats-title">
              <Target size={20} />
              Scalp Psoriasis Treatment Results
            </h3>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">59%</div>
                <div className="stat-label">Significant Improvement</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">3+</div>
                <div className="stat-label">Months Treatment</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">0%</div>
                <div className="stat-label">Side Effects</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">100%</div>
                <div className="stat-label">Natural Treatment</div>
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
                Heal Scalp Psoriasis Permanently with homoeopathy
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience permanent relief from scalp psoriasis with natural homoeopathic treatment that improves general health and prevents recurrence.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Permanent Solution",
                  desc: "homoeopathy provides permanent solution for psoriasis by improving general health rather than just suppressing symptoms."
                },
                {
                  icon: <Heart size={20} />,
                  title: "No Side Effects",
                  desc: "Study shows no side effects were observed in any patient treated with individualized homoeopathic remedies for skin problems."
                },
                {
                  icon: <CheckCircle size={20} />,
                  title: "Proven Results",
                  desc: "59% of patients showed significant improvement in symptoms with personalized homoeopathic treatment over three months."
                },
                {
                  icon: <Award size={20} />,
                  title: "Root Cause Treatment",
                  desc: "Treats the autoimmune problem at its source, preventing spread to ears, neck, and hairline while improving overall immunity."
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

export default PsoriasisScalpTreatmentPage;