import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface DiseaseCategory {
  id: string;
  title: string;
  image: string;
  description: string;
  path: string;
}

const diseaseCategories: DiseaseCategory[] = [
  {
    id: "hair-care",
    title: "Hair Care",
    image: "",
    description:
      "While several people suffer from hair fall, the cause of baldness can be different in each and every individual. This is so, as there lies a variance of lifestyle habits, pre-medical history, body compositions, hormonal imbalance, and genetic transmission among the people suffering from the disorder.",
    path: "hair-care",
  },
  {
    id: "respiratory-health",
    title: "Respiratory Health",
    image: "",
    description:
      "Respiratory diseases generally affect the human respiratory system and lungs, creating both physical and psychological difficulties. Treat asthma, chronic cough, bronchitis, pneumonia, pulmonary fibrosis, or other severe respiratory illnesses effectively with homoeopathic medicines that focus on providing safe, natural, and long-lasting relief.",
    path: "respiratory-health",
  },
  {
    id: "skin-care",
    title: "Skin Care",
    image: "",
    description:
      "In skin diseases, most patients depend on homoeopathy for reliable, long-term treatment. Its primary goal is to control excess histamine release, which is often the main cause of stubborn skin conditions. Treat acne, psoriasis, urticaria, and other chronic skin concerns naturally with advanced,and effective homoeopathic treatment.",
    path: "skin-care",
  },
  {
    id: "urinary-kidney-health",
    title: "Urinary & Kidney Health",
    image: "",
    description:
      "Kidney failure is a condition when your kidneys lose its ability to function to filter waste from your blood. Kidneys are a pair of organs responsible for filtering your blood and removing toxins from your body. Comprehensive treatment for kidney stones, chronic kidney disease, UTI and more.",
    path: "urinary-kidney-health",
  },
  {
    id: "womens-health",
    title: "Women's Health",
    image: "",
    description:
      " From hormonal imbalance and menstrual irregularities to complex reproductive system problems. Receive homoeopathic care for infertility, PCOS, irregular periods, menopause-related issues, and other gynecological concerns, with treatment that provides safe, natural, and long-lasting improvement without harmful side effects.",
    path: "womens-health",
  },
  {
    id: "Gastro-health",
    title: "Gastro Health",
    image: "",
    description:
     "The Gastro is a vital, multifunctional organ that efficiently breaks down food, absorbs nutrients, cleanses the body, and synthesizes essential proteins. It continuously detoxifies the body by breaking down harmful, accumulated, and complex substances into smaller, manageable byproducts, supporting overall health and metabolic balance.",
    path: "Gastro-health",
  },
  {
    id: "male-infertility",
    title: "Male Infertility",
    image: "",
    description:
      " It is a significant problem that any man can face in life; it's not a disease. It is the result of some hormonal imbalance due to an unhealthy lifestyle. In this disorder.",
    path: "male-infertility",
  },
  {
    id: "paralysis",
    title: "Paralysis",
    image: "",
    description:
      " It can occur for many reasons. These symptoms may develop as a result of trauma or accidents, as well as congenital disabilities.",
    path: "paralysis",
  },
  {
    id: "diabetes",
    title: "Diabetes",
    image: "",
    description:
      " Thousands of diabetic patients have received treatment at Our clinic. which provides care to patients with Type 1 and Type 2 diabetes who have had the disease for more than five years.",
    path: "diabetes",
  },
  {
    id: "migraine",
    title: "Migraine",
    image: "",
    description:
      " Migraine shows very minimal signs in the beginning. It starts from some primary symptoms like irritation, nervousness, and headaches.",
    path: "migraine",
  },
  {
    id: "piles",
    title: "Piles",
    image: "",
    description:
      " Round discolored and small lumps around and inside your anus are called piles, also termed Hemorrhoids in scientific language.",
    path: "piles",
  },
  {
    id: "rheumatoid-arthritis",
    title: "Rheumatoid Arthritis",
    image: "",
    description:
      " Rheumatoid arthritis (RA) is a chronic ailment that can silently cause damage to our joints. Unlike osteoarthritis, which is caused by joint wear and tear",
    path: "rheumatoid-arthritis",
  },
  {
    id: "varicose-veins",
    title: "Varicose Veins",
    image: "",
    description:
      " Varicose veins are dilated, tortuous, and elongated superficial veins, occurring particularly on the legs. Varicose veins can be defined as any vein in the body that becomes twisted, stretched out, or loses elasticity",
    path: "varicose-veins",
  },
  {
    id: "parkinson-disease",
    title: "Parkinson's Disease",
    image: "",
    description:
      " Parkinson's disease can be simply understood as a progressive movement disorder of the nervous system. The nervous system consists of connective tissues known as nerve cells. They are responsible for regulating multiple bodily functions",
    path: "parkinson-disease",
  },
  {
    id: "irritable-bowel-syndrome",
    title: "Irritable Bowel Syndrome",
    image: "",
    description:
      " The widespread ailment known as irritable bowel syndrome (IBS) is characterised by discomfort in the abdomen accompanied by irregular bowel movements.",
    path: "irritable-bowel-syndrome",
  },
  {
    id: "heart-disease",
    title: "Heart Disease",
    image: "",
    description:
      " Heart disease refers to a variety of problems affecting the heart. It's also known as cardiovascular disease (CVD). Heart disease includes coronary artery disease and other blood vessel diseases.",
    path: "heart-disease",
  },
];

const DiseasesPage: React.FC = () => {
  const MedicalIcon = ({ variant = 1 }: { variant?: number }) => {
    const icons: { [key: number]: JSX.Element } = {
      // Hair Care
      1: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <circle
            cx="50"
            cy="30"
            r="25"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M30 50 Q20 60, 25 70 Q30 80, 40 75 Q50 70, 50 65"
            fill="white"
          />
          <path
            d="M50 50 Q45 60, 50 70 Q55 80, 60 75 Q65 70, 65 65"
            fill="white"
          />
          <path
            d="M70 50 Q80 60, 75 70 Q70 80, 60 75 Q50 70, 50 65"
            fill="white"
          />
          <path
            d="M35 25 Q40 20, 45 25 M50 20 Q55 15, 60 20 M55 25 Q60 20, 65 25"
            stroke="#8B1538"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      ),
      // Respiratory Health - Lungs
      2: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <path
            d="M35 25 Q25 25, 20 35 Q15 45, 20 55 Q25 70, 35 75 Q40 70, 45 60 Q50 55, 50 45 Q50 35, 45 30 Q40 25, 35 25 Z"
            fill="white"
            stroke="white"
            strokeWidth="1"
          />
          <path
            d="M65 25 Q75 25, 80 35 Q85 45, 80 55 Q75 70, 65 75 Q60 70, 55 60 Q50 55, 50 45 Q50 35, 55 30 Q60 25, 65 25 Z"
            fill="white"
            stroke="white"
            strokeWidth="1"
          />
          <path d="M45 30 L55 30" stroke="#8B1538" strokeWidth="3" />
          <circle cx="30" cy="40" r="2" fill="#8B1538" />
          <circle cx="70" cy="40" r="2" fill="#8B1538" />
          <circle cx="35" cy="55" r="1.5" fill="#8B1538" />
          <circle cx="65" cy="55" r="1.5" fill="#8B1538" />
        </svg>
      ),
      // Skin Care
      3: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <ellipse
            cx="50"
            cy="50"
            rx="30"
            ry="35"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M35 35 Q40 30, 45 35 Q50 40, 55 35 Q60 30, 65 35"
            stroke="#8B1538"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M30 50 Q35 45, 40 50 Q45 55, 50 50 Q55 45, 60 50 Q65 55, 70 50"
            stroke="#8B1538"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="40" cy="60" r="1.5" fill="#8B1538" />
          <circle cx="60" cy="60" r="1.5" fill="#8B1538" />
          <circle cx="50" cy="70" r="1" fill="#8B1538" />
        </svg>
      ),
      // Urinary & Kidney Health
      4: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <path
            d="M30 25 C25 25, 20 30, 20 40 L20 60 C20 70, 25 75, 35 75 L50 75 C60 75, 70 70, 70 55 L70 45 C70 35, 60 25, 50 25 L45 25 C40 25, 35 22, 30 25 Z"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M75 35 C80 35, 85 40, 85 50 C85 60, 80 65, 75 65 L65 65 C60 65, 55 60, 55 50 C55 40, 60 35, 65 35 C68 35, 72 35, 75 35 Z"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="35" cy="45" r="2" fill="#8B1538" />
          <circle cx="50" cy="55" r="1.5" fill="#8B1538" />
          <circle cx="65" cy="50" r="2" fill="#8B1538" />
        </svg>
      ),
      // Women's Health
      5: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <circle
            cx="50"
            cy="35"
            r="15"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M35 50 Q50 45, 65 50 Q70 60, 65 70 Q50 75, 35 70 Q30 60, 35 50 Z"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="45" cy="30" r="2" fill="#8B1538" />
          <circle cx="55" cy="30" r="2" fill="#8B1538" />
          <path
            d="M45 40 Q50 45, 55 40"
            stroke="#8B1538"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="42" cy="60" r="1.5" fill="#8B1538" />
          <circle cx="58" cy="60" r="1.5" fill="#8B1538" />
        </svg>
      ),
      // Gastro Health)
      6: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <path
            d="M20 50 Q30 25, 55 30 Q80 35, 78 55 Q75 80, 50 75 Q25 70, 20 50 Z"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M40 45 Q55 50, 65 55"
            stroke="#8B1538"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="55" cy="52" r="2" fill="#8B1538" />
        </svg>
      ),
      7: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <circle
            cx="40"
            cy="40"
            r="18"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <line
            x1="52"
            y1="28"
            x2="65"
            y2="15"
            stroke="white"
            strokeWidth="3"
          />
          <line
            x1="60"
            y1="15"
            x2="65"
            y2="15"
            stroke="white"
            strokeWidth="3"
          />
          <line
            x1="65"
            y1="15"
            x2="65"
            y2="20"
            stroke="white"
            strokeWidth="3"
          />
          <circle cx="32" cy="55" r="2" fill="#8B1538" />
          <path
            d="M32 57 Q34 60, 36 63"
            stroke="#8B1538"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="48" cy="55" r="2" fill="#8B1538" />
          <path
            d="M48 57 Q50 60, 52 63"
            stroke="#8B1538"
            strokeWidth="1.5"
            fill="none"
          />
          <line
            x1="46"
            y1="53"
            x2="50"
            y2="57"
            stroke="#8B1538"
            strokeWidth="2"
          />
        </svg>
      ),
      8: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <circle
            cx="50"
            cy="30"
            r="15"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path d="M50 45 L50 80" stroke="white" strokeWidth="4" />
          <path d="M50 50 L30 70" stroke="#8B1538" strokeWidth="3" />
          <path d="M50 50 L70 70" stroke="white" strokeWidth="3" />
          <path d="M50 80 L35 90" stroke="#8B1538" strokeWidth="3" />
          <path d="M50 80 L65 90" stroke="white" strokeWidth="3" />
        </svg>
      ),
      9: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M50 25 Q55 35, 50 45 Q45 55, 50 65"
            stroke="#8B1538"
            strokeWidth="3"
            fill="none"
          />
          <circle cx="50" cy="45" r="3" fill="#8B1538" />
        </svg>
      ),
      10: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <circle
            cx="50"
            cy="35"
            r="15"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path d="M50 50 L50 80" stroke="white" strokeWidth="3" />
          <line
            x1="45"
            y1="20"
            x2="35"
            y2="10"
            stroke="#8B1538"
            strokeWidth="3"
          />
          <line
            x1="55"
            y1="20"
            x2="65"
            y2="10"
            stroke="#8B1538"
            strokeWidth="3"
          />
          <line
            x1="40"
            y1="25"
            x2="30"
            y2="18"
            stroke="#8B1538"
            strokeWidth="2"
          />
        </svg>
      ),
      11: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <ellipse
            cx="50"
            cy="50"
            rx="20"
            ry="25"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="45" cy="55" r="3" fill="#8B1538" />
          <circle cx="55" cy="60" r="3" fill="#8B1538" />
        </svg>
      ),
      12: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <path d="M40 20 L40 80" stroke="white" strokeWidth="4" />
          <path d="M60 20 L60 80" stroke="white" strokeWidth="4" />
          <circle cx="40" cy="50" r="4" fill="#8B1538" />
          <circle cx="60" cy="60" r="4" fill="#8B1538" />
        </svg>
      ),
      13: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <path
            d="M45 20 Q40 40, 50 60 Q60 80, 55 90"
            stroke="#8B1538"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M55 20 Q50 40, 60 60 Q70 80, 65 90"
            stroke="white"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      ),
      14: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <circle
            cx="50"
            cy="30"
            r="12"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path d="M50 42 L50 80" stroke="white" strokeWidth="3" />
          <path d="M50 55 L35 70" stroke="#8B1538" strokeWidth="3" />
          <path d="M50 55 L65 70" stroke="#8B1538" strokeWidth="3" />
          <path d="M50 80 Q48 85, 52 90" stroke="#8B1538" strokeWidth="2" />
        </svg>
      ),
      15: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <path
            d="M40 30 Q60 30, 60 50 Q60 70, 40 70"
            stroke="white"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M45 40 Q55 45, 45 55 Q35 65, 55 70"
            stroke="#8B1538"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      ),
      16: (
        <svg viewBox="0 0 100 100" className="medical-icon">
          <path
            d="M50 70 L30 50 Q30 30, 50 30 Q70 30, 70 50 L50 70 Z"
            fill="white"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M35 50 Q45 55, 50 50 Q55 45, 65 50"
            stroke="#8B1538"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="50" cy="50" r="2" fill="#8B1538" />
        </svg>
      ),
    };

    return icons[variant] || icons[1];
  };

  const handleReadMore = (categoryPath: string) => {
    window.location.href = `/diseases/${categoryPath}`;
  };

  return (
    <div>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            background: #f8f9fa;
          }

          /* Hero Section - Reduced Size */
          .hero-section {
            background:linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
             url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
            background-size: cover;
            background-position: center;
            color: white;
            padding: 40px 0;
            width: 100%;
            min-height: 50vh;
            position: relative;
            text-align: left;
          }
           
          .hero-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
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
            color: #8B1538;
            text-decoration: none;
          }

          .breadcrumb a:hover {
            text-decoration: underline;
          }

          .hero-title {
            font-size: 3rem;
            font-weight: 900;
            margin-bottom: 15px;
            line-height: 1.1;
            color: white;
          }

          .hero-description {
            font-size: 1.1rem;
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


          /* Main Content Section */
          .disease-section {
            padding: 80px 0;
            background: #f8f9fa;
          }

          .intro-section {
            max-width: 1200px;
            margin: 0 auto 60px;
            padding: 0 20px;
            text-align: center;
          }

          .intro-title {
            font-size: 2.5rem;
            font-weight: 700;
            color: #8B1538;
            margin-bottom: 20px;
          }

          .intro-text {
            font-size: 1.1rem;
            line-height: 1.8;
            color: #374151;
            max-width: 900px;
            margin: 0 auto;
          }

          /* Disease Cards Grid - Updated with Icons */
          .disease-grid {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 40px;
            row-gap: 80px;
            justify-items: center;
          }

          .grid-tile {
            width: 100%;
            max-width: 320px;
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
            min-height: 460px;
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

          .icon-container {
            width: 120px;
            height: 120px;
            margin-bottom: 22px;
            border-radius: 50%;
            background: #8B1538;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 14px rgba(139, 21, 56, 0.3);
            position: relative;
          }

          .medical-icon {
            width: 60px;
            height: 60px;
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
            color: #8B1538;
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

          /* Stats Section - Simple and Clean */
          .stats-section {
            max-width: 1200px;
            margin: 80px auto 0;
            padding: 60px 20px;
            text-align: center;
            background: white;
            border-radius: 0;
            box-shadow: none;
          }

          .stats-title {
            font-size: 2rem;
            font-weight: 700;
            color: #8B1538;
            margin-bottom: 40px;
          }

          .stats-grid {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 60px;
            flex-wrap: wrap;
            margin-bottom: 50px;
          }

          .stat-item {
            text-align: center;
            background: none;
            border: none;
            box-shadow: none;
            padding: 0;
            border-radius: 0;
            transition: none;
          }

          .stat-item:hover {
            transform: none;
          }

          .stat-number {
            font-size: 2.5rem;
            font-weight: 800;
            color: #8B1538;
            margin-bottom: 5px;
            display: block;
            line-height: 1;
          }

          .stat-label {
            font-size: 0.9rem;
            color: #6b7280;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .why-choose-section {
            background: #f8f9fa;
            padding: 60px 40px;
            border-radius: 0;
            margin-top: 60px;
          }

          .why-choose-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: #8B1538;
            margin-bottom: 25px;
            text-align: center;
          }

          .why-choose-text {
            font-size: 1rem;
            color: #374151;
            line-height: 1.7;
            text-align: center;
            max-width: 700px;
            margin: 0 auto;
          }

          @media (max-width: 768px) {
            .hero-title {
              font-size: 2.2rem;
            }
            
            .hero-description {
              font-size: 1rem;
            }
            
            .intro-title {
              font-size: 2rem;
            }
            
            .disease-grid {
              grid-template-columns: 1fr;
              gap: 30px;
              row-gap: 60px;
            }

            .icon-container {
              width: 100px;
              height: 100px;
            }

            .stats-grid {
              gap: 40px;
            }

            .stat-number {
              font-size: 2rem;
            }

            .stats-title {
              font-size: 1.6rem;
            }

            .why-choose-section {
              padding: 40px 20px;
            }

            .why-choose-title {
              font-size: 1.5rem;
            }
          }
        `}
      </style>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <nav className="breadcrumb">
              <a href="/">Home</a> » Diseases
            </nav>
            <motion.h1
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Diseases
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive homoeopathic treatment for various health conditions
              with natural healing solutions.
            </motion.p>
            <motion.div
              className="hero-highlight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              100% Natural Treatment | Experienced Doctors | Root Cause Solution
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="disease-section">
        <div className="intro-section">
          <motion.h2
            className="intro-title"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Specialized Treatment Areas
          </motion.h2>
          <motion.p
            className="intro-text"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            With a history of successfully recovering lakhs of patients from
            several chronic conditions, we have established ourselves as a
            one-stop solution for all your healthcare needs. Our experienced
            homoeopathic doctors and concerned physicians prioritize patient
            confidentiality while upholding the highest standards of medical
            ethics.
          </motion.p>
        </div>

        <div className="disease-grid">
          {diseaseCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="grid-tile"
            >
              <div className="ring-wrap">
                <article className="card">
                  <div className="icon-container">
                    <MedicalIcon variant={i + 1} />
                  </div>
                  <h3 className="title">{cat.title}</h3>
                  <p className="desc">{cat.description}</p>
                  <button
                    className="read-more"
                    onClick={() => handleReadMore(cat.path)}
                  >
                    <span>Read more</span>
                    <ArrowRight size={16} />
                  </button>
                </article>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Simple Stats Section */}
        <motion.div
          className="stats-section"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="stats-title">Our Track Record</h3>

          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">10K+</span>
              <div className="stat-label">Patients Treated</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <div className="stat-label">Natural Treatment</div>
            </div>
          </div>

          <div className="why-choose-section">
            <h4 className="why-choose-title">
              Why Choose homoeopathic Treatment?
            </h4>
            <p className="why-choose-text">
              Our holistic approach focuses on treating the individual as a
              whole, not just the symptoms. We believe in the body's natural
              ability to heal itself when given the right support through
              carefully selected homoeopathic remedies. Each treatment plan is
              personalized based on your unique constitution, medical history,
              and current health status.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default DiseasesPage;
