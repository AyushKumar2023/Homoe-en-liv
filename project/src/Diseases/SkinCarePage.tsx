import React from "react";
import { ArrowRight, CheckCircle, Users, Clock, Shield } from "lucide-react";
import { motion } from "framer-motion";

interface SkinCareService {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  path: string;
}

const skinCareServices: SkinCareService[] = [
  { 
    id: "acne", 
    title: "Acne Treatment", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2M7 8C5.9 8 5 8.9 5 10V20C5 21.1 5.9 22 7 22H17C18.1 22 19 21.1 19 20V10C19 8.9 18.1 8 17 8H7M7 10H17V20H7V10Z"/>
        <circle cx="9" cy="12" r="1" opacity="0.8"/>
        <circle cx="15" cy="14" r="0.8" opacity="0.6"/>
        <circle cx="11" cy="16" r="0.6" opacity="0.7"/>
        <circle cx="13" cy="18" r="0.7" opacity="0.5"/>
      </svg>
    ),
    description: "homoeopathy can effectively counter all possible causes of acne and fix this condition from the root. The mechanism of purification of harmful toxins is primarily used through various herbal medications and naturally driven treatment therapies.",
    path: "acne-treatment"
  },
  { 
    id: "lipoma", 
    title: "Lipoma Treatment", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20S4 16.41 4 12S7.59 4 12 4M12 6C9.24 6 7 8.24 7 11S9.24 16 12 16S17 13.76 17 11S14.76 6 12 6M12 8C13.66 8 15 9.34 15 11S13.66 14 12 14S9 12.66 9 11S10.34 8 12 8"/>
        <circle cx="12" cy="11" r="2" opacity="0.6"/>
      </svg>
    ),
    description: "Lipoma is a lump under the skin caused by an overgrowth of fat cells. homoeopathic medicines for treating lipomas are made from natural substances that are completely safe without any side effects and provide very effective treatment.",
    path: "lipoma-treatment"
  },
  { 
    id: "psoriasis-scalp", 
    title: "Psoriasis on Scalp", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C13.66 2 15 3.34 15 5C15 6.66 13.66 8 12 8C10.34 8 9 6.66 9 5C9 3.34 10.34 2 12 2M12 22C15.31 22 18 19.31 18 16V14C18 11.24 15.76 9 13 9H11C8.24 9 6 11.24 6 14V16C6 19.31 8.69 22 12 22M8 14C8 12.35 9.35 11 11 11H13C14.65 11 16 12.35 16 14V16C16 18.21 14.21 20 12 20S8 18.21 8 16V14Z"/>
        <path d="M10 4C10.28 4 10.5 4.22 10.5 4.5S10.28 5 10 5S9.5 4.78 9.5 4.5S9.72 4 10 4M14 4C14.28 4 14.5 4.22 14.5 4.5S14.28 5 14 5S13.5 4.78 13.5 4.5S13.72 4 14 4"/>
        <circle cx="8" cy="5" r="0.5" opacity="0.7"/>
        <circle cx="16" cy="5" r="0.5" opacity="0.7"/>
        <circle cx="7" cy="7" r="0.3" opacity="0.5"/>
        <circle cx="17" cy="7" r="0.3" opacity="0.5"/>
      </svg>
    ),
    description: "Psoriasis on the scalp is a common disease characterized by red and flaky patches on the scalp. homoeopathy gives permanent solution for psoriasis and aims at improving a person's general health rather than suppressing the symptoms.",
    path: "psoriasis-scalp-treatment"
  },
  { 
    id: "urticaria", 
    title: "Urticaria (Hives)", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2M7 8C5.9 8 5 8.9 5 10V20C5 21.1 5.9 22 7 22H17C18.1 22 19 21.1 19 20V10C19 8.9 18.1 8 17 8H7M7 10H17V20H7V10"/>
        <path d="M9 12H15C15.55 12 16 12.45 16 13S15.55 14 15 14H9C8.45 14 8 13.55 8 13S8.45 12 9 12M9 16H13C13.55 16 14 16.45 14 17S13.55 18 13 18H9C8.45 18 8 17.55 8 17S8.45 16 9 16"/>
        <circle cx="9" cy="6" r="0.5" opacity="0.8"/>
        <circle cx="15" cy="6" r="0.5" opacity="0.6"/>
        <circle cx="11" cy="5.5" r="0.3" opacity="0.7"/>
        <circle cx="13" cy="5.5" r="0.3" opacity="0.5"/>
      </svg>
    ),
    description: "Urticaria, also called hives, is characterized by erythematous edematous plaques. homoeopathic treatment provides natural remedies for hives using highly diluted substances that induce the body's healing reaction and soothe inflammation.",
    path: "urticaria-treatment"
  }
];

const SkinCarePage: React.FC = () => {
  const handleReadMore = (servicePath: string) => {
    window.location.href = `/diseases/skin-care/${servicePath}`;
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
            background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
                        url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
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

          .skin-care-section {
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
            display: grid;
            grid-template-columns: 1fr 350px;
            gap: 48px;
            align-items: start;
          }

          .treatments-section {
            display: flex;
            flex-direction: column;
            gap: 32px;
          }

          /* Disease Cards Grid - 2x2 Layout */
          .treatments-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 80px;
            justify-items: center;
            margin: 0 auto;
            max-width: 1000px;
          }

          .grid-tile {
            padding: 12px 8px 36px;
            background: transparent;
            border-radius: 32px;
            width: 100%;
            max-width: 280px;
          }

          .ring-wrap {
            position: relative;
            border-radius: var(--outer-rad);
            overflow: visible;
          }

          .ring-wrap::before {
            content: "";
            position: absolute;
            top: calc(-1 * var(--outside-gap) + 6px);
            left: calc(-1 * var(--outside-gap) + 6px);
            right: calc(-1 * var(--outside-gap) + 6px);
            bottom: var(--bottom-hide);
            border: var(--ring-w) solid var(--ring-color);
            border-radius: var(--outer-rad);
            z-index: 0;
            pointer-events: none;
          }

          .card {
            position: relative;
            z-index: 2;
            background: #fff;
            border-radius: var(--card-rad);
            min-height: 420px;
            padding: 34px 26px 26px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            box-shadow: var(--shadow);
            margin-bottom: calc(-1 * var(--bottom-hide));
            transition: box-shadow 0.3s ease;
          }

          .card:hover {
            box-shadow: 0 25px 45px rgba(0,0,0,0.15);
          }

          .card::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: inherit;
            z-index: -1;
            box-shadow: 0 24px 40px rgba(0,0,0,0.06);
          }

          .icon-circle {
            width: 86px;
            height: 86px;
            margin-bottom: 22px;
            background: var(--light-maroon);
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
            font-size: 20px;
            font-weight: 800;
            color: var(--title-maroon);
            margin-bottom: 14px;
            line-height: 1.2;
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
            color: var(--red);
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

          .sidebar {
            position: sticky;
            top: 24px;
          }

          .info-card {
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.08);
            margin-bottom: 24px;
            border-top: 3px solid var(--ring-color);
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

          @media (max-width: 1024px) {
            .main-content {
              grid-template-columns: 1fr;
              gap: 32px;
            }
            
            .sidebar {
              position: static;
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
            
            .treatments-grid {
              grid-template-columns: 1fr;
              gap: 30px;
            }
            
            .grid-tile {
              max-width: 100%;
            }
          }
        `}
      </style>

      {/* Hero Header */}
      <section className="hero-header">
        <div className="hero-content">
          <div className="hero-text">
            <nav className="breadcrumb">
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » Skin Care
            </nav>
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Skin Care
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for skin diseases with reliable, long-term natural healing solutions.
            </motion.p>
            <motion.div 
              className="hero-highlight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Natural Healing | No Side Effects | Root Cause Treatment
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="skin-care-section">
        <div className="page-header">
          <h2>Skin Care Treatments</h2>
          <p>
            In skin diseases, most patients depend on homoeopathy for reliable, long-term treatment. Its primary goal is to control excess histamine release, which is often the main cause of stubborn skin conditions. Treat acne, psoriasis, urticaria, and other chronic skin concerns naturally with advanced and effective homoeopathic treatment.
          </p>
        </div>

        <div className="main-content">
          <div className="treatments-section">
            <div className="treatments-grid">
              {skinCareServices.map((service, i) => (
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

          <div className="sidebar">
            <div className="info-card">
              <h3>
                <CheckCircle size={20} />
                Why Choose homoeopathy?
              </h3>
              <ul className="info-list">
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Natural detoxification process
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Controls histamine release
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Treats emotional causes
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  No harmful side effects
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Permanent solution approach
                </li>
              </ul>
            </div>

            <div className="info-card">
              <h3>
                <Users size={20} />
                Treatment Statistics
              </h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">19Cr</span>
                  <div className="stat-label">Indians Affected</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">10-12%</span>
                  <div className="stat-label">Population</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">59%</span>
                  <div className="stat-label">Improvement Rate</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0%</span>
                  <div className="stat-label">Side Effects</div>
                </div>
              </div>
            </div>

            <div className="info-card">
              <h3>
                <Shield size={20} />
                Common Skin Conditions
              </h3>
              <ul className="info-list">
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Acne and pimples
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Psoriasis patches
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Urticaria (hives)
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Lipoma lumps
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Eczema conditions
                </li>
              </ul>
            </div>

            <div className="info-card">
              <h3>
                <Clock size={20} />
                Treatment Approach
              </h3>
              <ul className="info-list">
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Personalized treatment plans
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Natural detoxification
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Stress management focus
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Results visible in 1 month
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Long-term recovery
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkinCarePage;