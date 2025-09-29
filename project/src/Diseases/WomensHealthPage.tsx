import React from "react";
import { ArrowRight, CheckCircle, Users, Shield } from "lucide-react";
import { motion } from "framer-motion";

interface WomensHealthService {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  path: string;
}

const womensHealthServices: WomensHealthService[] = [
  { 
    id: "female-infertility", 
    title: "Female Infertility", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20S4 16.41 4 12S7.59 4 12 4"/>
        <path d="M8 8H16V10H8V8M8 11H16V13H8V11M8 14H14V16H8V14"/>
        <circle cx="9" cy="9" r="0.4" opacity="0.8"/>
        <circle cx="13" cy="12" r="0.4" opacity="0.6"/>
        <circle cx="11" cy="15" r="0.4" opacity="0.7"/>
        <path d="M16 10L18 12L16 14" stroke="currentColor" strokeWidth="1" fill="none"/>
      </svg>
    ),
    description: "Female infertility involves difficulty conceiving or maintaining pregnancy after one year of regular unprotected intercourse. Can arise from hormonal imbalances, lifestyle choices, or underlying health conditions. Our personalized homoeopathic treatment addresses root causes safely.",
    path: "female-infertility"
  },
  { 
    id: "pcos-pcod", 
    title: "PCOS/PCOD", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C17.52 2 22 6.48 22 12S17.52 22 12 22S2 17.52 2 12S6.48 2 12 2M12 4C7.58 4 4 7.58 4 12S7.58 20 12 20S20 16.42 20 12S16.42 4 12 4"/>
        <circle cx="8" cy="10" r="1.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7"/>
        <circle cx="16" cy="10" r="1.2" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6"/>
        <circle cx="10" cy="14" r="1" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
        <circle cx="14" cy="14" r="1.3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
        <circle cx="12" cy="12" r="0.5" opacity="0.4"/>
      </svg>
    ),
    description: "PCOS affects 8-13% of reproductive-age women. Characterized by irregular periods, elevated androgens, and ovarian cysts. Can cause infertility, weight gain, acne, and hair issues. Our individualized homoeopathic approach balances hormones naturally without side effects.",
    path: "pcos-pcod"
  },
  { 
    id: "irregular-periods", 
    title: "Irregular Periods", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20S4 16.41 4 12S7.59 4 12 4"/>
        <path d="M12 6V12L16 16" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="7" cy="8" r="0.5" fill="red" opacity="0.6"/>
        <circle cx="17" cy="10" r="0.4" fill="red" opacity="0.5"/>
        <circle cx="8" cy="16" r="0.3" fill="red" opacity="0.7"/>
        <circle cx="16" cy="16" r="0.4" fill="red" opacity="0.4"/>
      </svg>
    ),
    description: "Irregular periods affect 14-25% of women with cycles varying in length or timing. Can include amenorrhea, oligomenorrhea, or abnormal bleeding. Caused by stress, hormonal changes, or underlying conditions. homoeopathy restores natural hormonal balance effectively.",
    path: "irregular-periods"
  },
  { 
    id: "uterine-fibroids", 
    title: "Uterine Fibroids", 
    icon: (
      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20S4 16.41 4 12S7.59 4 12 4"/>
        <rect x="8" y="8" width="8" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6"/>
        <circle cx="10" cy="10" r="1" opacity="0.7"/>
        <circle cx="14" cy="12" r="0.8" opacity="0.5"/>
        <circle cx="12" cy="14" r="0.6" opacity="0.8"/>
        <path d="M16 8L18 6M16 16L18 18M8 8L6 6M8 16L6 18" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      </svg>
    ),
    description: "Non-cancerous growths in or on the uterus made of muscle and fibrous tissue. Can range from seed-size to watermelon-size. Common in women 30-40 years. Cause heavy bleeding, pain, and fertility issues. homoeopathic treatment shrinks fibroids naturally without surgery.",
    path: "uterine-fibroids"
  }
];

const WomensHealthPage: React.FC = () => {
  const handleReadMore = (servicePath: string) => {
    window.location.href = `/diseases/womens-health/${servicePath}`;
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
            color: #fbbf24;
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

          .womens-section {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » Women's Health
            </nav>
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Women's Health
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for women's reproductive health conditions with personalized natural remedies that address hormonal imbalances and restore optimal feminine wellness.
            </motion.p>
            <motion.div 
              className="hero-highlight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Personalized Care | Hormonal Balance | Natural Healing
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="womens-section">
        <div className="page-header">
          <h2>Women's Health Treatments</h2>
          <p>
            Women's reproductive health encompasses a complex interplay of hormonal, physical, and emotional factors. From fertility challenges to menstrual irregularities, each condition requires specialized understanding and care. Our homoeopathic treatments provide safe, natural, and individualized solutions for female infertility, PCOS/PCOD, irregular periods, and uterine fibroids, focusing on restoring hormonal balance and overall well-being.
          </p>
        </div>

        <div className="main-content">
          <div className="treatments-section">
            <div className="disease-grid">
              {womensHealthServices.map((service, i) => (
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
                    Thoughtfully personalized treatment plans
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Safe, natural, and non-operational methods
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Addresses root causes and hormonal imbalances
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Uplifts overall well-being and emotional health
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Comprehensive approach to women's health
                  </li>
                </ul>
              </div>

              <div className="info-card">
                <h3>
                  <Users size={20} />
                  Women's Health Statistics
                </h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-number">8-13%</span>
                    <div className="stat-label">Women with PCOS</div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">14-25%</span>
                    <div className="stat-label">Irregular Periods</div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">70%</span>
                    <div className="stat-label">PCOS Cases Undiagnosed</div>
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
                  Common Women's Conditions
                </h3>
                <ul className="info-list">
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Female infertility and conception difficulties
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    PCOS/PCOD and ovarian cysts
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Irregular menstrual cycles and periods
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Uterine fibroids and non-cancerous growths
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Hormonal imbalances and reproductive issues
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
                <h3>Expert Women's Health Specialists</h3>
                <p>We provide comprehensive homoeopathic treatment for women's reproductive health using proven natural methods that restore hormonal balance, enhance fertility, and improve overall feminine wellness without side effects.</p>
                
                <div className="feature-grid">
                  <div className="feature-item">
                    <div className="feature-title">Individualized Treatment</div>
                    <div className="feature-desc">Comprehensive analysis of medical history, symptoms, and causative factors for personalized care</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Hormonal Balance</div>
                    <div className="feature-desc">Natural approach to restore hormonal equilibrium and stimulate body's self-healing capacity</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Safe & Natural</div>
                    <div className="feature-desc">Non-invasive, secure, and affordable treatments with no adverse side effects or complications</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Holistic Wellness</div>
                    <div className="feature-desc">Addresses underlying causes while enhancing overall physical, emotional, and reproductive health</div>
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

export default WomensHealthPage;