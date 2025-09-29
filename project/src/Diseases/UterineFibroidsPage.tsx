import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const UterineFibroidsPage: React.FC = () => {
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
          background:
          linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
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
          color: var(--maroon-600);
          line-height: 1.5;
        }

        .info-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--red-600);
          border-radius: 50%;
        }

        /* Size Comparison Section */
        .size-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          border: 1px solid var(--maroon-100);
          text-align: center;
        }

        .size-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 1rem;
        }

        .size-comparison {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .size-item {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        }

        .size-label {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--primary-maroon);
          margin-bottom: 0.5rem;
        }

        .size-desc {
          font-size: 0.9rem;
          color: var(--gray-600);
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

        /* Diet Section */
        .diet-section {
          background: linear-gradient(135deg, var(--maroon-50) 0%, var(--maroon-100) 100%);
          border-radius: 1.5rem;
          padding: 2.5rem;
          margin: 3rem 0;
          color: var(--gray-900);
          border: 1px solid var(--maroon-100);
        }

        .diet-title {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          text-align: center;
          color: var(--gray-900);
        }

        .diet-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .diet-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          border: 1px solid var(--maroon-200);
        }

        .diet-card-title {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          text-align: center;
          color: var(--primary-maroon);
        }

        .diet-list {
          list-style: none;
          padding: 0;
        }

        .diet-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
          color: var(--gray-600);
        }

        .diet-bullet {
          width: 0.4rem;
          height: 0.4rem;
          background: var(--primary-maroon);
          border-radius: 50%;
          margin-top: 0.4rem;
          flex-shrink: 0;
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
          
          .size-comparison {
            grid-template-columns: 1fr;
          }
          
          .diet-grid {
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

          .size-section {
            padding: 2rem;
          }

          .diet-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/womens-health">Women's Health</a> » Uterine Fibroids
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Uterine Fibroids Treatment
            </motion.h1>
            
            <div className="hero-subtitle">Natural homoeopathic Fibroid Management</div>
            
            <p className="hero-description">
              Our clinic provides comprehensive treatment for uterine fibroids using natural homoeopathic medicine that can help balance hormones, shrink fibroids, and relieve heavy periods, all without side effects or the need for surgery.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Understanding Uterine Fibroids Section */}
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
              <h2 className="section-title">Understanding Uterine Fibroids</h2>
            </div>
            <p className="section-text">
              Uterine fibroids, also known as leiomyomas, are non-cancerous growths that develop in or on the uterus. They are made up of muscle and fibrous tissue. Uterine fibroids can develop at any age; however, they most often appear in women of reproductive age, usually between the ages of 30 and 40.
            </p>
            <p className="section-text">
              If treatment is started as soon as the symptoms are detected, fibroids can be stopped before they grow. The size of the cluster can vary significantly, creating different challenges and requiring different treatment approaches.
            </p>
          </motion.section>

          {/* Size Comparison Section */}
          <motion.section 
            className="size-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="size-title">Fibroid Size Range</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>
              Fibroids can range dramatically in size, from microscopic to very large masses that can significantly impact quality of life.
            </p>
            
            <div className="size-comparison">
              <motion.div 
                className="size-item"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="size-label">Small Seed</div>
                <div className="size-desc">1 millimeter - Often undetectable, may cause no symptoms</div>
              </motion.div>
              <motion.div 
                className="size-item"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="size-label">Large Mass</div>
                <div className="size-desc">20+ centimeters (8+ inches) - Can cause significant symptoms</div>
              </motion.div>
              <motion.div 
                className="size-item"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="size-label">Comparison</div>
                <div className="size-desc">Can be as large as a watermelon in extreme cases</div>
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
              <h2 className="section-title">Signs and Symptoms of Fibroids</h2>
            </div>
            <p className="section-text">
              Fibroid symptoms can vary significantly depending on size, location, and number of fibroids present. Early detection and treatment can prevent growth and complications.
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Constipation",
                  desc: "Large fibroids can press against the rectum, causing difficulty with bowel movements and digestive discomfort."
                },
                {
                  title: "Lower Back Pain",
                  desc: "Fibroids pressing on nerves or muscles in the lower back area can cause persistent, aching pain."
                },
                {
                  title: "Frequent Urination",
                  desc: "Pressure on the bladder from enlarged uterus can cause urgent, frequent need to urinate throughout the day and night."
                },
                {
                  title: "Growing Stomach Area",
                  desc: "Visible enlargement of the abdomen as fibroids grow, making clothing fit differently and causing body image concerns."
                },
                {
                  title: "Abdominal Swelling",
                  desc: "Distension and bloating in the abdomen due to enlarged uterus taking up space in the pelvic cavity."
                },
                {
                  title: "Chronic Vaginal Discharge",
                  desc: "Long-term vaginal discharge that may be unusual in color, consistency, or odor due to fibroid presence."
                },
                {
                  title: "Excessive Menstrual Bleeding",
                  desc: "Heavy, prolonged, or painful bleeding during menstruation that may lead to anemia and fatigue."
                },
                {
                  title: "Bladder Problems",
                  desc: "Inability to urinate completely or difficulty emptying the bladder due to pressure from fibroids."
                },
                {
                  title: "Pelvic Fullness",
                  desc: "Feeling of fullness, pressure, or heaviness in the lower abdomen and pelvic area."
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
                <Users size={24} />
              </div>
              <h2 className="section-title">Causes of Fibroids</h2>
            </div>
            <p className="section-text">
              Several factors contribute to fibroid development, which can make the condition worse. Understanding these causes helps in prevention and treatment planning.
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Hormonal Imbalances",
                  desc: "Estrogen and progesterone regulate the menstrual cycle and play important roles in fibroid development. They grow during reproductive years when hormone levels are high."
                },
                {
                  title: "Genetic Factors",
                  desc: "Family history significantly increases your chances of developing fibroids. Having relatives with the condition raises your risk substantially."
                },
                {
                  title: "Vitamin D Deficiency",
                  desc: "Low vitamin D levels increase fibroid growth, while adequate vitamin D reduces chemicals that cause fibroid development."
                },
                {
                  title: "Stress",
                  desc: "Chronic stress causes hormonal changes that promote fibroid growth. Managing emotional and physical health helps prevent fibroid development."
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

          {/* Types of Fibroids */}
          <motion.section 
            className="types-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="types-title">Types of Fibroids</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem', opacity: '0.9' }}>
              Different types of fibroids develop in various locations within and around the uterus, each with specific characteristics and treatment considerations.
            </p>
            
            <div className="types-grid">
              {[
                {
                  title: "Intramural Fibroids",
                  desc: "Embedded in the muscle wall of your uterus and considered the most common type. Can cause heavy bleeding and pelvic pressure."
                },
                {
                  title: "Submucosal Fibroids",
                  desc: "Develop beneath your uterus's inner lining. Can cause heavy menstrual bleeding and may affect fertility and pregnancy."
                },
                {
                  title: "Subserosal Fibroids",
                  desc: "Grow under the outer surface layer of your uterus. Can get quite large and grow into your pelvis, causing pressure symptoms."
                },
                {
                  title: "Pedunculated Fibroids",
                  desc: "Least common type that attach to your uterus through a stalk or stem. Often described as mushroom-like with a stalk and wide top."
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
                  <div className="type-card-title">{type.title}</div>
                  <div className="type-card-desc">{type.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Fibroid Diet Plan */}
          <motion.section 
            className="diet-section"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="diet-title">Fibroid Diet Plan</h3>
            <p className="section-text" style={{ textAlign: 'center', marginBottom: '2rem', opacity: '0.9' }}>
              Diet can have a significant effect in minimizing fibroid progression and supporting the healing process. Specific dietary recommendations can help manage symptoms effectively.
            </p>
            
            <div className="diet-grid">
              <motion.div 
                className="diet-card"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="diet-card-title">Foods to Avoid</div>
                <ul className="diet-list">
                  <li><span className="diet-bullet"></span>Carbohydrate-rich foods like fried foods and junk food</li>
                  <li><span className="diet-bullet"></span>Products made from white flour (patties, pasta)</li>
                  <li><span className="diet-bullet"></span>Large quantities of rice</li>
                  <li><span className="diet-bullet"></span>Dairy products with high-fat content</li>
                  <li><span className="diet-bullet"></span>Estrogen-rich foods like red meat</li>
                  <li><span className="diet-bullet"></span>Soy products</li>
                  <li><span className="diet-bullet"></span>Smoking and drinking alcohol</li>
                </ul>
              </motion.div>

              <motion.div 
                className="diet-card"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="diet-card-title">Foods to Include</div>
                <ul className="diet-list">
                  <li><span className="diet-bullet"></span>High-fiber fruits like apples and bananas</li>
                  <li><span className="diet-bullet"></span>Vegetables with antioxidant properties</li>
                  <li><span className="diet-bullet"></span>Lemons for their beneficial compounds</li>
                  <li><span className="diet-bullet"></span>Beetroot as salad or juice</li>
                  <li><span className="diet-bullet"></span>Fresh organic vegetables</li>
                  <li><span className="diet-bullet"></span>Whole grains for sustained energy</li>
                  <li><span className="diet-bullet"></span>Lean proteins for muscle health</li>
                </ul>
              </motion.div>
            </div>
          </motion.section>

          {/* Fertility Impact Section */}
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
              <h2 className="section-title">Effects on Fertility</h2>
            </div>
            <p className="section-text">
              The size and location of your fibroids can impact your ability to conceive or carry a baby in several significant ways that require careful medical attention.
            </p>
            
            <div className="info-grid">
              {[
                {
                  title: "Sperm-Egg Fusion Interruption",
                  desc: "Fibroids can physically block or interfere with the natural process of sperm meeting and fertilizing the egg."
                },
                {
                  title: "Implantation Disruption",
                  desc: "The presence of fibroids can disrupt the normal implantation process of the embryo in the uterine wall."
                },
                {
                  title: "Pregnancy Maintenance Issues",
                  desc: "Fibroids may impair the ability to maintain a pregnancy to full term, increasing miscarriage risk."
                },
                {
                  title: "Fetal Development Changes",
                  desc: "Large fibroids can alter the positioning and normal development of the fetus during pregnancy."
                }
              ].map((effect, index) => (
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
                    {effect.title}
                  </div>
                  <div className="info-desc">{effect.desc}</div>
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
              Can homoeopathy Prevent Fibroid Surgery?
            </h3>
            <p className="treatment-text">
              In the allopathic set of medicines, fibroid diagnosis often leads to a hysterectomy (removal of the uterus), causing menopause. Another treatment option is a myomectomy, which removes fibroids while preserving the uterus but might lead to repeat occurrence.
            </p>
            <p className="treatment-text">
              Fibroid surgery can cause infections, bleeding, and other serious issues like organ damage or blood clots. However, fibroid homoeopathic medicine focuses on a holistic and effective treatment approach. As a result, many choose homoeopathic treatments for a non-invasive approach to help manage these conditions. homoeopathy offers natural medicine for fibroids that can help balance hormones, shrink fibroids, and relieve heavy periods, all without side effects.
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
                Shrink Fibroids Naturally Without Surgery
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our proven homoeopathic treatments provide holistic, non-invasive solutions for uterine fibroids, helping balance hormones and shrink fibroids without surgical risks.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "100% Natural Treatment",
                  desc: "Holistic and effective approach with zero side effects, avoiding surgical risks and complications."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Non-Invasive Approach",
                  desc: "Alternative to hysterectomy and myomectomy procedures, preserving reproductive organs and function."
                },
                {
                  icon: <Users size={20} />,
                  title: "Hormone Balance",
                  desc: "Natural medicines that help balance hormones and address root causes of fibroid development."
                },
                {
                  icon: <Award size={20} />,
                  title: "Symptom Relief",
                  desc: "Effective treatment for shrinking fibroids, relieving heavy periods, and reducing pelvic pressure."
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

export default UterineFibroidsPage;
