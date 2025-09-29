// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Search, ArrowRight, ChevronDown } from 'lucide-react';
// import { diseases, categories } from '../data/mockData';
// import { motion } from 'framer-motion';

// const DiseasesPage: React.FC = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('');
//   const [expandedDisease, setExpandedDisease] = useState<string | null>(null);

//   const filteredDiseases = diseases.filter(disease => {
//     const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          disease.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          disease.symptoms.some(symptom => symptom.toLowerCase().includes(searchTerm.toLowerCase()));
//     const matchesCategory = selectedCategory === '' || disease.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   const groupedDiseases = filteredDiseases.reduce((acc, disease) => {
//     if (!acc[disease.category]) {
//       acc[disease.category] = [];
//     }
//     acc[disease.category].push(disease);
//     return acc;
//   }, {} as Record<string, typeof diseases>);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-16">
//         <div className="container mx-auto px-4">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-center"
//           >
//             <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Diseases & Conditions</h1>
//             <p className="text-xl text-primary-100 max-w-3xl mx-auto">
//               Find natural homeopathic solutions for 20+ diseases and health conditions. 
//               Each condition is treated with carefully selected remedies for optimal healing.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       <div className="container mx-auto px-4 py-12">
//         {/* Search and Filter */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="mb-12"
//         >
//           {/* Search Bar */}
//           <div className="max-w-2xl mx-auto mb-8">
//             <div className="relative">
//               <input
//                 type="text"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 placeholder="Search diseases, symptoms, or conditions..."
//                 className="w-full pl-12 pr-6 py-4 border border-gray-300 rounded-full focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 text-lg"
//               />
//               <Search className="absolute left-4 top-4 w-6 h-6 text-gray-400" />
//             </div>
//           </div>

//           {/* Category Filter */}
//           <div className="flex flex-wrap justify-center gap-3">
//             <button
//               onClick={() => setSelectedCategory('')}
//               className={`px-6 py-2 rounded-full font-medium transition-colors ${
//                 selectedCategory === ''
//                   ? 'bg-primary-600 text-white'
//                   : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600'
//               }`}
//             >
//               All Categories
//             </button>
//             {categories.map((category) => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedCategory(category.id)}
//                 className={`px-6 py-2 rounded-full font-medium transition-colors ${
//                   selectedCategory === category.id
//                     ? 'bg-primary-600 text-white'
//                     : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600'
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </motion.div>

//         {/* Results Count */}
//         <div className="text-center mb-8">
//           <p className="text-gray-600">
//             Found <span className="font-semibold text-primary-600">{filteredDiseases.length}</span> conditions
//             {searchTerm && ` matching "${searchTerm}"`}
//           </p>
//         </div>

//         {/* Diseases by Category */}
//         <div className="space-y-12">
//           {Object.entries(groupedDiseases).map(([categoryId, categoryDiseases]) => {
//             const category = categories.find(cat => cat.id === categoryId);
//             if (!category) return null;

//             return (
//               <motion.section
//                 key={categoryId}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="bg-white rounded-3xl shadow-lg p-8"
//               >
//                 <div className="flex items-center space-x-4 mb-8">
//                   <img
//                     src={category.image}
//                     alt={category.name}
//                     className="w-16 h-16 rounded-full object-cover"
//                   />
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 font-heading">{category.name}</h2>
//                     <p className="text-gray-600">{categoryDiseases.length} conditions</p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {categoryDiseases.map((disease, index) => (
//                     <motion.div
//                       key={disease.id}
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: index * 0.1 }}
//                       className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-300"
//                     >
//                       <div className="flex items-start justify-between mb-4">
//                         <div className="flex-1">
//                           <h3 className="text-xl font-bold text-gray-900 mb-2">{disease.name}</h3>
//                           <p className="text-gray-600 mb-4">{disease.description}</p>
//                         </div>
//                         <button
//                           onClick={() => setExpandedDisease(
//                             expandedDisease === disease.id ? null : disease.id
//                           )}
//                           className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
//                         >
//                           <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
//                             expandedDisease === disease.id ? 'rotate-180' : ''
//                           }`} />
//                         </button>
//                       </div>

//                       {/* Expanded Content */}
//                       {expandedDisease === disease.id && (
//                         <motion.div
//                           initial={{ opacity: 0, height: 0 }}
//                           animate={{ opacity: 1, height: 'auto' }}
//                           exit={{ opacity: 0, height: 0 }}
//                           className="border-t border-gray-200 pt-4 mt-4"
//                         >
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                             <div>
//                               <h4 className="font-semibold text-gray-900 mb-2">Common Symptoms:</h4>
//                               <ul className="space-y-1">
//                                 {disease.symptoms.map((symptom, idx) => (
//                                   <li key={idx} className="text-sm text-gray-600 flex items-center space-x-2">
//                                     <div className="w-1.5 h-1.5 bg-primary-600 rounded-full" />
//                                     <span>{symptom}</span>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                             <div>
//                               <h4 className="font-semibold text-gray-900 mb-2">Common Remedies:</h4>
//                               <ul className="space-y-1">
//                                 {disease.commonRemedies.map((remedy, idx) => (
//                                   <li key={idx} className="text-sm text-gray-600 flex items-center space-x-2">
//                                     <div className="w-1.5 h-1.5 bg-success-600 rounded-full" />
//                                     <span>{remedy}</span>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           </div>
//                         </motion.div>
//                       )}

//                       <div className="flex items-center justify-between pt-4 border-t border-gray-200">
//                         <Link
//                           to={`/products?disease=${disease.id}`}
//                           className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1 transition-colors"
//                         >
//                           <span>View Remedies</span>
//                           <ArrowRight className="w-4 h-4" />
//                         </Link>
//                         <Link
//                           to="/consultation"
//                           className="bg-primary-600 text-white px-4 py-2 rounded-full hover:bg-primary-700 transition-colors text-sm font-medium"
//                         >
//                           Consult Doctor
//                         </Link>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               </motion.section>
//             );
//           })}
//         </div>

//         {/* No Results */}
//         {filteredDiseases.length === 0 && (
//           <div className="text-center py-16">
//             <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
//               <Search className="w-12 h-12 text-gray-400" />
//             </div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">No conditions found</h3>
//             <p className="text-gray-600 mb-6">
//               Try adjusting your search terms or browse different categories
//             </p>
//             <button
//               onClick={() => {
//                 setSearchTerm('');
//                 setSelectedCategory('');
//               }}
//               className="px-6 py-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
//             >
//               Clear Filters
//             </button>
//           </div>
//         )}

//         {/* Call to Action */}
//         <motion.section
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6 }}
//           className="mt-16 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 text-center text-white"
//         >
//           <h2 className="text-3xl font-bold mb-4 font-heading">Need Personalized Treatment?</h2>
//           <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
//             Every individual is unique. Book a consultation with our expert homeopathic doctors 
//             for personalized treatment plans tailored to your specific condition and constitution.
//           </p>
//           <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
//             <Link
//               to="/consultation"
//               className="bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2"
//             >
//               <span>Book Consultation</span>
//               <ArrowRight className="w-5 h-5" />
//             </Link>
//             <Link
//               to="/contact"
//               className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-colors"
//             >
//               Contact Us
//             </Link>
//           </div>
//         </motion.section>
//       </div>
//     </div>
//   );
// };

// export default DiseasesPage;




import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface DiseaseCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
}

const diseaseCategories: DiseaseCategory[] = [
  { 
    id: "hair-care", 
    title: "Hair Care", 
    icon: "💇", 
    description: "While several people suffer from hair fall, the cause of baldness can be different in each and every individual. This is so, as there lies a variance of lifestyle habits, pre-medical history, body compositions, hormonal imbalance, and genetic transmission among the people suffering from the disorder." 
  },
  { 
    id: "respiratory-health", 
    title: "Respiratory Health", 
    icon: "🫁", 
    description: "Respiratory diseases typically affect the respiratory system of the human body. These diseases can affect the life of patients physically or psychologically. Treat your asthma, bronchitis, chronic cough, pneumonia and pulmonary fibrosis with homeopathic medicines." 
  },
  { 
    id: "skin-care", 
    title: "Skin Care", 
    icon: "🧴", 
    description: "In Skin Diseases, most patients trust homeopathy for long-term treatment; its main aim is to cure the excess histamine releases, which is the primary root cause of skin diseases. Treat acne, lipoma, psoriasis, and urticaria naturally." 
  },
  { 
    id: "urinary-kidney-health", 
    title: "Urinary & Kidney Health", 
    icon: "🫘", 
    description: "Kidney failure is a condition when your kidneys lose its ability to function to filter waste from your blood. Kidneys are a pair of organs responsible for filtering your blood and removing toxins from your body. Comprehensive treatment for kidney stones, chronic kidney disease, UTI and more." 
  },
  { 
    id: "womens-health", 
    title: "Women's Health", 
    icon: "♀️", 
    description: "Discover expert advice on managing female health problems, from hormonal imbalances and menstrual disorders to reproductive health. Comprehensive homeopathic treatment for female infertility, PCOS/PCOD, irregular periods, and uterine fibroids." 
  }
];

const DiseasesPage: React.FC = () => {
  return (
    <div>
      <style>
        {`
          :root {
            --page-bg: #f8f9fa;
            --ring-color: #0b7e5f;
            --title-green: #0b6749;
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

          .disease-section {
            padding: 48px 0;
            background: var(--page-bg);
          }

          .intro-text {
            max-width: 1536px;
            margin: 0 auto 36px;
            padding: 0 16px;
            text-align: center;
          }

          .intro-text p {
            color: #6b7280;
            font-size: 16px;
            line-height: 1.7;
          }

          .disease-grid {
            max-width: 1536px;
            margin: 0 auto;
            padding: 0 16px;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 32px;
            row-gap: 80px;
            justify-items: center;
          }

          .grid-tile {
            padding: 12px 8px 36px;
            background: transparent;
            border-radius: 32px;
            margin-bottom: 40px;
            width: 100%;
            max-width: 400px;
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
            background: var(--title-green);
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 38px;
            box-shadow: 0 8px 14px rgba(0,0,0,.12);
          }

          .title {
            font-size: 22px;
            font-weight: 800;
            color: var(--title-green);
            margin-bottom: 14px;
          }

          .desc {
            color: #6b7280;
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
          }

          .read-more:hover {
            color: #b91c1c;
          }

          @media (max-width: 1200px) {
            .disease-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 24px;
              row-gap: 60px;
            }
          }

          @media (max-width: 768px) {
            .disease-grid {
              grid-template-columns: 1fr;
              gap: 20px;
              row-gap: 40px;
            }
          }
        `}
      </style>

      <section className="disease-section">
        <div className="intro-text">
          <p>
            Our experienced homeopathic doctors and concerned physicians prioritize patient confidentiality while upholding the highest standards of medical ethics. Proper guidance integrated with the appropriate diet works well to address the disease from the root cause using natural homeopathic remedies.
          </p>
        </div>

        <div className="disease-grid">
          {diseaseCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="grid-tile"
            >
              <div className="ring-wrap">
                <article className="card">
                  <div className="icon-circle">{cat.icon}</div>
                  <h3 className="title">{cat.title}</h3>
                  <p className="desc">{cat.description}</p>
                  <button className="read-more">
                    <span>Read more</span>
                    <ArrowRight size={16} />
                  </button>
                </article>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DiseasesPage;