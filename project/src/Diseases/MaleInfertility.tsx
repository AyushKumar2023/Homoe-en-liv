import React from "react";
import { ArrowRight, CheckCircle, Users, Shield } from "lucide-react";
import { motion } from "framer-motion";

interface MaleInfertilityService {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  path: string;
}

const MaleInfertilityServices: MaleInfertilityService[] = [
  {
    id: "azoospermia",
    title: "Azoospermia",
    icon: (
      <svg viewBox="0 0 100 100" className="medical-icon">
        <circle
          cx="40"
          cy="40"
          r="18"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <line x1="52" y1="28" x2="65" y2="15" stroke="white" strokeWidth="3" />
        <line x1="60" y1="15" x2="65" y2="15" stroke="white" strokeWidth="3" />
        <line x1="65" y1="15" x2="65" y2="20" stroke="white" strokeWidth="3" />
        <line
          x1="32"
          y1="55"
          x2="52"
          y2="75"
          stroke="#8B1538"
          strokeWidth="3"
        />
        <line
          x1="52"
          y1="55"
          x2="32"
          y2="75"
          stroke="#8B1538"
          strokeWidth="3"
        />
      </svg>
    ),
    description:
      "The most severe form of male infertility is called azoospermia. It refers to the complete absence of spermatozoa in the ejaculate. Usually, sperms are produced by a male's testicles in the scrotum.",
    path: "azoospermia",
  },
  {
    id: "hydrocele",
    title: "Hydrocele",
    icon: (
      <svg viewBox="0 0 100 100" className="medical-icon">
        <circle
          cx="50"
          cy="40"
          r="12"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <ellipse
          cx="50"
          cy="65"
          rx="15"
          ry="20"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <ellipse
          cx="50"
          cy="65"
          rx="10"
          ry="15"
          fill="none"
          stroke="#8B1538"
          strokeWidth="3"
        />
      </svg>
    ),
    description:
      "Hydrocele describes the presence of abnormal fluid buildup in the scrotum that covers the testicles and spermatic cord. Hydrocele arises from the contrast between fluid secretion and reabsorption.",
    path: "hydrocele",
  },
  {
    id: "oligospermia",
    title: "Oligospermia",
    icon: (
      <svg viewBox="0 0 100 100" className="medical-icon">
        <circle
          cx="40"
          cy="40"
          r="18"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <line x1="52" y1="28" x2="65" y2="15" stroke="white" strokeWidth="3" />
        <line x1="60" y1="15" x2="65" y2="15" stroke="white" strokeWidth="3" />
        <line x1="65" y1="15" x2="65" y2="20" stroke="white" strokeWidth="3" />
        <circle cx="35" cy="60" r="2" fill="#8B1538" />
        <path
          d="M35 62 Q37 65, 39 68"
          stroke="#8B1538"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    ),
    description:
      "Oligospermia is a male fertility issue characterized by a low sperm count. A healthy sperm amount is often necessary for fertility. The World Health Organization (WHO) classifies sperm counts at or above 15 million sperm per milliliter (mL) of semen as average.",
    path: "Oligospermia",
  },
];

const MaleInfertilityPage: React.FC = () => {
  const handleReadMore = (servicePath: string) => {
    window.location.href = `/diseases/men-infertility/${servicePath}`;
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » Male
              Health
            </nav>
            <motion.h1
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Male Infertility
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for male reproductive health
              conditions with personalized natural remedies that address
              underlying causes, improve sperm health, and restore fertility
              naturally.
            </motion.p>
            <motion.div
              className="hero-highlight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Personalized Care | Sperm Health | Natural Healing
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="womens-section">
        <div className="page-header">
          <h2>Male Health Treatments</h2>
          <p>
            Male reproductive health involves a delicate balance of hormonal,
            physical, and lifestyle factors. From infertility concerns to sexual
            health challenges, each condition requires personalized care and
            attention. Our homoeopathic treatments provide safe, natural, and
            individualized solutions for male infertility, low sperm count, poor
            motility, and hormonal imbalances, focusing on restoring vitality,
            fertility, and overall well-being.
          </p>
        </div>

        <div className="main-content">
          <div className="treatments-section">
            <div className="disease-grid">
              {MaleInfertilityServices.map((service, i) => (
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
                    Tailored treatment plans for male reproductive health
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Safe, natural, and non-invasive therapeutic methods
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Targets root causes like low sperm count and motility issues
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Improves vitality, fertility, and overall well-being
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Holistic approach to male reproductive and hormonal health
                  </li>
                </ul>
              </div>

              <div className="info-card">
                <h3>
                  <Users size={20} />
                  Male Health Statistics
                </h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-number">15%</span>
                    <div className="stat-label">
                      Couples affected by male infertility
                    </div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">40-50%</span>
                    <div className="stat-label">
                      Infertility cases linked to male factors
                    </div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">2-3%</span>
                    <div className="stat-label">
                      Men with very low sperm count
                    </div>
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
                  Common Male Conditions
                </h3>
                <ul className="info-list">
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Male infertility and conception difficulties
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Low sperm count and poor motility
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Erectile dysfunction and sexual health issues
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Varicocele and testicular disorders
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Hormonal imbalances affecting fertility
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
                <h3>Expert Male Health Specialists</h3>
                <p>
                  We provide comprehensive homoeopathic treatment for male
                  reproductive health using proven natural methods that improve
                  sperm quality, enhance fertility, and restore overall vitality
                  without side effects.
                </p>

                <div className="feature-grid">
                  <div className="feature-item">
                    <div className="feature-title">
                      Individualized Treatment
                    </div>
                    <div className="feature-desc">
                      Detailed evaluation of lifestyle, medical history, and
                      symptoms to create a personalized treatment plan
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Improved Fertility</div>
                    <div className="feature-desc">
                      Natural remedies to increase sperm count, improve
                      motility, and enhance reproductive function
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Safe & Natural</div>
                    <div className="feature-desc">
                      Gentle, non-invasive, and affordable treatments with no
                      harmful side effects or complications
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Holistic Wellness</div>
                    <div className="feature-desc">
                      Focuses on root causes while boosting physical vitality,
                      hormonal balance, and overall well-being
                    </div>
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

export default MaleInfertilityPage;
