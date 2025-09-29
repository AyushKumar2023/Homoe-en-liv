import React from "react";
import { ArrowRight, CheckCircle, Users,  Shield } from "lucide-react";
import { motion } from "framer-motion";

interface UrinaryKidneyService {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  path: string;

}

const urinaryKidneyServices: UrinaryKidneyService[] = [
  { 
    id: "kidney-stone", 
    title: "Kidney Stone", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20S4 16.41 4 12S7.59 4 12 4"/>
        <circle cx="8" cy="8" r="1.5" opacity="0.8"/>
        <circle cx="16" cy="10" r="1" opacity="0.6"/>
        <circle cx="10" cy="16" r="1.2" opacity="0.7"/>
        <circle cx="15" cy="15" r="0.8" opacity="0.5"/>
        <path d="M7 14L17 8" stroke="currentColor" strokeWidth="0.5" opacity="0.4"/>
      </svg>
    ),
    description: "Kidney stones refer to a painful condition caused by the accumulation of minerals and salts in the kidneys. Symptoms include severe flank pain, frequent urination, blood in urine, and nausea. Our homoeopathic treatment offers individualized, side-effect-free relief and prevention.",
    path: "kidney-stone"
  },
  { 
    id: "chronic-kidney-disease", 
    title: "Chronic Kidney Disease", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C17.52 2 22 6.48 22 12S17.52 22 12 22S2 17.52 2 12S6.48 2 12 2M12 4C7.58 4 4 7.58 4 12S7.58 20 12 20S20 16.42 20 12S16.42 4 12 4"/>
        <path d="M8 10C8 8.9 8.9 8 10 8S12 8.9 12 10V14C12 15.1 11.1 16 10 16S8 15.1 8 14V10M12 10C12 8.9 12.9 8 14 8S16 8.9 16 10V14C16 15.1 15.1 16 14 16S12 15.1 12 14V10"/>
        <path d="M6 12H18" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
        <circle cx="9" cy="6" r="0.5" opacity="0.6"/>
        <circle cx="15" cy="6" r="0.5" opacity="0.6"/>
      </svg>
    ),
    description:"Chronic kidney disease involves a gradual loss of kidney function. The human kidneys filter wastes and excess fluids from blood. When nephrons are damaged, dangerous levels of fluid, electrolytes, and waste quickly accumulate. Our treatment carefully addresses underlying causes.",
    path: "chronic-kidney-disease"
  },
  { 
    id: "renal-cyst", 
    title: "Renal Cyst", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20S4 16.41 4 12S7.59 4 12 4"/>
        <circle cx="9" cy="9" r="2.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7"/>
        <circle cx="15" cy="13" r="2" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
        <circle cx="12" cy="15" r="1.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6"/>
        <circle cx="8" cy="14" r="1" opacity="0.4"/>
      </svg>
    ),
    description: "Kidney cysts are circular-shaped pouches of fluid that form inside or at the surface of the kidneys. Generally non-cancerous simple kidney cysts. When one or two cysts are present, it's called a renal cyst. Our homoeopathic treatment is completely effective.",
    path: "renal-cyst"
  },
  { 
    id: "urinary-tract-infection", 
    title: "Urinary Tract Infection", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C10.9 2 10 2.9 10 4V20C10 21.1 10.9 22 12 22S14 21.1 14 20V4C14 2.9 13.1 2 12 2"/>
        <path d="M8 6C6.9 6 6 6.9 6 8V16C6 17.1 6.9 18 8 18S10 17.1 10 16V8C10 6.9 9.1 6 8 6"/>
        <path d="M16 6C14.9 6 14 6.9 14 8V16C14 17.1 14.9 18 16 18S18 17.1 18 16V8C18 6.9 17.1 6 16 6"/>
        <circle cx="12" cy="8" r="0.5" fill="red" opacity="0.7"/>
        <circle cx="8" cy="10" r="0.3" fill="red" opacity="0.5"/>
        <circle cx="16" cy="12" r="0.4" fill="red" opacity="0.6"/>
        <path d="M12 18L12 20" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    description: "An infection in any area of the body's urinary tract. Bladder and urethra are typically affected by UTI infections. 60% of women and 12% of men will experience UTI at least once. Our homoeopathic treatment addresses underlying causes holistically.",
    path: "urinary-tract-infection"
  },
  { 
    id: "proteinuria", 
    title: "Proteinuria", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C17.52 2 22 6.48 22 12S17.52 22 12 22S2 17.52 2 12S6.48 2 12 2M12 4C7.58 4 4 7.58 4 12S7.58 20 12 20S20 16.42 20 12S16.42 4 12 4"/>
        <path d="M8 8H16V10H8V8M8 11H16V13H8V11M8 14H14V16H8V14"/>
        <circle cx="9" cy="9" r="0.3" opacity="0.8"/>
        <circle cx="13" cy="12" r="0.3" opacity="0.6"/>
        <circle cx="11" cy="15" r="0.3" opacity="0.7"/>
        <path d="M16 8L18 10L16 12" stroke="currentColor" strokeWidth="1" fill="none"/>
      </svg>
    ),
    description: "Proteinuria is a medical condition when protein levels in the urine increase, often a sign of kidney damage or urinary tract infections. Our homoeopathic treatment stimulates the body's innate healing abilities with personalized remedies.",
    path: "proteinuria"
  }
];

const UrinaryKidneyHealthPage: React.FC = () => {
  const handleReadMore = (servicePath: string) => {
    window.location.href = `/diseases/urinary-kidney-health/${servicePath}`;
  };

  return (
    <div>
      <style>
        {`
          :root {
            --page-bg: #ffffff;
            --ring-color: #8B1538;
            --title-maroon: #7A1230;
            --light-maroon: #A01B4A;
            --ring-w: 12px;
            --outside-gap: 18px;
            --bottom-hide: 66px;
            --outer-rad: 40px;
            --card-rad: 28px;
            --shadow: 0 18px 28px rgba(0,0,0,.08);
            --red: #dc2626;
          }

          body {
            background: var(--page-bg);
          }

          /* Hero Header Section */
          .hero-header {
            background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
            background-size: cover;
            background-position: center;
            color: white;
            padding: 2rem 0;
            position: relative;
            text-align: left;
          }

          .hero-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
            position: relative;
            z-index: 2;
            display: flex;
            align-items: center;
            min-height: 200px;
          }

          .hero-text {
            max-width: 600px;
          }

          .breadcrumb {
            font-size: 14px;
            margin-bottom: 15px;
            color: rgba(255, 255, 255, 0.9);
          }

          .breadcrumb a {
            color: rgba(255, 255, 255, 0.9);
            text-decoration: none;
          }

          .breadcrumb a:hover {
            text-decoration: underline;
          }

          .hero-title {
            font-size: 2.5rem;
            font-weight: 900;
            margin-bottom: 15px;
            line-height: 1.1;
            color: white;
          }

          .hero-description {
            font-size: 1rem;
            line-height: 1.6;
            color: rgba(255, 255, 255, 0.95);
            margin-bottom: 15px;
          }

          .hero-highlight {
            font-size: 1rem;
            font-weight: 700;
            color: #4B2E2E; /* deep brown */
            background: rgba(255, 255, 255, 0.6); /* semi-transparent white */
            padding: 12px 18px;
            border-radius: 8px;
            border-left: 4px solid #4B2E2E;
          }

          .urinary-section {
            padding: 48px 0;
            background: var(--page-bg);
          }

          .page-header {
            max-width: 1200px;
            margin: 0 auto 48px;
            padding: 0 16px;
            text-align: center;
          }

          .page-header h2 {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--title-maroon);
            margin-bottom: 16px;
          }

          .page-header p {
            color: #6b7280;
            font-size: 1.1rem;
            line-height: 1.7;
            max-width: 900px;
            margin: 0 auto 32px;
          }

          .main-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 16px;
          }

          .treatments-section {
            display: flex;
            flex-direction: column;
            gap: 32px;
          }

          /* Disease Cards Grid - INCREASED GAPS */
          .disease-grid {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 20px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 80px;
            row-gap: 120px;
            justify-items: center;
          }

          .grid-tile {
            width: 100%;
            max-width: 400px;
            padding: 12px 8px 36px;
            background: transparent;
            border-radius: 32px;
            margin-bottom: 40px;
          }

          .ring-wrap {
            position: relative;
            border-radius: 40px;
            overflow: visible;
          }

          .ring-wrap::before {
            content: "";
            position: absolute;
            top: -15px;
            left: -15px;
            right: -15px;
            bottom: 66px;
            border: 15px solid #8B1538;
            border-radius: 40px;
            z-index: 0;
            pointer-events: none;
          }

          .card {
            position: relative;
            z-index: 2;
            background: #fff;
            border-radius: 28px;
            min-height: 450px;
            padding: 40px 30px 30px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            box-shadow: 0 18px 28px rgba(0,0,0,.08);
            margin-bottom: -66px;
            transition: box-shadow 0.3s ease;
          }

          .card:hover {
            box-shadow: 0 25px 45px rgba(0,0,0,0.15);
          }

          .icon-circle {
            width: 86px;
            height: 86px;
            margin-bottom: 22px;
            background: #8B1538;
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 14px rgba(139, 21, 56, 0.3);
            transition: all 0.3s ease;
          }

          .icon-circle:hover {
            transform: scale(1.05);
          }

          .title {
            font-size: 22px;
            font-weight: 800;
            color: var(--title-maroon);
            margin-bottom: 14px;
          }

          .desc {
            color: #374151;
            font-size: 14px;
            line-height: 1.65;
            margin-bottom: 20px;
            flex: 1;
          }

          .read-more {
            background: none;
            border: none;
            cursor: pointer;
            color: #dc2626;
            font-weight: 700;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
          }

          .read-more:hover {
            color: #b91c1c;
            transform: translateX(5px);
          }

          /* Info Cards Section - Moved to bottom */
          .info-cards-section {
            background: white;
            padding: 60px 0;
            margin-top: 40px;
            border-top: 1px solid #e5e7eb;
          }

          .info-cards-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .info-cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
            margin-bottom: 60px;
          }

          .info-card {
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.08);
            border: 1px solid #e5e7eb;
            border-top: 3px solid var(--ring-color);
            transition: all 0.3s ease;
          }

          .info-card:hover {
            border-top-color: #8B1538;
            box-shadow: 0 8px 20px rgba(139, 21, 56, 0.1);
          }

          .info-card h3 {
            font-size: 18px;
            font-weight: 700;
            color: var(--title-maroon);
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .info-list {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          .info-list li {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            margin-bottom: 8px;
            font-size: 14px;
            color: #6b7280;
            line-height: 1.5;
          }

          .info-list .check-icon {
            color: var(--light-maroon);
            margin-top: 2px;
            flex-shrink: 0;
          }

          .stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 16px;
          }

          .stat-item {
            text-align: center;
            padding: 12px;
            background: #fdf2f8;
            border-radius: 8px;
            border: 1px solid #fce7f3;
          }

          .stat-number {
            font-size: 20px;
            font-weight: 800;
            color: var(--title-maroon);
            display: block;
          }

          .stat-label {
            font-size: 12px;
            color: #6b7280;
            margin-top: 4px;
          }

          /* Stats & Info Section */
          .stats-info-section {
            background: white;
            padding: 80px 0;
            margin-top: 60px;
            border-top: 1px solid #e5e7eb;
          }

          .stats-info-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          /* Why Choose Section */
          .why-choose-wrapper {
            background: #fdf2f8;
            border-radius: 16px;
            padding: 60px;
            border: 1px solid #fce7f3;
          }

          .why-choose-content {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
          }

          .why-choose-content h3 {
            font-size: 2.25rem;
            font-weight: 700;
            color: #7A1230;
            margin-bottom: 20px;
            line-height: 1.2;
          }

          .why-choose-content p {
            font-size: 1.125rem;
            color: #6b7280;
            line-height: 1.7;
            margin-bottom: 40px;
          }

          .feature-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
            margin-top: 40px;
          }

          .feature-item {
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            padding: 24px;
            text-align: left;
            transition: all 0.3s ease;
          }

          .feature-item:hover {
            border-color: #8B1538;
            box-shadow: 0 4px 12px rgba(139, 21, 56, 0.1);
          }

          .feature-title {
            font-size: 1rem;
            font-weight: 600;
            color: #7A1230;
            margin-bottom: 8px;
          }

          .feature-desc {
            font-size: 0.875rem;
            color: #6b7280;
            line-height: 1.5;
          }

          @media (max-width: 1024px) {
            .disease-grid {
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 60px;
              row-gap: 100px;
            }

            .feature-grid {
              grid-template-columns: 1fr;
              gap: 16px;
            }

            .info-cards-grid {
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }
          }

          @media (max-width: 768px) {
            .hero-title {
              font-size: 2rem;
            }
            
            .hero-description {
              font-size: 0.9rem;
            }

            .page-header h2 {
              font-size: 2rem;
            }
            
            .disease-grid {
              grid-template-columns: 1fr;
              gap: 50px;
              row-gap: 80px;
            }
            
            .grid-tile {
              max-width: 100%;
            }

            .stats-info-section {
              padding: 60px 0;
            }

            .why-choose-wrapper {
              padding: 40px 30px;
            }

            .why-choose-content h3 {
              font-size: 1.875rem;
            }

            .feature-grid {
              grid-template-columns: 1fr;
              gap: 16px;
            }

            .info-cards-section {
              padding: 40px 0;
            }

            .info-cards-grid {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }
        `}
      </style>

      {/* Hero Header */}
      <section className="hero-header">
        <div className="hero-content">
          <div className="hero-text">
            <nav className="breadcrumb">
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » Urinary & Kidney Health
            </nav>
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Urinary & Kidney Health
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for kidney and urinary tract conditions with natural, safe remedies that address root causes and restore optimal kidney function.
            </motion.p>
            <motion.div 
              className="hero-highlight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Natural Healing | No Side Effects | Personalized Treatment
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="urinary-section">
        <div className="page-header">
          <h2>Urinary & Kidney Health Treatments</h2>
          <p>
            The human kidneys filter wastes and excess fluids from blood with approximately 1 million functional units called nephrons. Kidney and urinary tract disorders require specialized care to restore optimal function. Our homoeopathic treatments provide safe, natural, and personalized solutions for kidney stones, chronic kidney disease, renal cysts, UTIs, and proteinuria.
          </p>
        </div>

        <div className="main-content">
          <div className="treatments-section">
            <div className="disease-grid">
              {urinaryKidneyServices.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="grid-tile"
                >
                  <div className="ring-wrap">
                    <article className="card">
                      <div className="icon-circle">{service.icon}</div>
                      <h3 className="title">{service.title}</h3>
                      <p className="desc">{service.description}</p>
                      <button 
                        className="read-more"
                        onClick={() => handleReadMore(service.path)}
                      >
                        <span>Read more</span>
                        <ArrowRight size={16} />
                      </button>
                    </article>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Cards Section - Moved to bottom */}
        <div className="info-cards-section">
          <div className="info-cards-container">
            <div className="info-cards-grid">
              <div className="info-card">
                <h3>
                  <CheckCircle size={20} />
                  Why Choose homoeopathy?
                </h3>
                <ul className="info-list">
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Highly individualized treatment plans
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Completely side-effect-free remedies
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Addresses root causes and imbalances
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Stimulates body's innate healing abilities
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Prevents recurrence of conditions
                  </li>
                </ul>
              </div>

              <div className="info-card">
                <h3>
                  <Users size={20} />
                  Kidney Health Statistics
                </h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-number">1M</span>
                    <div className="stat-label">Nephrons per Kidney</div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">60%</span>
                    <div className="stat-label">Women with UTI</div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">12%</span>
                    <div className="stat-label">Men with UTI</div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">100%</span>
                    <div className="stat-label">Natural Treatment</div>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h3>
                  <Shield size={20} />
                  Common Kidney Conditions
                </h3>
                <ul className="info-list">
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Kidney stones and mineral deposits
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Chronic kidney disease (CKD)
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Urinary tract infections (UTI)
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Renal cysts and fluid pouches
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Proteinuria and protein leakage
                  </li>
                </ul>
              </div>

              
               
            </div>
          </div>
        </div>

        {/* Stats & Info Section */}
        <div className="stats-info-section">
          <div className="stats-info-container">
            {/* Why Choose Us */}
            <div className="why-choose-wrapper">
              <div className="why-choose-content">
                <h3>Expert Kidney & Urinary Care Specialists</h3>
                <p>We provide comprehensive homoeopathic treatment for kidney and urinary conditions using proven natural methods that restore optimal kidney function and prevent recurrence.</p>
                
                <div className="feature-grid">
                  <div className="feature-item">
                    <div className="feature-title">Personalized Treatment</div>
                    <div className="feature-desc">Highly individualized approach based on thorough examination and unique patient symptoms</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Root Cause Focus</div>
                    <div className="feature-desc">Address underlying causes and imbalances rather than just symptom management</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Zero Side Effects</div>
                    <div className="feature-desc">Completely safe natural remedies with no harmful chemical dependencies or adverse reactions</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Holistic Healing</div>
                    <div className="feature-desc">Stimulates body's innate healing abilities while providing proper diet guidance and lifestyle support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UrinaryKidneyHealthPage;