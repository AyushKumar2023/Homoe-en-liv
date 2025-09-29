
// import React from "react";
// import { motion } from "framer-motion";
// import { Users, Award, Shield, Clock } from "lucide-react";

// const HairFallFemalePage: React.FC = () => {
//   return (
//     <div>
//       <style>{`
//         :root {
//           --primary-green: #22c55e;
//           --light-green: #34d399;
//           --green-50: #f0fdf4;
//           --green-100: #dcfce7;
//           --green-600: #22c55e;
//           --green-700: #16a34a;
//           --gray-50: #f9fafb;
//           --gray-100: #f3f4f6;
//           --gray-600: #4b5563;
//           --gray-700: #374151;
//           --gray-900: #111827;
//           --red-600: #dc2626;
//           --blue-600: #2563eb;
//         }

//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }

//         body {
//           font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
//           line-height: 1.6;
//           color: var(--gray-700);
//         }

//         .page-container {
//           min-height: 100vh;
//           background: linear-gradient(to bottom, var(--green-50) 0%, white 100%);
//         }

//         /* Header Section - Reduced Size */
//         .hero-header {
//           background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
//                       url('https://images.unsplash.com/photo-1676803704427-496b1de33baa?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
//           background-size: cover;
//           background-position: center;
//           color: white;
//           padding: 2rem 0;
//           position: relative;
//           overflow: hidden;
//         }

//         .hero-content {
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 0 2rem;
//           position: relative;
//           z-index: 2;
//         }

//         .breadcrumb {
//           font-size: 0.875rem;
//           margin-bottom: 0.75rem;
//           opacity: 0.9;
//         }

//         .breadcrumb a {
//           color: #fbbf24;
//           text-decoration: none;
//           transition: all 0.3s ease;
//         }

//         .breadcrumb a:hover {
//           color: white;
//           text-decoration: underline;
//         }

//         .hero-title {
//           font-size: 2.5rem;
//           font-weight: 800;
//           margin-bottom: 0.75rem;
//           line-height: 1.1;
//         }

//         .hero-subtitle {
//           font-size: 1.1rem;
//           font-weight: 600;
//           margin-bottom: 0.75rem;
//           color: var(--primary-green);
//         }

//         .hero-description {
//           font-size: 1rem;
//           line-height: 1.6;
//           margin-bottom: 0;
//           max-width: 700px;
//           opacity: 0.95;
//         }

//         /* Content Section */
//         .content-wrapper {
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 4rem 2rem;
//         }

//         .content-section {
//           margin-bottom: 4rem;
//         }

//         .section-header {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           margin-bottom: 2rem;
//         }

//         .section-icon {
//           width: 3rem;
//           height: 3rem;
//           background: var(--green-100);
//           border-radius: 0.75rem;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: var(--primary-green);
//         }

//         .section-title {
//           font-size: 2rem;
//           font-weight: 700;
//           color: var(--gray-900);
//         }

//         .section-text {
//           font-size: 1.1rem;
//           line-height: 1.8;
//           color: var(--gray-600);
//           margin-bottom: 1.5rem;
//         }

//         /* Causes Grid */
//         .causes-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 1rem;
//           margin-top: 2rem;
//         }

//         .cause-card {
//           background: white;
//           padding: 1.5rem;
//           border-radius: 1rem;
//           border-left: 4px solid var(--primary-green);
//           box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
//           transition: all 0.3s ease;
//         }

//         .cause-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
//           border-left-color: var(--green-700);
//         }

//         .cause-title {
//           font-weight: 600;
//           color: var(--gray-900);
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//         }

//         .cause-bullet {
//           width: 0.5rem;
//           height: 0.5rem;
//           background: var(--red-600);
//           border-radius: 50%;
//         }

//         /* Treatment Highlight */
//         .treatment-highlight {
//           background: linear-gradient(135deg, var(--green-50) 0%, var(--green-100) 100%);
//           border-radius: 1.5rem;
//           padding: 3rem;
//           margin: 3rem 0;
//           border: 1px solid var(--green-100);
//           position: relative;
//           overflow: hidden;
//         }

//         .treatment-highlight::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 4px;
//           background: linear-gradient(90deg, var(--primary-green) 0%, var(--light-green) 100%);
//         }

//         .treatment-title {
//           font-size: 2.25rem;
//           font-weight: 700;
//           color: var(--gray-900);
//           margin-bottom: 1.5rem;
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .treatment-text {
//           font-size: 1.1rem;
//           line-height: 1.8;
//           color: var(--gray-600);
//           margin-bottom: 1.5rem;
//         }

//         /* Benefits Section - Reduced Size */
//         .benefits-section {
//           background: linear-gradient(135deg, var(--primary-green) 0%, var(--green-700) 100%);
//           color: white;
//           padding: 1.5rem 0;
//           margin-top: 4rem;
//           position: relative;
//         }

//         .benefits-content {
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 0 2rem;
//         }

//         .benefits-header {
//           text-align: center;
//           margin-bottom: 1.5rem;
//         }

//         .benefits-title {
//           font-size: 1.6rem;
//           font-weight: 700;
//           margin-bottom: 0.5rem;
//         }

//         .benefits-subtitle {
//           font-size: 1rem;
//           opacity: 0.9;
//           line-height: 1.5;
//         }

//         .benefits-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//           gap: 1rem;
//           margin-top: 1.5rem;
//         }

//         .benefit-card {
//           background: rgba(255, 255, 255, 0.1);
//           border-radius: 0.75rem;
//           padding: 1rem;
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           transition: all 0.3s ease;
//         }

//         .benefit-card:hover {
//           background: rgba(255, 255, 255, 0.15);
//           transform: translateY(-2px);
//         }

//         .benefit-header {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           margin-bottom: 0.5rem;
//         }

//         .benefit-icon {
//           width: 2rem;
//           height: 2rem;
//           background: rgba(255, 255, 255, 0.2);
//           border-radius: 0.375rem;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .benefit-name {
//           font-size: 1rem;
//           font-weight: 600;
//         }

//         .benefit-desc {
//           font-size: 0.875rem;
//           line-height: 1.4;
//           opacity: 0.9;
//         }

//         /* Responsive Design */
//         @media (max-width: 768px) {
//           .hero-header {
//             padding: 1.5rem 0;
//           }

//           .hero-title {
//             font-size: 2rem;
//           }
          
//           .section-title {
//             font-size: 1.5rem;
//           }
          
//           .causes-grid {
//             grid-template-columns: 1fr;
//           }
          
//           .benefits-grid {
//             grid-template-columns: 1fr;
//             gap: 0.75rem;
//           }
          
//           .treatment-highlight {
//             padding: 2rem;
//           }

//           .benefits-section {
//             padding: 1rem 0;
//           }

//           .benefits-title {
//             font-size: 1.3rem;
//           }

//           .benefits-subtitle {
//             font-size: 0.9rem;
//           }

//           .benefit-card {
//             padding: 0.75rem;
//           }
//         }
//       `}</style>

//       <motion.div 
//         className="page-container"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6 }}
//       >
//         {/* Hero Header */}
//         <section className="hero-header">
//           <div className="hero-content">
//             <nav className="breadcrumb">
//               <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/hair-care">Hair Care</a> » Hair Fall in Women
//             </nav>
            
//             <motion.h1 
//               className="hero-title"
//               initial={{ y: 30, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 0.2 }}
//             >
//               Hair Fall in Women
//             </motion.h1>
            
//             <div className="hero-subtitle">Specialized homoeopathic Treatment for Women</div>
            
//             <p className="hero-description">
//               At Our clinic, we understand that female hair loss is unique and requires specialized care. Our comprehensive homoeopathic approach addresses the specific hormonal, nutritional, and lifestyle factors that contribute to hair loss in women.
//             </p>
//           </div>
//         </section>

//         {/* Content Wrapper */}
//         <div className="content-wrapper">
//           {/* Why homoeopathy Section */}
//           <motion.section 
//             className="content-section"
//             initial={{ y: 50, opacity: 0 }}
//             whileInView={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <div className="section-header">
//               <div className="section-icon">
//                 <Shield size={24} />
//               </div>
//               <h2 className="section-title">Why Choose homoeopathy for Female Hair Loss?</h2>
//             </div>
//             <p className="section-text">
//               Female hair loss often stems from complex interactions between hormones, genetics, lifestyle, and environmental factors. Unlike traditional treatments that may have side effects, homoeopathy offers a gentle, natural approach that works harmoniously with your body's healing mechanisms.
//             </p>
//             <p className="section-text">
//               Our individualized treatment plans consider your unique medical history, hormonal patterns, and lifestyle factors to address the root causes of hair loss while supporting your overall health and wellbeing.
//             </p>
//           </motion.section>

//           {/* Diagnosis Section */}
//           <motion.section 
//             className="content-section"
//             initial={{ y: 50, opacity: 0 }}
//             whileInView={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <div className="section-header">
//               <div className="section-icon">
//                 <Users size={24} />
//               </div>
//               <h2 className="section-title">Recognizing Excessive Hair Loss in Women</h2>
//             </div>
//             <p className="section-text">
//               While losing 50-100 hair strands daily is normal, women may notice increased hair loss during hormonal changes such as pregnancy, menopause, or menstrual irregularities. Pay attention to hair loss patterns, thinning at the crown, or widening of the hair part.
//             </p>
//             <p className="section-text">
//               A simple "pull test" can help assess hair loss: gently grasp a small section of hair and pull. If more than 2-3 strands come out easily, this may indicate excessive hair loss requiring professional evaluation and treatment.
//             </p>
//           </motion.section>

//           {/* Causes Section */}
//           <motion.section 
//             className="content-section"
//             initial={{ y: 50, opacity: 0 }}
//             whileInView={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <div className="section-header">
//               <div className="section-icon">
//                 <Clock size={24} />
//               </div>
//               <h2 className="section-title">Common Causes of Hair Loss in Women</h2>
//             </div>
//             <p className="section-text">
//               Female hair loss has unique triggers and patterns that differ from male hair loss. Understanding these specific causes helps in developing targeted treatment approaches:
//             </p>
            
//             <div className="causes-grid">
//               {[
//                 'Hormonal imbalances (PCOS, thyroid)',
//                 'Pregnancy and postpartum changes',
//                 'Menopause and perimenopause',
//                 'Chronic stress and anxiety',
//                 'Iron deficiency anemia',
//                 'Harsh chemical treatments',
//                 'Tight hairstyles (traction alopecia)',
//                 'Nutritional deficiencies',
//                 'Autoimmune conditions',
//                 'Certain medications'
//               ].map((cause, index) => (
//                 <motion.div 
//                   key={index}
//                   className="cause-card"
//                   initial={{ y: 20, opacity: 0 }}
//                   whileInView={{ y: 0, opacity: 1 }}
//                   transition={{ delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                 >
//                   <div className="cause-title">
//                     <span className="cause-bullet"></span>
//                     {cause}
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.section>

//           {/* Treatment Highlight */}
//           <motion.section 
//             className="treatment-highlight"
//             initial={{ y: 50, opacity: 0 }}
//             whileInView={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <h3 className="treatment-title">
//               <Award size={32} />
//               Our Specialized Women's Treatment Approach
//             </h3>
//             <p className="treatment-text">
//               Rather than resorting to invasive procedures or treatments with potential side effects, our homoeopathic approach focuses on restoring your body's natural balance. We address hormonal fluctuations, nutritional deficiencies, and stress factors that contribute to female hair loss.
//             </p>
//             <p className="treatment-text">
//               Our clinic's specialized treatment for women recognizes the unique challenges females face with hair loss. Our gentle, natural remedies work to strengthen hair follicles, balance hormones, and promote healthy hair growth from within, ensuring safe and lasting results.
//             </p>
//           </motion.section>
//         </div>

//         {/* Benefits Section */}
//         <section className="benefits-section">
//           <div className="benefits-content">
//             <div className="benefits-header">
//               <motion.h2 
//                 className="benefits-title"
//                 initial={{ y: 30, opacity: 0 }}
//                 whileInView={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.6 }}
//                 viewport={{ once: true }}
//               >
//                 Restore Your Confidence with Beautiful, Healthy Hair
//               </motion.h2>
//               <motion.p 
//                 className="benefits-subtitle"
//                 initial={{ y: 30, opacity: 0 }}
//                 whileInView={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 viewport={{ once: true }}
//               >
//                 Our specialized homoeopathic treatments have helped thousands of women regain not just their hair, but their confidence and self-esteem.
//               </motion.p>
//             </div>

//             <div className="benefits-grid">
//               {[
//                 {
//                   icon: <Shield size={20} />,
//                   title: "Hormone-Friendly Treatment",
//                   desc: "Safe for women during pregnancy, breastfeeding, and menopause with natural hormone balancing support."
//                 },
//                 {
//                   icon: <Clock size={20} />,
//                   title: "Gentle & Effective Results",
//                   desc: "Experience gradual, natural hair restoration without harsh chemicals or invasive procedures."
//                 },
//                 {
//                   icon: <Users size={20} />,
//                   title: "Personalized Women's Care",
//                   desc: "Treatment plans designed specifically for female physiology, lifestyle, and unique needs."
//                 },
//                 {
//                   icon: <Award size={20} />,
//                   title: "Holistic Wellness",
//                   desc: "Comprehensive care that improves not just hair health but overall wellbeing and vitality."
//                 }
//               ].map((benefit, index) => (
//                 <motion.div 
//                   key={index}
//                   className="benefit-card"
//                   initial={{ y: 30, opacity: 0 }}
//                   whileInView={{ y: 0, opacity: 1 }}
//                   transition={{ delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                 >
//                   <div className="benefit-header">
//                     <div className="benefit-icon">{benefit.icon}</div>
//                     <div className="benefit-name">{benefit.title}</div>
//                   </div>
//                   <div className="benefit-desc">{benefit.desc}</div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </section>
//       </motion.div>
//     </div>
//   );
// };

// export default HairFallFemalePage;



import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Shield, Clock } from "lucide-react";

const HairFallFemalePage: React.FC = () => {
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
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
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
          color: #f9fafb;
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

        /* Causes Grid */
        .causes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }

        .cause-card {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border-left: 4px solid var(--primary-maroon);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .cause-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          border-left-color: var(--maroon-700);
        }

        .cause-title {
          font-weight: 600;
          color: var(--gray-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .cause-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--red-600);
          border-radius: 50%;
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
          
          .causes-grid {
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
              <a href="/">Home</a> » <a href="/diseases">Diseases</a> » <a href="/diseases/hair-care">Hair Care</a> » Hair Fall in Women
            </nav>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hair Fall in Women
            </motion.h1>
            
            <div className="hero-subtitle">Specialized homoeopathic Treatment for Women</div>
            
            <p className="hero-description">
              At Our clinic, we understand that female hair loss is unique and requires specialized care. Our comprehensive homoeopathic approach addresses the specific hormonal, nutritional, and lifestyle factors that contribute to hair loss in women.
            </p>
          </div>
        </section>

        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Why homoeopathy Section */}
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
              <h2 className="section-title">Why Choose homoeopathy for Female Hair Loss?</h2>
            </div>
            <p className="section-text">
              Female hair loss often stems from complex interactions between hormones, genetics, lifestyle, and environmental factors. Unlike traditional treatments that may have side effects, homoeopathy offers a gentle, natural approach that works harmoniously with your body's healing mechanisms.
            </p>
            <p className="section-text">
              Our individualized treatment plans consider your unique medical history, hormonal patterns, and lifestyle factors to address the root causes of hair loss while supporting your overall health and wellbeing.
            </p>
          </motion.section>

          {/* Diagnosis Section */}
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
              <h2 className="section-title">Recognizing Excessive Hair Loss in Women</h2>
            </div>
            <p className="section-text">
              While losing 50-100 hair strands daily is normal, women may notice increased hair loss during hormonal changes such as pregnancy, menopause, or menstrual irregularities. Pay attention to hair loss patterns, thinning at the crown, or widening of the hair part.
            </p>
            <p className="section-text">
              A simple "pull test" can help assess hair loss: gently grasp a small section of hair and pull. If more than 2-3 strands come out easily, this may indicate excessive hair loss requiring professional evaluation and treatment.
            </p>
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
                <Clock size={24} />
              </div>
              <h2 className="section-title">Common Causes of Hair Loss in Women</h2>
            </div>
            <p className="section-text">
              Female hair loss has unique triggers and patterns that differ from male hair loss. Understanding these specific causes helps in developing targeted treatment approaches:
            </p>
            
            <div className="causes-grid">
              {[ 
                'Hormonal imbalances (PCOS, thyroid)',
                'Pregnancy and postpartum changes',
                'Menopause and perimenopause',
                'Chronic stress and anxiety',
                'Iron deficiency anemia',
                'Harsh chemical treatments',
                'Tight hairstyles (traction alopecia)',
                'Nutritional deficiencies',
                'Autoimmune conditions',
                'Certain medications'
              ].map((cause, index) => (
                <motion.div 
                  key={index}
                  className="cause-card"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="cause-title">
                    <span className="cause-bullet"></span>
                    {cause}
                  </div>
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
              Our Specialized Women's Treatment Approach
            </h3>
            <p className="treatment-text">
              Rather than resorting to invasive procedures or treatments with potential side effects, our homoeopathic approach focuses on restoring your body's natural balance. We address hormonal fluctuations, nutritional deficiencies, and stress factors that contribute to female hair loss.
            </p>
            <p className="treatment-text">
              Our clinic's specialized treatment for women recognizes the unique challenges females face with hair loss. Our gentle, natural remedies work to strengthen hair follicles, balance hormones, and promote healthy hair growth from within, ensuring safe and lasting results.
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
                Restore Your Confidence with Beautiful, Healthy Hair
              </motion.h2>
              <motion.p 
                className="benefits-subtitle"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Our specialized homoeopathic treatments have helped thousands of women regain not just their hair, but their confidence and self-esteem.
              </motion.p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: <Shield size={20} />,
                  title: "Hormone-Friendly Treatment",
                  desc: "Safe for women during pregnancy, breastfeeding, and menopause with natural hormone balancing support."
                },
                {
                  icon: <Clock size={20} />,
                  title: "Gentle & Effective Results",
                  desc: "Experience gradual, natural hair restoration without harsh chemicals or invasive procedures."
                },
                {
                  icon: <Users size={20} />,
                  title: "Personalized Women's Care",
                  desc: "Treatment plans designed specifically for female physiology, lifestyle, and unique needs."
                },
                {
                  icon: <Award size={20} />,
                  title: "Holistic Wellness",
                  desc: "Comprehensive care that improves not just hair health but overall wellbeing and vitality."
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

export default HairFallFemalePage;
