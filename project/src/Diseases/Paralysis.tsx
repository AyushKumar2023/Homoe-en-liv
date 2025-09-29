import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const ParalysisPage: React.FC = () => {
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
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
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
              <a href="/diseases/paralysis">Paralysis</a>
            </nav>

            <motion.h1
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Paralysis Treatment
            </motion.h1>

            <div className="hero-subtitle">
              Natural homoeopathic Neurological Care
            </div>

            <p className="hero-description">
              Our clinic provides holistic treatment for paralysis using
              safe, non-invasive homoeopathic remedies. Our natural approach
              focuses on improving nerve repair, enhancing muscle strength, and
              restoring mobility while addressing the root causes of
              neurological dysfunction.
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
              <h2 className="section-title">Understanding Paralysis</h2>
            </div>
            <p className="section-text">
              Paralysis occurs when there is a loss of muscle function in part
              of the body, often caused by damage to the nervous system. It can
              affect one side of the body, specific limbs, or even the entire
              body depending on the severity and underlying condition.
            </p>
            <p className="section-text">
              The most common causes include stroke, spinal cord injury, brain
              trauma, multiple sclerosis, and certain neurological disorders.
              Paralysis may develop suddenly or progress gradually, and its
              impact can range from mild weakness to complete loss of movement.
              Early diagnosis and treatment are essential to prevent
              complications, restore mobility, and improve quality of life.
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
            <h3 className="cycle-info-title">Paralysis Facts</h3>
            <p
              className="section-text"
              style={{ textAlign: "center", marginBottom: "2rem" }}
            >
              Understanding how the nervous system works helps identify risks
              and early signs of paralysis.
            </p>

            <div className="cycle-stats">
              <motion.div
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">15 Million+</span>
                <div className="cycle-stat-label">
                  People affected by stroke-related paralysis worldwide
                </div>
              </motion.div>
              <motion.div
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">80%</span>
                <div className="cycle-stat-label">
                  Paralysis cases caused by stroke or spinal cord injury
                </div>
              </motion.div>
              <motion.div
                className="cycle-stat"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="cycle-stat-number">50–60%</span>
                <div className="cycle-stat-label">
                  Patients who experience partial recovery with timely treatment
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
            <h3 className="types-title">Types of Paralysis</h3>
            <p
              className="section-text"
              style={{
                textAlign: "center",
                marginBottom: "2rem",
                opacity: "0.9",
              }}
            >
              Paralysis can occur in various forms, each with distinct causes
              and treatment approaches.
            </p>

            <div className="types-grid">
              {[
                {
                  title: "Hemiplegia",
                  desc: "Paralysis affecting one side of the body, usually caused by stroke or brain injury.",
                },
                {
                  title: "Paraplegia",
                  desc: "Loss of movement and sensation in the lower half of the body, often due to spinal cord injury.",
                },
                {
                  title: "Quadriplegia (Tetraplegia)",
                  desc: "Paralysis affecting both arms and legs, commonly resulting from severe spinal cord injuries.",
                },
                {
                  title: "Bell's Palsy",
                  desc: "Sudden weakness or paralysis of facial muscles, usually temporary and often linked to nerve inflammation.",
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
              <h2 className="section-title">Causes of Paralysis</h2>
            </div>
            <p className="section-text">
              Paralysis can result from a variety of factors, including
              neurological damage, trauma, and underlying medical conditions:
            </p>

            <div className="info-grid">
              {[
                {
                  title: "Stroke",
                  desc: "Interruption of blood supply to the brain causing nerve damage and resulting in partial or full paralysis.",
                },
                {
                  title: "Spinal Cord Injury",
                  desc: "Trauma or compression of the spinal cord can block nerve signals, leading to paralysis below the injury site.",
                },
                {
                  title: "Neurological Disorders",
                  desc: "Conditions like multiple sclerosis, ALS, or cerebral palsy can impair nerve function and cause paralysis.",
                },
                {
                  title: "Traumatic Brain Injury",
                  desc: "Severe head injuries may damage brain regions responsible for muscle control and movement.",
                },
                {
                  title: "Infections",
                  desc: "Viral or bacterial infections such as polio or encephalitis can damage nerves, leading to paralysis.",
                },
                {
                  title: "Tumors or Growths",
                  desc: "Abnormal growths pressing on nerves or the spinal cord may cause weakness or paralysis.",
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
              Paralysis Treatment in homoeopathy
            </h3>
            <p className="treatment-text">
              homoeopathy offers safe, natural, and highly effective solutions
              for paralysis that go beyond conventional treatments. It focuses
              on the root causes, supporting nerve repair, improving muscle
              strength, and enhancing mobility.
            </p>
            <p className="treatment-text">
              homoeopathic remedies stimulate the body’s inherent healing
              processes, restore neurological function, and prevent further
              deterioration. This comprehensive approach aims to improve quality
              of life, promote recovery, and achieve long-term wellness for
              patients experiencing partial or full paralysis.
            </p>
          </motion.section>
        </div>

        {/* Benefits Section */}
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
                Restore Natural Neurological Health Safely
              </motion.h2>
              <motion.p
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our proven homoeopathic treatments provide effective, natural
                solutions for paralysis, addressing root causes while promoting
                nerve repair, improved mobility, and overall neurological
                wellness.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Safe, non-invasive, and highly effective homoeopathic remedies for neurological recovery with zero side effects.",
                },
                {
                  icon: <Clock size={20} />,
                  title: "Comprehensive Approach",
                  desc: "Supports nerve regeneration, muscle strengthening, and restoration of movement through the body's natural healing processes.",
                },
                {
                  icon: <Users size={20} />,
                  title: "Whole-Person Care",
                  desc: "Addresses underlying neurological issues while improving overall physical strength, energy, and quality of life.",
                },
                {
                  icon: <Award size={20} />,
                  title: "Long-Term Wellness",
                  desc: "Targets root causes, prevents further deterioration, and enhances long-term mobility, independence, and well-being.",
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

export default ParalysisPage;
