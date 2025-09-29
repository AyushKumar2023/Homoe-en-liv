import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Stethoscope, Heart, AlertTriangle, CheckCircle } from "lucide-react";

const KidneyStoneTreatmentPage: React.FC = () => {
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

        /* Types Section - Smaller size */
        .types-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1rem;
          padding: 1.5rem;
          margin: 2rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .types-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .types-title {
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

        .types-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .type-card {
          background: white;
          padding: 1rem;
          border-radius: 0.75rem;
          border: 1px solid var(--maroon-100);
          transition: all 0.3s ease;
        }

        .type-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.08);
        }

        .type-number {
          background: var(--primary-maroon);
          color: white;
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          margin-bottom: 0.75rem;
          font-size: 0.75rem;
        }

        .type-card-title {
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .type-card-desc {
          color: var(--gray-600);
          line-height: 1.4;
          font-size: 0.8rem;
        }

        /* Causes Section - Smaller size */
        .causes-section {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 3px solid var(--primary-maroon);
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
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .cause-card {
          background: var(--gray-50);
          padding: 0.75rem;
          border-radius: 0.5rem;
          border-left: 3px solid var(--primary-maroon);
          transition: all 0.3s ease;
        }

        .cause-card:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .cause-title {
          font-weight: 600;
          color: var(--gray-900);
          font-size: 0.85rem;
          line-height: 1.4;
        }

        /* Remedies Section - Smaller size */
        .remedies-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1rem;
          padding: 1.5rem;
          margin: 2rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .remedies-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .remedies-title {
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

        .remedies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .remedy-card {
          background: white;
          padding: 1rem;
          border-radius: 0.75rem;
          border: 1px solid var(--maroon-100);
          transition: all 0.3s ease;
        }

        .remedy-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.08);
        }

        .remedy-title {
          font-weight: 700;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .remedy-desc {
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
          .types-grid,
          .causes-grid,
          .remedies-grid {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/urinary-kidney-health">Urinary & Kidney Health</a> » Kidney Stone
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Kidney Stone Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Best homoeopathic Kidney Stone Treatment</div>
            
            <p className="hero-description">
              Kidney stones refer to a painful condition caused by the accumulation of minerals and salts in the kidneys. Our homoeopathic treatment is highly individualized and completely side-effect-free, offering relief from kidney stone symptoms and potentially preventing their recurrence.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Kidney Stones Section */}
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
              <h2 className="section-title">Understanding Kidney Stones</h2>
            </div>
            <p className="section-text">
              homoeopathy, a holistic system of medicine, considers the individual's unique symptoms and conditions when selecting remedies for kidney stones. For homoeopathy kidney stone treatment, homoeopathic practitioners take into account the specific symptoms experienced by the patient, such as the nature and location of the pain or any associated discomfort.
            </p>
            <p className="section-text">
              These remedies aim not only to alleviate the immediate pain and discomfort but also address the various causes and imbalances that contribute to the formation of kidney stones. Our experts at Our clinic treat kidney stones with extreme caution, not just to remove them but also to address their underlying causes and kidney health problems.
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
              <h2 className="section-title">Recognizing Kidney Stone Symptoms</h2>
            </div>
            <p className="section-text">
              Symptoms of a stone cannot be felt in the early phase, but when it becomes severe and flows down in the ureters, it may block the urinary path and flow of the urine partially or result in swelling of the kidneys:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Chills and fever episodes',
                'Strong smell in urine',
                'Regular fevers with kidney pain',
                'Pus in the urine discharge',
                'Discolored urine appearance',
                'Blood in the urine (hematuria)',
                'Sensation of vomiting and nausea',
                'Difficulty and pain during urination',
                'Severe pain in the abdominal area',
                'Frequent and small amounts of urine'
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
                <Users size={20} />
                Types and Components of Kidney Stones
              </div>
              
              <div className="types-grid">
                <div className="type-card">
                  <div className="type-number">1</div>
                  <div className="type-card-title">Calcium Stone</div>
                  <div className="type-card-desc">The most visible stone that occurs when calcium is deposited and binds with other minerals. Includes calcium phosphate stone and calcium oxalate stone (more common).</div>
                </div>

                <div className="type-card">
                  <div className="type-number">2</div>
                  <div className="type-card-title">Uric Acid Stone</div>
                  <div className="type-card-desc">Caused due to too much level of uric acid in the urine, leading to crystal formation and stone development.</div>
                </div>

                <div className="type-card">
                  <div className="type-number">3</div>
                  <div className="type-card-title">Struvite Stone</div>
                  <div className="type-card-desc">A composition of magnesium ammonium phosphate, which is a result of waste products left by bacteria in the urinary tract.</div>
                </div>

                <div className="type-card">
                  <div className="type-number">4</div>
                  <div className="type-card-title">Cystine Stone</div>
                  <div className="type-card-desc">Caused due to increased levels of cystine in the urine, typically related to genetic disorders affecting amino acid transport.</div>
                </div>
              </div>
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
            <div className="causes-section">
              <div className="causes-title">
                <AlertTriangle size={20} />
                Common Causes of Kidney Stones
              </div>
              
              <div className="causes-grid">
                {[
                  'Overweight and obesity',
                  'Chronic dehydration',
                  'Calcium-based medications',
                  'Food with high acid levels',
                  'Family history of kidney stones',
                  'Bone diseases causing calcium absorption',
                  'Deposition of minerals in kidneys'
                ].map((cause, index) => (
                  <motion.div 
                    key={index}
                    className="cause-card"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="cause-title">{cause}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Natural Remedies Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="remedies-section">
              <div className="remedies-title">
                <Shield size={20} />
                Natural Remedies for Kidney Stones
              </div>
              
              <div className="remedies-grid">
                <div className="remedy-card">
                  <div className="remedy-title">Basil Juice</div>
                  <div className="remedy-desc">Rich source of acetic acid, very effective in reducing kidney stone pain. Has antioxidant and anti-inflammatory properties that help keep kidneys healthy.</div>
                </div>

                <div className="remedy-card">
                  <div className="remedy-title">Pomegranate Juice</div>
                  <div className="remedy-desc">Helps keep kidneys healthy due to antioxidant properties. Reduces toxins within the body by flushing them out through the kidneys.</div>
                </div>

                <div className="remedy-card">
                  <div className="remedy-title">Lemon Juice</div>
                  <div className="remedy-desc">Good source of citric acid, which acts as a hindrance in calcium stone formation. Helps break stones into small pieces for easier passage.</div>
                </div>

                <div className="remedy-card">
                  <div className="remedy-title">Apple Cider Vinegar</div>
                  <div className="remedy-desc">Contains ample acetic acid, helping in kidney stone dissolution. Should be taken carefully as excess can lead to bone issues.</div>
                </div>

                <div className="remedy-card">
                  <div className="remedy-title">Celery Juice</div>
                  <div className="remedy-desc">Reduces toxins that lead to kidney stones and helps flush them out. Avoid if you have low blood pressure or bleeding disorders.</div>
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
              Revolutionary homoeopathic Kidney Stone Treatment
            </h3>
            <p className="treatment-text">
              In homoeopathic kidney stone treatment, medications and treatment are customized for every individual after examining the patient thoroughly. This is primarily due to the fact that medications react differently depending on the circumstances or degree of criticality.
            </p>
            <p className="treatment-text">
              The homoeopathic treatment for kidney stone is highly individualized and completely side-effect-free. homoeopathy can offer relief from kidney stone symptoms and potentially aid in preventing their recurrence through addressing root causes and restoring natural balance.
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
                Dissolve Kidney Stones Naturally Without Surgery
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience safe and effective kidney stone treatment that addresses root causes and prevents recurrence naturally.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Individualized Treatment",
                  desc: "Highly personalized approach considering unique symptoms, pain location, and individual health conditions for optimal results."
                },
                {
                  icon: <Heart size={20} />,
                  title: "Complete Side-Effect Free",
                  desc: "Natural homoeopathic remedies with no adverse effects, safe for long-term use and suitable for all age groups."
                },
                {
                  icon: <CheckCircle size={20} />,
                  title: "Root Cause Treatment",
                  desc: "Addresses underlying causes and imbalances that contribute to stone formation, not just symptom management."
                },
                {
                  icon: <Award size={20} />,
                  title: "Prevents Recurrence",
                  desc: "Comprehensive approach that helps prevent future kidney stone formation by restoring natural kidney function."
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

export default KidneyStoneTreatmentPage;