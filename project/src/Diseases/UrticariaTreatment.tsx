import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield,  Stethoscope, Heart, AlertTriangle, Target, CheckCircle } from "lucide-react";

const UrticariaTreatmentPage: React.FC = () => {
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
          background:  linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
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
          col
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

        /* Complications Section - Smaller size */
        .complications-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1rem;
          padding: 1.5rem;
          margin: 2rem 0;
          border: 1px solid var(--maroon-100);
          position: relative;
          overflow: hidden;
        }

        .complications-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--primary-maroon) 0%, var(--light-maroon) 100%);
        }

        .complications-title {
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

        .complications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .complication-card {
          background: white;
          padding: 1rem;
          border-radius: 0.75rem;
          border: 1px solid var(--maroon-100);
          transition: all 0.3s ease;
        }

        .complication-card:hover {
          border-color: var(--primary-maroon);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.08);
        }

        .complication-title {
          font-weight: 700;
          color: var(--red-600);
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .complication-desc {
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
          .causes-grid,
          .complications-grid,
          .stats-grid {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/skin-care">Skin Care</a> » Urticaria (Hives)
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Urticaria (Hives) Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Natural homoeopathic Relief for Hives</div>
            
            <p className="hero-description">
              Urticaria, also called hives, is characterized by erythematous edematous plaques and is a type I hypersensitivity reaction. About 20% of people may experience hives at some point. Our homoeopathic treatment provides natural remedies that soothe inflammation and stimulate the body's healing processes.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Urticaria Section */}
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
              <h2 className="section-title">Understanding Urticaria (Hives)</h2>
            </div>
            <p className="section-text">
              Urticaria, also called hives, is characterized by erythematous edematous plaques and is a type I hypersensitivity reaction. Appearing like a skin rash, it is characterized by elevated, red, itchy lumps or welts and can affect any body area and people of any age group. Their size will be anywhere from 1mm to 10cm large and can be huge or small.
            </p>
            <p className="section-text">
              These lesions are profoundly itchy and stimulated by skin contact, which means the more you scratch them, the more they itch. These are acute and generally short-lived. Patients usually only have this reaction for maybe days, to maybe a week out, from when they're first encountered that antigen. Alternatively, they can become chronic, when hives last longer than six weeks.
            </p>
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
                Types of Urticaria
              </div>
              
              <div className="types-grid">
                <div className="type-card">
                  <div className="type-number">1</div>
                  <div className="type-card-title">Acute Urticaria</div>
                  <div className="type-card-desc">Rather prevalent, typically has no identifiable allergen. More common in women, mainly thought to be a childhood condition. Most cases are self-limiting, ending in six weeks.</div>
                </div>

                <div className="type-card">
                  <div className="type-number">2</div>
                  <div className="type-card-title">Chronic Urticaria</div>
                  <div className="type-card-desc">Usually harmless, but occasionally might be a warning indication of a severe underlying illness. Symptoms for more than six weeks, with disturbed sleeping patterns and hindered performance.</div>
                </div>

                <div className="type-card">
                  <div className="type-number">3</div>
                  <div className="type-card-title">Inducible Urticaria</div>
                  <div className="type-card-desc">Common inflammatory skin illness triggered by certain physical or environmental stimuli like cold, heat, exercise, pressure, sunshine, vibration, water, etc.</div>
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
                Common Causes of Urticaria
              </div>
              
              <div className="causes-grid">
                {[
                  'Any food allergies like eggs, milk, nuts',
                  'Other allergens like pollen, dust, mites, pet dander',
                  'Weather changes from cold to hot, or hot to cold',
                  'Celiac disease or any form of infestation',
                  'Health conditions including Type1 diabetes, Hepatitis, UTI',
                  'Any liver-related diseases'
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
              <h2 className="section-title">Recognizing Urticaria Symptoms</h2>
            </div>
            <p className="section-text">
              Urticaria symptoms can vary in severity and duration. Early recognition helps in proper treatment and management:
            </p>
            
            <div className="symptoms-grid">
              {[
                'Raised, itchy rashes on the skin',
                'Burning or stinging pain sensation',
                'Swelling on the skin surface resulting in reddish welts (wheals)',
                'Wheals may enlarge, frequently vanish and resurface in a few minutes or hours',
                'If the condition is severe, the patient may experience vomiting sensation, nausea',
                'Diarrhea and dizziness in severe cases'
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

          {/* Complications Section */}
          <motion.section 
            className="content-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="complications-section">
              <div className="complications-title">
                <Shield size={20} />
                Associated Complications
              </div>
              
              <div className="complications-grid">
                <div className="complication-card">
                  <div className="complication-title">Anaphylaxis</div>
                  <div className="complication-desc">Anaphylaxis, a severe allergy affecting the entire body, can sometimes develop from urticaria and affects various organs simultaneously. It can be fatal if left untreated.</div>
                </div>

                <div className="complication-card">
                  <div className="complication-title">Angioedema</div>
                  <div className="complication-desc">Hives may sometimes lead to a chronic condition, called angioedema, which refers to the swelling underneath the skin's surface and in the fatty tissue.</div>
                </div>

                <div className="complication-card">
                  <div className="complication-title">Decreased Quality of Life</div>
                  <div className="complication-desc">Prolonged urticaria can cause mental anguish by significantly interfering with day-to-day activities, work, and sleep.</div>
                </div>

                <div className="complication-card">
                  <div className="complication-title">Secondary Infections</div>
                  <div className="complication-desc">Scratching itchy welts increases the risk of secondary infections because it might damage the skin.</div>
                </div>

                <div className="complication-card">
                  <div className="complication-title">Psychological Implications</div>
                  <div className="complication-desc">Stress, anxiety, and depression are some of the psychological repercussions of having chronic urticaria.</div>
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
              Revolutionary homoeopathic Urticaria Treatment
            </h3>
            <p className="treatment-text">
              homoeopathic treatment strategies are based on the medical philosophy of "like cures like" and provide natural remedies for hives. It suggests that substances that might cause symptoms in a healthy individual can be used, in a significantly diluted form, to stimulate the body's repair processes.
            </p>
            <p className="treatment-text">
              Usually, highly diluted substances are used in homoeopathic treatment for urticaria as they induce the body's healing reaction and soothe inflammation. It should not be confused with herbal medicine or nutritional treatment; homoeopathic practitioners have employed this holistic school of medicine for over 200 years.
            </p>
            <p className="treatment-text">
              Effective management can be facilitated by recognizing triggers, transforming one's lifestyle, and seeking immediate medical assistance. The homoeopathic approach focuses on identifying and avoiding triggers while strengthening the immune system to prevent future episodes.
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
              Urticaria Treatment Statistics
            </h3>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">20%</div>
                <div className="stat-label">People Affected</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">6</div>
                <div className="stat-label">Weeks Chronic Threshold</div>
              </div>

              <div className="stat-card">
                <div className="stat-number">200+</div>
                <div className="stat-label">Years of Practice</div>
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
                Heal Urticaria Naturally with homoeopathic Treatment
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Experience natural relief from hives with homoeopathic remedies that stimulate healing, reduce inflammation, and prevent recurrence.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Like Cures Like",
                  desc: "Based on the philosophy that substances causing symptoms in healthy individuals can heal similar conditions when highly diluted."
                },
                {
                  icon: <Heart size={20} />,
                  title: "Soothes Inflammation",
                  desc: "Highly diluted substances induce the body's healing reaction and effectively soothe inflammation without side effects."
                },
                {
                  icon: <CheckCircle size={20} />,
                  title: "200+ Years Proven",
                  desc: "homoeopathic practitioners have employed this holistic school of medicine for over 200 years with consistent results."
                },
                {
                  icon: <Award size={20} />,
                  title: "Trigger Management",
                  desc: "Effective management through recognizing triggers, lifestyle transformation, and strengthening immune system naturally."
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

export default UrticariaTreatmentPage;