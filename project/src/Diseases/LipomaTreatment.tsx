import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Stethoscope, Heart, AlertTriangle, Target, CheckCircle } from "lucide-react";

const LipomaTreatmentPage: React.FC = () => {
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

        /* Factors Section */
        .factors-section {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border-top: 3px solid var(--primary-maroon);
        }

        .factors-title {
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

        .factors-text {
          color: var(--gray-600);
          line-height: 1.7;
          margin-bottom: 1.5rem;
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
          .types-grid,
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          
          .treatment-highlight,
          .types-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/skin-care">Skin Care</a> » Lipoma Treatment
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Lipoma Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Safe and Natural homoeopathic Solution</div>
            
            <p className="hero-description">
              Lipoma is a lump under the skin caused by an overgrowth of fat cells. Most doctors consider lipomas benign tumors, which means they are not cancerous growths. Our homoeopathic treatment provides completely safe and effective solutions without surgical intervention.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Lipoma Section */}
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
              <h2 className="section-title">Understanding Lipoma</h2>
            </div>
            <p className="section-text">
              Lipoma is a lump under the skin caused by an overgrowth of fat cells. They happen when a fat lump begins to grow in the soft tissues of your body. Although they are classified as tumors, they are usually harmless. Nevertheless, they are the most common tumors that form under your skin, affecting 1 in 1,000 people.
            </p>
            <p className="section-text">
              People may wish to have a lipoma removed that causes pain, complications, or other symptoms. However, homoeopathic treatment offers a safe alternative to surgical removal, providing effective recovery without any painful external methods or diagnostic measures.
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
              <h2 className="section-title">Recognizing Lipoma Symptoms</h2>
            </div>
            <p className="section-text">
              Lipomas typically present with specific characteristics that help in their identification. Early recognition is important for proper treatment:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Lump is seen on the neck, shoulders, arms, waist, abdomen, and thighs',
                'A lump is felt when touched and can move from its place when pressed',
                'If there is pressure on any nerve due to the lump, then pain can occur',
                'Due to this, some people may also have the problem of constipation'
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
            className="types-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="types-title">
              <Users size={20} />
              Different Types of Lipoma
            </h3>
            
            <div className="types-grid">
              <div className="type-card">
                <div className="type-number">1</div>
                <div className="type-card-title">Angiolipoma</div>
                <div className="type-card-desc">This type consists of fat and blood vessels. It is a tumor of fatty tissue that contains blood vessels and grows under your skin. They often appear in clusters in more than one place on your body or in the same area.</div>
              </div>

              <div className="type-card">
                <div className="type-number">2</div>
                <div className="type-card-title">Pleomorphic</div>
                <div className="type-card-desc">Pleomorphic lipoma or giant-cell lipoma mainly affects elderly and middle-aged men. The neck, shoulder area, and back are places of predilection. It is characterized by a complex mixture of mature fibrous, adipose, and myxoid tissue.</div>
              </div>

              <div className="type-card">
                <div className="type-number">3</div>
                <div className="type-card-title">Myelolipomas</div>
                <div className="type-card-desc">It is a peculiar lesion usually located in the adrenal glands or retroperitoneum. It contains an active mixture of mature adipose tissue and hematopoietic precursor cells. Myelolipomas are relatively slow-growing, but some can become very large.</div>
              </div>

              <div className="type-card">
                <div className="type-number">4</div>
                <div className="type-card-title">Hibernoma</div>
                <div className="type-card-desc">Hibernomas are non-malignant lipomatous tumors that are slow-growing and painless. In adults, the inter-scapular region, mediastinum, back, and thigh are the most common areas. Occasionally, it is located in the head and neck region.</div>
              </div>
            </div>
          </motion.section>

          {/* Factors Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="factors-section">
              <div className="factors-title">
                <AlertTriangle size={20} />
                Factors Affecting Lipoma Development
              </div>
              <p className="factors-text">
                The cause of the lump of fat is not fully understood. These are passed down from generation to generation in most families, so genetic factors play an important role in their development. Lumps of fat often appear after an injury, although doctors do not know whether it is caused by an injury. Some people with a rare disease such as Madelung's disease are at higher risk of developing a lipoma. If you have a history of lipoma in your family, you are also at increased risk of developing a lump of fat. The disease is most common in adults between the ages of 40 and 60.
              </p>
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
              Revolutionary homoeopathic Lipoma Treatment
            </h3>
            <p className="treatment-text">
              homoeopathic medicines for treating lipomas are made from natural substances that are completely safe without any side effects and provide very effective treatment for lipomas. Lipoma is entirely curable by using internal homoeopathic medicines without any application of painful external methods or diagnostic measures like surgery.
            </p>
            <p className="treatment-text">
              homoeopathy medicines for lipomas give an effective recovery and can prevent lipomas from going under the surgical knife of the surgeon. Using carefully selected homoeopathic medication, once the lipoma can be dissolved, the body's propensity for lipoma formation is also reduced from its root.
            </p>
            <p className="treatment-text">
              homoeopathy always uses natural substances to stimulate the body's natural defense mechanism so that it can heal itself, restore the faulty immune system and cure the disease at the root level. It helps in the skin's natural recovery, thereby providing long-lasting benefits. homoeopathy does not use any toxic medicine but uses plant, animal, and mineral extracts or substances in appropriate amounts.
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
              Lipoma Treatment Statistics
            </h3>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">1/1000</div>
                <div className="stat-label">People Affected</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">40-60</div>
                <div className="stat-label">Years Peak Age</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">100%</div>
                <div className="stat-label">Safe Treatment</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">0%</div>
                <div className="stat-label">Side Effects</div>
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
                Dissolve Lipomas Naturally Without Surgery
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience safe and effective lipoma treatment using natural homoeopathic medicines that dissolve lipomas from within and prevent recurrence.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "No Surgery Required",
                  desc: "Entirely curable using internal homoeopathic medicines without any painful external methods or surgical procedures."
                },
                {
                  icon: <Heart size={20} />,
                  title: "Natural Dissolution",
                  desc: "Carefully selected homoeopathic medications dissolve lipomas naturally and reduce the body's propensity for future formation."
                },
                {
                  icon: <CheckCircle size={20} />,
                  title: "Zero Side Effects",
                  desc: "Made from natural substances that are completely safe without any side effects, using plant, animal, and mineral extracts."
                },
                {
                  icon: <Award size={20} />,
                  title: "Root Cause Treatment",
                  desc: "Stimulates the body's natural defense mechanism to heal itself and restore the immune system at the root level."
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

export default LipomaTreatmentPage;