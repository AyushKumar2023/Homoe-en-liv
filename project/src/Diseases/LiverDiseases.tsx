import React from "react";
import { ArrowRight, CheckCircle, Users, Shield } from "lucide-react";
import { motion } from "framer-motion";

interface GastroHealthService {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  path: string;
}

const GastroHealthServices: GastroHealthService[] = [
  {
    id: "fatty-Gastro",
    title: "Fatty Gastro",
    icon: (
      <svg viewBox="0 0 100 100" className="medical-icon">
        <path
          d="M20 50 Q30 25, 55 30 Q80 35, 78 55 Q75 80, 50 75 Q25 70, 20 50 Z"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <circle cx="40" cy="50" r="3" fill="#8B1538" />
        <circle cx="50" cy="60" r="4" fill="#8B1538" />
        <circle cx="60" cy="50" r="3" fill="#8B1538" />
      </svg>
    ),
    description:
      "The accumulation of extra fat in the Gastro cells is referred to as fatty Gastro disease (steatosis), affecting approximately one in ten persons. Although some fat is normal in the Gastro, if fat constitutes more than 10% of the weight of the Gastro",
    path: "fatty-Gastro",
  },
  {
    id: "Gastro-cirrhosis",
    title: "Gastro Cirrhosis",
    icon: (
      <svg viewBox="0 0 100 100" className="medical-icon">
        <path
          d="M20 50 Q30 25, 55 30 Q80 35, 78 55 Q75 80, 50 75 Q25 70, 20 50 Z"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <path
          d="M30 45 Q40 40, 50 45 Q60 50, 70 55"
          stroke="#8B1538"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M35 60 Q45 65, 55 60 Q65 55, 72 65"
          stroke="#8B1538"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    ),
    description:
      "The term Gastro cirrhosis indicates a disorder that alters the overall typical architecture of the Gastro and causes it to become fibrous and lumpy in appearance. Cirrhosis is typically seen as the culmination of the progression of numerous chronic Gastro illnesses.",
    path: "Gastro-cirrhosis",
  },
  {
    id: "Gastro-fibrosis",
    title: "Gastro Fibrosis",
    icon: (
      <svg viewBox="0 0 100 100" className="medical-icon">
        <path
          d="M20 50 Q30 25, 55 30 Q80 35, 78 55 Q75 80, 50 75 Q25 70, 20 50 Z"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <line
          x1="35"
          y1="40"
          x2="65"
          y2="70"
          stroke="#8B1538"
          strokeWidth="2"
        />
        <line
          x1="35"
          y1="70"
          x2="65"
          y2="40"
          stroke="#8B1538"
          strokeWidth="2"
        />
      </svg>
    ),
    description:
      "The excessive build-up of scar tissue in the Gastro is an essential characteristic of the medical disorder known as hepatic fibrosis. It is not a disease but rather the outcome of several conditions that harm Gastro cells (hepatocytes) and continuously cause damage to the body.",
    path: "Gastro-fibrosis",
  },
  {
    id: "Gastro-hepatitis",
    title: "Gastro Hepatitis",
    icon: (
      <svg viewBox="0 0 100 100" className="medical-icon">
        <path
          d="M20 50 Q30 25, 55 30 Q80 35, 78 55 Q75 80, 50 75 Q25 70, 20 50 Z"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
        <circle
          cx="50"
          cy="50"
          r="8"
          fill="none"
          stroke="#8B1538"
          strokeWidth="3"
        />
        <line
          x1="50"
          y1="42"
          x2="50"
          y2="58"
          stroke="#8B1538"
          strokeWidth="2"
        />
        <line
          x1="42"
          y1="50"
          x2="58"
          y2="50"
          stroke="#8B1538"
          strokeWidth="2"
        />
      </svg>
    ),
    description:
      "It is inflammation of the Gastro that occurs when body tissues are damaged or infected. The inflammation and damage can affect the way your Gastro works. Several viruses (viral hepatitis), chemicals, medications, alcohol, certain genetic abnormalities",
    path: "Gastro-hepatitis",
  },
];

const liverHealthPage: React.FC = () => {
  const handleReadMore = (servicePath: string) => {
    window.location.href = `/diseases/Gastro-health/${servicePath}`;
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » Gastro
              Health
            </nav>
            <motion.h1
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Gastro Health
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for Gastro health with
              personalized natural remedies that support detoxification, improve
              digestion, regulate metabolism, and restore optimal Gastro function
              for overall vitality and well-being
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
          <h2>Gastro Health Treatments</h2>
          <p>
            Gastro health plays a vital role in maintaining digestion,
            detoxification, metabolism, and overall body balance. From fatty
            Gastro disease to jaundice and sluggish Gastro function, each
            condition demands careful and specialized management. Our
            homoeopathic treatments provide safe, natural, and individualized
            solutions for fatty Gastro, hepatitis, jaundice, and poor digestion,
            focusing on cleansing toxins, improving Gastro function, and
            restoring optimal vitality and well-being.
          </p>
        </div>

        <div className="main-content">
          <div className="treatments-section">
            <div className="disease-grid">
              {GastroHealthServices.map((service, i) => (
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
                    Supports detoxification and improves metabolism
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Addresses root causes of Gastro dysfunction
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Restores energy, vitality, and overall well-being
                  </li>
                </ul>
              </div>

              <div className="info-card">
                <h3>
                  <Users size={20} />
                  Gastro Health Statistics
                </h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-number">25–30%</span>
                    <div className="stat-label">
                      Adults affected by Fatty Gastro (NAFLD)
                    </div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">10–15%</span>
                    <div className="stat-label">
                      IGastro disease progresses silently without symptoms
                    </div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">50%+</span>
                    <div className="stat-label">
                      Cases detected incidentally during routine checkups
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
                  Common Gastro Conditions
                </h3>
                <ul className="info-list">
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Fatty Gastro (NAFLD & AFLD)
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Hepatitis (viral & non-viral)
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Jaundice and bilirubin imbalance
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Cirrhosis and chronic Gastro damage
                  </li>
                  <li>
                    <CheckCircle size={16} className="check-icon" />
                    Poor digestion and sluggish Gastro function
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
                <h3>Expert Gastro Health Specialists</h3>
                <p>
                  We provide comprehensive homoeopathic treatment for Gastro
                  health using proven natural methods that support
                  detoxification, improve metabolism, and restore optimal Gastro
                  function without harmful side effects.
                </p>

                <div className="feature-grid">
                  <div className="feature-item">
                    <div className="feature-title">
                      Individualized Treatment
                    </div>
                    <div className="feature-desc">
                      Comprehensive analysis of lifestyle, medical history,
                      symptoms, and underlying causes for personalized Gastro
                      care
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">
                      Gastro Detox & Function Support
                    </div>
                    <div className="feature-desc">
                      Natural remedies to cleanse toxins, regulate bile flow,
                      and enhance Gastro performance
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Safe & Natural</div>
                    <div className="feature-desc">
                      Non-invasive, secure, and affordable treatments with no
                      adverse side effects or complications
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Holistic Wellness</div>
                    <div className="feature-desc">
                      Addresses root causes of Gastro dysfunction while improving
                      digestion, energy, and overall vitality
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

export default liverHealthPage;
