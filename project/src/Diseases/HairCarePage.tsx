



import React from "react";
import { ArrowRight, CheckCircle, Users, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface HairCareService {
  id: string;
  title: string;
  icon: string;
  description: string;
  path: string;
}

const hairCareServices: HairCareService[] = [
  { 
    id: "hair-fall-male", 
    title: "Hair Fall in Male", 
    icon: "male", 
    description: "While several people suffer from hair fall, the cause of baldness can be different in each and every individual. This is so, as there lies a variance of lifestyle habits, pre-medical history, body compositions, hormonal imbalance, and genetic transmission among the people suffering from the disorder.",
    path: "hair-fall-in-male"
  },
  { 
    id: "hair-fall-female", 
    title: "Hair Fall in Women", 
    icon: "female", 
    description: "It simply means 'hair loss'. This condition may arise due to several reasons ranging from genetics to hair care practices, nutritional deficiencies, prolonged stress, or even external factors that trigger the body's immune system to attack hair follicles. homoeopathic treatment provides personalized and holistic care for every individual.",
    path: "hair-fall-in-female"
  }
];

const HairCarePage: React.FC = () => {
  const HairIcon = ({ variant }: { variant: string }) => {
    const icons: { [key: string]: JSX.Element } = {
      male: (
        <svg viewBox="0 0 100 100" className="hair-icon">
          {/* Male head outline */}
          <circle cx="50" cy="35" r="25" fill="white" stroke="white" strokeWidth="2"/>
          {/* Hair strands */}
          <path d="M30 20 Q35 15, 40 20 M40 18 Q45 13, 50 18 M50 15 Q55 10, 60 15 M60 18 Q65 13, 70 18" 
                stroke="#8B1538" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          {/* Receding hairline indication */}
          <path d="M35 25 Q40 22, 45 25 M55 25 Q60 22, 65 25" 
                stroke="#8B1538" strokeWidth="2" fill="none" strokeLinecap="round"/>
          {/* Body indication */}
          <path d="M35 60 Q50 55, 65 60 Q70 70, 65 80 Q50 85, 35 80 Q30 70, 35 60 Z" 
                fill="white" stroke="white" strokeWidth="1"/>
        </svg>
      ),
      female: (
        <svg viewBox="0 0 100 100" className="hair-icon">
          {/* Female head outline */}
          <circle cx="50" cy="35" r="25" fill="white" stroke="white" strokeWidth="2"/>
          {/* Long hair strands */}
          <path d="M25 30 Q20 40, 25 50 Q30 60, 25 70" 
                stroke="#8B1538" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M30 25 Q25 35, 30 45 Q35 55, 30 65" 
                stroke="#8B1538" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M70 25 Q75 35, 70 45 Q65 55, 70 65" 
                stroke="#8B1538" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M75 30 Q80 40, 75 50 Q70 60, 75 70" 
                stroke="#8B1538" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          {/* Top hair */}
          <path d="M35 15 Q40 10, 45 15 M50 12 Q55 7, 60 12 M60 15 Q65 10, 70 15" 
                stroke="#8B1538" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          {/* Body indication */}
          <path d="M35 60 Q50 55, 65 60 Q70 70, 65 80 Q50 85, 35 80 Q30 70, 35 60 Z" 
                fill="white" stroke="white" strokeWidth="1"/>
        </svg>
      )
    };
    
    return icons[variant] || icons.male;
  };

  const handleReadMore = (servicePath: string) => {
    window.location.href = `/diseases/hair-care/${servicePath}`;
  };

  return (
    <div>
      <style>
        {`
          :root {
            --page-bg: #f8f9fa;
            --ring-color: #8B1538;
            --title-maroon: #8B1538;
            --light-maroon: #8B1538;
            --ring-w: 12px;
            --outside-gap: 18px;
            --bottom-hide: 66px;
            --outer-rad: 40px;
            --card-rad: 28px;
            --shadow: 0 18px 28px rgba(0,0,0,.08);
            --red: #8B1538;
          }

          body {
            background: var(--page-bg);
          }

          /* Hero Header Section */
          .hero-header {
            background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),  url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
            background-size: cover;
            background-position: center;
            background-position: center;
            background-repeat: no-repeat;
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


          .hair-care-section {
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
            max-width: 800px;
            margin: 0 auto 32px;
          }

          .back-btn {
            background: var(--title-maroon);
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            margin-bottom: 24px;
          }

          .back-btn:hover {
            background: var(--light-maroon);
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

          .treatments-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 32px;
            justify-items: center;
          }

          .grid-tile {
            padding: 12px 8px 36px;
            background: transparent;
            border-radius: 32px;
            width: 100%;
            max-width: 320px;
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
            min-height: 400px;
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
            font-size: 38px;
            box-shadow: 0 8px 14px rgba(139, 21, 56, 0.3);
          }

          .hair-icon {
            width: 50px;
            height: 50px;
            fill: white;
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
            color: var(--red);
            font-weight: 700;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
          }

          .read-more:hover {
            color: #6B1127;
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
            background: #f4f4f4;
            border-radius: 8px;
            border: 1px solid #e5e5e5;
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » Hair Care
            </nav>
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Hair Care
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for hair fall using naturally derived remedies and personalized care.
            </motion.p>
            <motion.div 
              className="hero-highlight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              100% Natural Treatment | Root Cause Solution | Personalized Care
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="hair-care-section">
        <div className="page-header">
          <h2>Hair Care Treatments</h2>
          <p>
            homoeopathic treatment for hair fall promotes the use of naturally driven herbal remedies and understands the importance of treating each patient differently. We aim to cure the root cause of hair fall rather than just relieve the symptoms, providing treatment that fixes the patient from within.
          </p>
        </div>

        <div className="main-content">
          <div className="treatments-section">
            <div className="treatments-grid">
              {hairCareServices.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="grid-tile"
                >
                  <div className="ring-wrap">
                    <article className="card">
                      <div className="icon-circle">
                        <HairIcon variant={service.icon} />
                      </div>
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
                  Natural and safe treatment
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  No side effects
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Treats root cause
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Personalized treatment plans
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Long-lasting results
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
                  <span className="stat-number">95%</span>
                  <div className="stat-label">Success Rate</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">10K+</span>
                  <div className="stat-label">Patients Treated</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">15+</span>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <div className="stat-label">Side Effects</div>
                </div>
              </div>
            </div>

            <div className="info-card">
              <h3>
                <Clock size={20} />
                Common Causes
              </h3>
              <ul className="info-list">
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Hormonal imbalance
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Genetic factors
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Stress and lifestyle
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Poor nutrition
                </li>
                <li>
                  <CheckCircle size={16} className="check-icon" />
                  Chemical treatments
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HairCarePage;