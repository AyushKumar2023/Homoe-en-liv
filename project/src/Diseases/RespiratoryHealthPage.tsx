import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface RespiratoryService {
  id: string;
  title: string;
  icon: string;
  description: string;
  path: string;
}

const respiratoryServices: RespiratoryService[] = [
  { 
    id: "asthma", 
    title: "Asthma", 
    icon: "asthma", 
    description: "Asthma is a long-term disorder of the lungs that makes it hard for you to breathe easily. It occurs when your airways become swollen and inflamed, producing excess mucus that leads to wheezing and breathlessness. Our homoeopathic treatment focuses on reducing mucus over-secretion from the bronchi.",
    path: "asthma"
  },
  { 
    id: "bronchitis", 
    title: "Bronchitis", 
    icon: "bronchitis", 
    description: "Bronchitis is a respiratory disease affecting the bigger airways called bronchi. Inflammation in the inner lining obstructs air flow, causing swelling and narrowing of bronchial airways. Our treatment addresses both acute and chronic bronchitis with personalized homoeopathic care.",
    path: "bronchitis"
  },
  { 
    id: "chronic-cough", 
    title: "Chronic Cough", 
    icon: "cough", 
    description: "A cough that lasts for two months or longer, often accompanied by excess mucus, shortness of breath, and throat irritation. It may be caused by GERD, asthma, or other respiratory conditions. Our homoeopathic approach targets the root cause for lasting relief.",
    path: "chronic-cough"
  },
  { 
    id: "pneumonia", 
    title: "Pneumonia", 
    icon: "pneumonia", 
    description: "Pneumonia is an illness affecting one or both lungs, causing fluid or pus buildup in the alveoli. It can be caused by bacterial, viral, or fungal infections. Our homoeopathic treatment provides a comprehensive approach to healing without adverse side effects.",
    path: "pneumonia"
  },
  { 
    id: "pulmonary-fibrosis", 
    title: "Pulmonary Fibrosis", 
    icon: "fibrosis", 
    description: "A chronic lung disease where lung tissues become damaged or thickened, preventing proper lung function. The scarring can result from various factors and may cause breathlessness. Our holistic homoeopathic approach counters underlying causes for effective treatment.",
    path: "pulmonary-fibrosis"
  }
];

const RespiratoryHealthPage: React.FC = () => {
  const RespiratoryIcon = ({ variant }: { variant: string }) => {
    const icons: { [key: string]: JSX.Element } = {
      asthma: (
        <svg viewBox="0 0 100 100" className="respiratory-icon">
          {/* Simple lungs outline */}
          <path d="M25 30 C20 30, 15 35, 15 45 L15 65 C15 75, 20 80, 30 80 L40 80 C45 75, 50 70, 50 60 L50 40 C50 35, 45 30, 40 30 L25 30 Z" 
                fill="white" stroke="white" strokeWidth="2"/>
          <path d="M75 30 C80 30, 85 35, 85 45 L85 65 C85 75, 80 80, 70 80 L60 80 C55 75, 50 70, 50 60 L50 40 C50 35, 55 30, 60 30 L75 30 Z" 
                fill="white" stroke="white" strokeWidth="2"/>
          {/* Airway */}
          <rect x="47" y="20" width="6" height="20" fill="white"/>
          {/* Simple inflammation marks */}
          <circle cx="30" cy="50" r="3" fill="#8B1538"/>
          <circle cx="70" cy="50" r="3" fill="#8B1538"/>
        </svg>
      ),
      bronchitis: (
        <svg viewBox="0 0 100 100" className="respiratory-icon">
          {/* Simple lungs */}
          <ellipse cx="35" cy="55" rx="15" ry="25" fill="white" stroke="white" strokeWidth="2"/>
          <ellipse cx="65" cy="55" rx="15" ry="25" fill="white" stroke="white" strokeWidth="2"/>
          {/* Airway */}
          <rect x="47" y="20" width="6" height="25" fill="white"/>
          {/* Bronchial tubes */}
          <line x1="50" y1="35" x2="35" y2="45" stroke="#8B1538" strokeWidth="3"/>
          <line x1="50" y1="35" x2="65" y2="45" stroke="#8B1538" strokeWidth="3"/>
          <circle cx="35" cy="45" r="2" fill="#8B1538"/>
          <circle cx="65" cy="45" r="2" fill="#8B1538"/>
        </svg>
      ),
      cough: (
        <svg viewBox="0 0 100 100" className="respiratory-icon">
          {/* Throat/mouth */}
          <ellipse cx="50" cy="25" rx="12" ry="8" fill="white" stroke="white" strokeWidth="2"/>
          {/* Simple lungs */}
          <ellipse cx="35" cy="60" rx="12" ry="20" fill="white" stroke="white" strokeWidth="2"/>
          <ellipse cx="65" cy="60" rx="12" ry="20" fill="white" stroke="white" strokeWidth="2"/>
          {/* Airway */}
          <line x1="50" y1="33" x2="50" y2="45" stroke="white" strokeWidth="4"/>
          {/* Cough waves */}
          <path d="M25 20 Q30 15, 35 20" stroke="#8B1538" strokeWidth="2" fill="none"/>
          <path d="M20 25 Q25 20, 30 25" stroke="#8B1538" strokeWidth="2" fill="none"/>
        </svg>
      ),
      pneumonia: (
        <svg viewBox="0 0 100 100" className="respiratory-icon">
          {/* Lungs with fluid */}
          <ellipse cx="35" cy="55" rx="15" ry="25" fill="white" stroke="white" strokeWidth="2"/>
          <ellipse cx="65" cy="55" rx="15" ry="25" fill="white" stroke="white" strokeWidth="2"/>
          {/* Fluid areas - simple shapes */}
          <ellipse cx="35" cy="65" rx="8" ry="12" fill="#8B1538" opacity="0.6"/>
          <ellipse cx="65" cy="65" rx="8" ry="12" fill="#8B1538" opacity="0.6"/>
          {/* Airway */}
          <rect x="47" y="20" width="6" height="25" fill="white"/>
          {/* Simple dots for infection */}
          <circle cx="30" cy="45" r="2" fill="#8B1538"/>
          <circle cx="70" cy="45" r="2" fill="#8B1538"/>
        </svg>
      ),
      fibrosis: (
        <svg viewBox="0 0 100 100" className="respiratory-icon">
          {/* Basic lungs */}
          <ellipse cx="35" cy="55" rx="15" ry="25" fill="white" stroke="white" strokeWidth="2"/>
          <ellipse cx="65" cy="55" rx="15" ry="25" fill="white" stroke="white" strokeWidth="2"/>
          {/* Airway */}
          <rect x="47" y="20" width="6" height="25" fill="white"/>
          {/* Scarring - simple lines */}
          <line x1="25" y1="45" x2="45" y2="45" stroke="#8B1538" strokeWidth="2"/>
          <line x1="25" y1="55" x2="45" y2="55" stroke="#8B1538" strokeWidth="2"/>
          <line x1="55" y1="45" x2="75" y2="45" stroke="#8B1538" strokeWidth="2"/>
          <line x1="55" y1="55" x2="75" y2="55" stroke="#8B1538" strokeWidth="2"/>
        </svg>
      )
    };
    
    return icons[variant] || icons.asthma;
  };

  const handleReadMore = (servicePath: string) => {
    window.location.href = `/diseases/respiratory-health/${servicePath}`;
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
            background:  linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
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

          .respiratory-section {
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

          /* Disease Cards Grid - Same as Main Page */
          .disease-grid {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            row-gap: 80px;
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
            min-height: 380px;
            padding: 34px 26px 26px;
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
            font-size: 38px;
            box-shadow: 0 8px 14px rgba(139, 21, 56, 0.3);
          }

          .respiratory-icon {
            width: 50px;
            height: 50px;
            fill: white;
          }

          .title {
            font-size: 22px;
            font-weight: 800;
            color: #111827;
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

          /* Stats & Info Section - Professional Clean Design */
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

          /* Professional Stats Grid */
          .professional-stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 1px;
            background: #e5e7eb;
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 60px;
          }

          .stat-box {
            background: white;
            padding: 48px 32px;
            text-align: center;
            transition: all 0.3s ease;
            position: relative;
          }

          .stat-box::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: #8B1538;
            transform: scaleX(0);
            transition: transform 0.3s ease;
          }

          .stat-box:hover {
            background: #f9fafb;
          }

          .stat-box:hover::before {
            transform: scaleX(1);
          }

          .stat-box .stat-number {
            font-size: 3rem;
            font-weight: 700;
            color: #111827;
            margin-bottom: 8px;
            line-height: 1;
          }

          .stat-box .stat-label {
            font-size: 0.875rem;
            color: #6b7280;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          /* Why Choose Section - Clean Professional */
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
              gap: 25px;
              row-gap: 60px;
            }

            .professional-stats-grid {
              grid-template-columns: repeat(2, 1fr);
            }

            .feature-grid {
              grid-template-columns: 1fr;
              gap: 16px;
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
              gap: 30px;
              row-gap: 60px;
            }
            
            .grid-tile {
              max-width: 100%;
            }

            .stats-info-section {
              padding: 60px 0;
            }

            .professional-stats-grid {
              grid-template-columns: repeat(2, 1fr);
            }

            .stat-box {
              padding: 32px 24px;
            }

            .stat-box .stat-number {
              font-size: 2.5rem;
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
          }
        `}
      </style>

      {/* Hero Header */}
      <section className="hero-header">
        <div className="hero-content">
          <div className="hero-text">
            <nav className="breadcrumb">
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » Respiratory Health
            </nav>
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Respiratory Health
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for respiratory conditions affecting the lungs and airways with natural, safe remedies.
            </motion.p>
            <motion.div 
              className="hero-highlight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Natural Healing | No Side Effects | Long-lasting Relief
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="respiratory-section">
        <div className="page-header">
          <h2>Respiratory Health Treatments</h2>
          <p>
            Respiratory diseases typically affect the respiratory system of the human body, creating both physical and psychological difficulties. Our homoeopathic treatments focus on providing safe, natural, and long-lasting relief for asthma, bronchitis, chronic cough, pneumonia, pulmonary fibrosis, and other severe respiratory illnesses.
          </p>
        </div>

        <div className="main-content">
          <div className="treatments-section">
            <div className="disease-grid">
              {respiratoryServices.map((service, i) => (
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
                        <RespiratoryIcon variant={service.icon} />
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
        </div>

        {/* Professional Stats & Info Section */}
        <div className="stats-info-section">
          <div className="stats-info-container">
           
            {/* Why Choose Us - Clean Version */}
            <div className="why-choose-wrapper">
              <div className="why-choose-content">
                <h3>Trusted Respiratory Care Specialists</h3>
                <p>We provide comprehensive homoeopathic treatment for respiratory conditions using proven natural methods that address root causes rather than just symptoms.</p>
                
                <div className="feature-grid">
                  <div className="feature-item">
                    <div className="feature-title">Expert Diagnosis</div>
                    <div className="feature-desc">Thorough evaluation and personalized treatment plans based on individual patient needs</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Natural Medicine</div>
                    <div className="feature-desc">100% natural homoeopathic remedies with no side effects or chemical dependencies</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Proven Results</div>
                    <div className="feature-desc">High success rate with long-lasting relief for chronic respiratory conditions</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-title">Ongoing Support</div>
                    <div className="feature-desc">Continuous monitoring and adjustment of treatment for optimal patient outcomes</div>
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

export default RespiratoryHealthPage;