// import React from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { Calendar, User, Clock, ArrowLeft, Share2, Bookmark } from 'lucide-react';
// import FertilityWellnessPage from './FertilityWellnessPage';
// import PregnancyCarePage from './PregnancyCarePage';
// import ImmuneSystemBoostPage from './ImmuneSystemBoostPage';
// import SleepStressManagementPage from './SleepStressManagementPage';
// import HealthyHabitsPage from './HealthyHabitsPage';
// import HomeopathicPotentizationPage from './HomeopathicPotentizationPage';
// import ConstitutionalHomeopathyPage from './ConstitutionalHomeopathyPage';
// import ConstitutionalHomeopathyHolisticPage from './ConstitutionalHomeopathyHolisticPage';
// import MiasmsHomeopathyPage from './MiasmsHomeopathyPage';
// import SafeChildhoodRemediesPage from './SafeChildhoodRemediesPage';
// import BuildingImmunityChildrenPage from './BuildingImmunityChildrenPage';
// import ADHDHomeopathyPage from './ADHDHomeopathyPage';
// import StressAnxietyMenPage from './StressAnxietyMenPage';
// import CardiovascularHealthMenPage from './CardiovascularHealthMenPage';
// import MaleEnergyVitalityPage from './MaleEnergyVitalityPage';

// const BlogDetailPage: React.FC = () => {
//   const { slug } = useParams<{ slug: string }>();
//   const navigate = useNavigate();

//   // Your blog posts data (same as in BlogPage)
//   const blogPosts = [
//     {
//       id: 1,
//       slug: "constitutional-homeopathy-holistic-approach",
//       title: "Understanding Constitutional Homeopathy: A Holistic Approach to Health",
//       excerpt: "Discover how constitutional homeopathy works by treating the person as a whole, addressing the root cause of illness rather than just symptoms.",
//       category: "Homeopathy Explained",
//       date: "Dec 15, 2024",
//       readTime: "8 min read",
//       author: "Dr. Sarah Wilson",
//       image: "https://peoplesrx.com/wp-content/uploads/2023/06/Homeopathic-remedies-768x768.png"
//     },
//     {
//       id: 2,
//       slug: "natural-ways-boost-immune-system",
//       title: "10 Natural Ways to Boost Your Immune System with Homeopathy",
//       excerpt: "Learn about powerful homeopathic remedies and lifestyle changes that can strengthen your natural immunity.",
//       category: "Health Tips",
//       date: "Dec 12, 2024",
//       readTime: "6 min read",
//       author: "Dr. Michael Chen",
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw1AZZ7I13ziUvEXawphgbalWSDsLNf3BJLQ&s"
//     },
//     {
//       id: 3,
//       slug: "homeopathic-remedies-sleep-stress",
//       title: "Homeopathic Remedies for Better Sleep and Stress Management",
//       excerpt: "Discover gentle homeopathic solutions for insomnia, anxiety, and stress-related sleep disorders.",
//       category: "Health Tips",
//       date: "Dec 10, 2024",
//       readTime: "7 min read",
//       author: "Dr. Emily Johnson",
//       image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"
//     },
//     {
//       id: 4,
//       slug: "building-healthy-habits-homeopathic-way",
//       title: "Building Healthy Habits: The Homeopathic Way to Wellness",
//       excerpt: "How homeopathic principles can guide you in creating sustainable healthy habits for long-term wellbeing.",
//       category: "Health Tips",
//       date: "Dec 8, 2024",
//       readTime: "5 min read",
//       author: "Dr. Rachel Green",
//       image: "https://wfmnyc.com/wp-content/uploads/2024/12/healthy-habits-scaled.jpeg"
//     },
//     {
//       id: 5,
//       slug: "science-behind-homeopathic-potentization",
//       title: "The Science Behind Homeopathic Potentization",
//       excerpt: "Understanding how homeopathic remedies are prepared and why dilution increases potency in homeopathic medicine.",
//       category: "Homeopathy Explained",
//       date: "Dec 5, 2024",
//       readTime: "10 min read",
//       author: "Dr. James Wilson",
//       image: "https://drcarehomeopathy.com/wp-content/uploads/2025/05/The-Science-of-Homeopathy.jpeg"
//     },
//     {
//       id: 6,
//       slug: "miasms-homeopathy-chronic-disease-patterns",
//       title: "Miasms in Homeopathy: Understanding Chronic Disease Patterns",
//       excerpt: "Learn about Hahnemann's theory of miasms and how they influence chronic disease treatment in homeopathy.",
//       category: "Homeopathy Explained",
//       date: "Dec 3, 2024",
//       readTime: "12 min read",
//       author: "Dr. Anna Martinez",
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi4d27jgR9i56CeijusZHb6hke3jFkcciwhlo5JxS234UrcS_LU2Ro4giBp-LWfyzVnYs&usqp=CAU"
//     },
//     {
//       id: 8,
//       slug: "safe-homeopathic-remedies-childhood-ailments",
//       title: "Safe Homeopathic Remedies for Common Childhood Ailments",
//       excerpt: "Gentle and effective homeopathic treatments for colic, teething, colds, and other common pediatric conditions.",
//       category: "Pediatric Care",
//       date: "Nov 30, 2024",
//       readTime: "8 min read",
//       author: "Dr. Lisa Thompson",
//       image: "https://i.cbc.ca/1.2990305.1426084684!/cpImage/httpImage/image.jpg_gen/derivatives/16x9_1180/unproven-remedies-homeopathy.jpg?im=Resize%3D780"
//     },
//     {
//       id: 9,
//       slug: "building-immunity-children-constitutional-homeopathy",
//       title: "Building Immunity in Children Through Constitutional Homeopathy",
//       excerpt: "How constitutional treatment helps strengthen children's natural defenses and promotes healthy development.",
//       category: "Pediatric Care",
//       date: "Nov 28, 2024",
//       readTime: "7 min read",
//       author: "Dr. Maria Rodriguez",
//       image: "https://www.schwabeindia.com/wp-content/uploads/2022/04/403-2.jpg"
//     },
//     {
//       id: 10,
//       slug: "homeopathic-approach-adhd-learning-difficulties",
//       title: "Homeopathic Approach to ADHD and Learning Difficulties",
//       excerpt: "Understanding how homeopathy can support children with attention and learning challenges naturally.",
//       category: "Pediatric Care",
//       date: "Nov 25, 2024",
//       readTime: "10 min read",
//       author: "Dr. Peter Walsh",
//       image: "https://srisriayurvedahospital.org/wp-content/uploads/2024/11/Blog-Cover-1-1024x577.jpg"
//     },
//     {
//       id: 11,
//       slug: "menstrual-wellness",
//       title: "Homeopathic Support for Menstrual Wellness",
//       excerpt: "Gentle homeopathic remedies to help regulate cycles and reduce menstrual discomfort naturally.",
//       category: "Women's Health",
//       date: "Nov 22, 2024",
//       readTime: "8 min read",
//       author: "Dr. Sarah Wilson",
//       image: "https://www.health.com/thmb/OyiwxOBuG0Hu-DzdxoQA6GGcqMM=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Health-GettyImages-1149197894-3b31fa0990dc41399b870f84303284aa.jpg"
//     },
//     {
//       id: 12,
//       slug: "boosting-fertility-naturally-homeopathy",
//       title: "Boosting Fertility Naturally with Homeopathy",
//       excerpt: "Learn how homeopathic treatments can enhance reproductive health and support conception safely.",
//       category: "Women's Health",
//       date: "Nov 20, 2024",
//       readTime: "7 min read",
//       author: "Dr. Emily Johnson",
//       image: "https://thenaturalparentmagazine.com/wp-content/uploads/2020/10/Pregnancy-65.jpg"
//     },
//     {
//       id: 13,
//       slug: "homeopathy-during-pregnancy-safe-natural-care",
//       title: "Homeopathy During Pregnancy: Safe and Natural Care",
//       excerpt: "Explore homeopathic approaches to ease common pregnancy symptoms and support healthy childbirth preparation.",
//       category: "Women's Health",
//       date: "Nov 18, 2024",
//       readTime: "6 min read",
//       author: "Dr. Rachel Green",
//       image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"
//     },
//     {
//       id: 14,
//       slug: "homeopathic-remedies-stress-anxiety-men",
//       title: "Homeopathic Remedies for Stress and Anxiety in Men",
//       excerpt: "Explore natural homeopathic solutions to help men manage stress, anxiety, and mental fatigue effectively.",
//       category: "Men's Health",
//       date: "Nov 18, 2024",
//       readTime: "7 min read",
//       author: "Dr. Michael Chen",
//       image: "https://plus.unsplash.com/premium_photo-1661775601929-8c775187bea6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//     },
//     {
//       id: 15,
//       slug: "supporting-cardiovascular-health-homeopathy-men",
//       title: "Supporting Cardiovascular Health with Homeopathy for Men",
//       excerpt: "Learn how homeopathic treatments and lifestyle adjustments can naturally support heart and blood vessel health.",
//       category: "Men's Health",
//       date: "Nov 16, 2024",
//       readTime: "8 min read",
//       author: "Dr. James Wilson",
//       image: "https://plus.unsplash.com/premium_photo-1666264200751-8a013663a89b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//     },
//     {
//       id: 16,
//       slug: "homeopathic-approaches-boost-male-energy-vitality",
//       title: "Homeopathic Approaches to Boost Male Energy and Vitality",
//       excerpt: "Discover gentle homeopathic remedies designed to enhance energy levels, stamina, and overall well-being in men.",
//       category: "Men's Health",
//       date: "Nov 14, 2024",
//       readTime: "6 min read",
//       author: "Dr. David Kumar",
//       image: "https://www.modernheartandvascular.com/wp-content/uploads/2022/10/men-running-feat.webp"
//     }
//   ];

//   const post = blogPosts.find(p => p.slug === slug);

//   if (!post) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
//           <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
//           <button
//             onClick={() => navigate('/blog')}
//             className="bg-[#8B1538] text-white px-6 py-3 rounded-lg hover:bg-[#7A1230] transition-colors"
//           >
//             Back to Blog
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Route to specific blog detail pages
//   if (slug === 'boosting-fertility-naturally-homeopathy') {
//     return <FertilityWellnessPage />;
//   }
//   if (slug === 'homeopathy-during-pregnancy-safe-natural-care') {
//     return <PregnancyCarePage />;
//   }
//   if (slug === 'natural-ways-boost-immune-system') {
//     return <ImmuneSystemBoostPage />;
//   }
//   if (slug === 'homeopathic-remedies-sleep-stress') {
//     return <SleepStressManagementPage />;
//   }
//   if (slug === 'building-healthy-habits-homeopathic-way') {
//     return <HealthyHabitsPage />;
//   }
//   if (slug === 'science-behind-homeopathic-potentization') {
//     return <HomeopathicPotentizationPage />;
//   }
//   if (slug === 'constitutional-homeopathy-holistic-approach') {
//   return <ConstitutionalHomeopathyHolisticPage />;
// }
//   if (slug === 'miasms-homeopathy-chronic-disease-patterns') {
//     return <MiasmsHomeopathyPage />;
//   }
//   if (slug === 'safe-homeopathic-remedies-childhood-ailments') {
//     return <SafeChildhoodRemediesPage />;
//   }
//   if (slug === 'building-immunity-children-constitutional-homeopathy') {
//     return <BuildingImmunityChildrenPage />;
//   }
//   if (slug === 'homeopathic-approach-adhd-learning-difficulties') {
//     return <ADHDHomeopathyPage />;
//   }
//   if (slug === 'homeopathic-remedies-stress-anxiety-men') {
//     return <StressAnxietyMenPage />;
//   }
//   if (slug === 'supporting-cardiovascular-health-homeopathy-men') {
//     return <CardiovascularHealthMenPage />;
//   }
//   if (slug === 'homeopathic-approaches-boost-male-energy-vitality') {
//     return <MaleEnergyVitalityPage />;
//   }

//   // For other posts, show a generic template
//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Generic blog post template */}
//       <div 
//         className="relative h-96 bg-cover bg-center"
//         style={{
//           backgroundImage: `url(${post.image})`,
//         }}
//       >
//         <div className="absolute inset-0 bg-black bg-opacity-40"></div>
//         <div className="absolute top-8 left-8">
//           <button 
//             onClick={() => navigate('/blog')}
//             className="flex items-center space-x-2 text-white hover:text-pink-200 transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//             <span className="font-medium">Back to Blog</span>
//           </button>
//         </div>
//       </div>

//       <div className="container mx-auto px-4 -mt-20 relative z-10">
//         <div className="max-w-4xl mx-auto">
//           <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
//             <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
//               <span className="bg-pink-100 text-[#8B1538] px-3 py-1 rounded-full font-medium">
//                 {post.category}
//               </span>
//               <div className="flex items-center space-x-2">
//                 <Calendar className="w-4 h-4" />
//                 <span>{post.date}</span>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <Clock className="w-4 h-4" />
//                 <span>{post.readTime}</span>
//               </div>
//             </div>
            
//             <h1 className="text-4xl md:text-5xl font-bold text-[#8B1538] mb-6 leading-tight" style={{ fontFamily: 'Times New Roman, serif' }}>
//               {post.title}
//             </h1>
            
//             <p className="text-xl text-gray-600 mb-8 leading-relaxed">
//               {post.excerpt}
//             </p>

//             <div className="flex items-center justify-between border-t border-gray-200 pt-6">
//               <div className="flex items-center space-x-3">
//                 <div className="w-12 h-12 bg-[#8B1538] rounded-full flex items-center justify-center">
//                   <User className="w-6 h-6 text-white" />
//                 </div>
//                 <div>
//                   <p className="font-semibold text-gray-900">{post.author}</p>
//                   <p className="text-sm text-gray-600">Homeopathic Practitioner</p>
//                 </div>
//               </div>
              
//               <div className="flex items-center space-x-4">
//                 <button className="flex items-center space-x-2 text-gray-600 hover:text-[#8B1538] transition-colors">
//                   <Share2 className="w-5 h-5" />
//                   <span>Share</span>
//                 </button>
//                 <button className="flex items-center space-x-2 text-gray-600 hover:text-[#8B1538] transition-colors">
//                   <Bookmark className="w-5 h-5" />
//                   <span>Save</span>
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl shadow-lg p-8">
//             <div className="prose prose-lg max-w-none">
//               <p className="text-lg leading-relaxed mb-6">
//                 This is a detailed article about {post.title.toLowerCase()}. Content coming soon...
//               </p>
//               <p className="text-gray-600">
//                 Full article content would be loaded dynamically based on the specific post.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogDetailPage;

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, User, Clock, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import FertilityWellnessPage from './FertilityWellnessPage';
import PregnancyCarePage from './PregnancyCarePage';
import ImmuneSystemBoostPage from './ImmuneSystemBoostPage';
import SleepStressManagementPage from './SleepStressManagementPage';
import HealthyHabitsPage from './HealthyHabitsPage';
import HomeopathicPotentizationPage from './HomeopathicPotentizationPage';
import ConstitutionalHomeopathyPage from './ConstitutionalHomeopathyPage';
import MiasmsHomeopathyPage from './MiasmsHomeopathyPage';
import SafeChildhoodRemediesPage from './SafeChildhoodRemediesPage';
import BuildingImmunityChildrenPage from './BuildingImmunityChildrenPage';
import ADHDHomeopathyPage from './ADHDHomeopathyPage';
import ConstitutionalHomeopathyHolisticPage from './ConstitutionalHomeopathyHolisticPage';
import StressAnxietyMenPage from './StressAnxietyMenPage';
import CardiovascularHealthMenPage from './CardiovascularHealthMenPage';
import MaleEnergyVitalityPage from './MaleEnergyVitalityPage';

const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // Your blog posts data (same as in BlogPage)
  const blogPosts = [
    {
      id: 1,
      slug: "constitutional-homeopathy-holistic-approach",
      title: "Understanding Constitutional Homeopathy: A Holistic Approach to Health",
      excerpt: "Discover how constitutional homeopathy works by treating the person as a whole, addressing the root cause of illness rather than just symptoms.",
      category: "Homeopathy Explained",
      date: "Dec 15, 2024",
      readTime: "8 min read",
      author: "Dr. Sarah Wilson",
      image: "https://peoplesrx.com/wp-content/uploads/2023/06/Homeopathic-remedies-768x768.png"
    },
    {
      id: 2,
      slug: "natural-ways-boost-immune-system",
      title: "10 Natural Ways to Boost Your Immune System with Homeopathy",
      excerpt: "Learn about powerful homeopathic remedies and lifestyle changes that can strengthen your natural immunity.",
      category: "Health Tips",
      date: "Dec 12, 2024",
      readTime: "6 min read",
      author: "Dr. Michael Chen",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw1AZZ7I13ziUvEXawphgbalWSDsLNf3BJLQ&s"
    },
    {
      id: 3,
      slug: "homeopathic-remedies-sleep-stress",
      title: "Homeopathic Remedies for Better Sleep and Stress Management",
      excerpt: "Discover gentle homeopathic solutions for insomnia, anxiety, and stress-related sleep disorders.",
      category: "Health Tips",
      date: "Dec 10, 2024",
      readTime: "7 min read",
      author: "Dr. Emily Johnson",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"
    },
    {
      id: 4,
      slug: "building-healthy-habits-homeopathic-way",
      title: "Building Healthy Habits: The Homeopathic Way to Wellness",
      excerpt: "How homeopathic principles can guide you in creating sustainable healthy habits for long-term wellbeing.",
      category: "Health Tips",
      date: "Dec 8, 2024",
      readTime: "5 min read",
      author: "Dr. Rachel Green",
      image: "https://wfmnyc.com/wp-content/uploads/2024/12/healthy-habits-scaled.jpeg"
    },
    {
      id: 5,
      slug: "science-behind-homeopathic-potentization",
      title: "The Science Behind Homeopathic Potentization",
      excerpt: "Understanding how homeopathic remedies are prepared and why dilution increases potency in homeopathic medicine.",
      category: "Homeopathy Explained",
      date: "Dec 5, 2024",
      readTime: "10 min read",
      author: "Dr. James Wilson",
      image: "https://drcarehomeopathy.com/wp-content/uploads/2025/05/The-Science-of-Homeopathy.jpeg"
    },
    {
      id: 6,
      slug: "miasms-homeopathy-chronic-disease-patterns",
      title: "Miasms in Homeopathy: Understanding Chronic Disease Patterns",
      excerpt: "Learn about Hahnemann's theory of miasms and how they influence chronic disease treatment in homeopathy.",
      category: "Homeopathy Explained",
      date: "Dec 3, 2024",
      readTime: "12 min read",
      author: "Dr. Anna Martinez",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi4d27jgR9i56CeijusZHb6hke3jFkcciwhlo5JxS234UrcS_LU2Ro4giBp-LWfyzVnYs&usqp=CAU"
    },
    {
      id: 8,
      slug: "safe-homeopathic-remedies-childhood-ailments",
      title: "Safe Homeopathic Remedies for Common Childhood Ailments",
      excerpt: "Gentle and effective homeopathic treatments for colic, teething, colds, and other common pediatric conditions.",
      category: "Pediatric Care",
      date: "Nov 30, 2024",
      readTime: "8 min read",
      author: "Dr. Lisa Thompson",
      image: "https://i.cbc.ca/1.2990305.1426084684!/cpImage/httpImage/image.jpg_gen/derivatives/16x9_1180/unproven-remedies-homeopathy.jpg?im=Resize%3D780"
    },
    {
      id: 9,
      slug: "building-immunity-children-constitutional-homeopathy",
      title: "Building Immunity in Children Through Constitutional Homeopathy",
      excerpt: "How constitutional treatment helps strengthen children's natural defenses and promotes healthy development.",
      category: "Pediatric Care",
      date: "Nov 28, 2024",
      readTime: "7 min read",
      author: "Dr. Maria Rodriguez",
      image: "https://www.schwabeindia.com/wp-content/uploads/2022/04/403-2.jpg"
    },
    {
      id: 10,
      slug: "homeopathic-approach-adhd-learning-difficulties",
      title: "Homeopathic Approach to ADHD and Learning Difficulties",
      excerpt: "Understanding how homeopathy can support children with attention and learning challenges naturally.",
      category: "Pediatric Care",
      date: "Nov 25, 2024",
      readTime: "10 min read",
      author: "Dr. Peter Walsh",
      image: "https://srisriayurvedahospital.org/wp-content/uploads/2024/11/Blog-Cover-1-1024x577.jpg"
    },
    {
      id: 11,
      slug: "menstrual-wellness",
      title: "Homeopathic Support for Menstrual Wellness",
      excerpt: "Gentle homeopathic remedies to help regulate cycles and reduce menstrual discomfort naturally.",
      category: "Women's Health",
      date: "Nov 22, 2024",
      readTime: "8 min read",
      author: "Dr. Sarah Wilson",
      image: "https://www.health.com/thmb/OyiwxOBuG0Hu-DzdxoQA6GGcqMM=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Health-GettyImages-1149197894-3b31fa0990dc41399b870f84303284aa.jpg"
    },
    {
      id: 12,
      slug: "boosting-fertility-naturally-homeopathy",
      title: "Boosting Fertility Naturally with Homeopathy",
      excerpt: "Learn how homeopathic treatments can enhance reproductive health and support conception safely.",
      category: "Women's Health",
      date: "Nov 20, 2024",
      readTime: "7 min read",
      author: "Dr. Emily Johnson",
      image: "https://thenaturalparentmagazine.com/wp-content/uploads/2020/10/Pregnancy-65.jpg"
    },
    {
      id: 13,
      slug: "homeopathy-during-pregnancy-safe-natural-care",
      title: "Homeopathy During Pregnancy: Safe and Natural Care",
      excerpt: "Explore homeopathic approaches to ease common pregnancy symptoms and support healthy childbirth preparation.",
      category: "Women's Health",
      date: "Nov 18, 2024",
      readTime: "6 min read",
      author: "Dr. Rachel Green",
      image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"
    },
    {
      id: 14,
      slug: "homeopathic-remedies-stress-anxiety-men",
      title: "Homeopathic Remedies for Stress and Anxiety in Men",
      excerpt: "Explore natural homeopathic solutions to help men manage stress, anxiety, and mental fatigue effectively.",
      category: "Men's Health",
      date: "Nov 18, 2024",
      readTime: "7 min read",
      author: "Dr. Michael Chen",
      image: "https://plus.unsplash.com/premium_photo-1661775601929-8c775187bea6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 15,
      slug: "supporting-cardiovascular-health-homeopathy-men",
      title: "Supporting Cardiovascular Health with Homeopathy for Men",
      excerpt: "Learn how homeopathic treatments and lifestyle adjustments can naturally support heart and blood vessel health.",
      category: "Men's Health",
      date: "Nov 16, 2024",
      readTime: "8 min read",
      author: "Dr. James Wilson",
      image: "https://plus.unsplash.com/premium_photo-1666264200751-8a013663a89b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 16,
      slug: "homeopathic-approaches-boost-male-energy-vitality",
      title: "Homeopathic Approaches to Boost Male Energy and Vitality",
      excerpt: "Discover gentle homeopathic remedies designed to enhance energy levels, stamina, and overall well-being in men.",
      category: "Men's Health",
      date: "Nov 14, 2024",
      readTime: "6 min read",
      author: "Dr. David Kumar",
      image: "https://www.modernheartandvascular.com/wp-content/uploads/2022/10/men-running-feat.webp"
    }
  ];

  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/blog')}
            className="bg-[#8B1538] text-white px-6 py-3 rounded-lg hover:bg-[#7A1230] transition-colors"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  // Route to specific blog detail pages
  if (slug === 'boosting-fertility-naturally-homeopathy') {
    return <FertilityWellnessPage />;
  }
  if (slug === 'homeopathy-during-pregnancy-safe-natural-care') {
    return <PregnancyCarePage />;
  }
  if (slug === 'natural-ways-boost-immune-system') {
    return <ImmuneSystemBoostPage />;
  }
  if (slug === 'homeopathic-remedies-sleep-stress') {
    return <SleepStressManagementPage />;
  }
  if (slug === 'building-healthy-habits-homeopathic-way') {
    return <HealthyHabitsPage />;
  }
  if (slug === 'science-behind-homeopathic-potentization') {
    return <HomeopathicPotentizationPage />;
  }
  if (slug === 'constitutional-homeopathy-holistic-approach') {
    return <ConstitutionalHomeopathyPage />;
  }
  if (slug === 'miasms-homeopathy-chronic-disease-patterns') {
    return <MiasmsHomeopathyPage />;
  }
  if (slug === 'safe-homeopathic-remedies-childhood-ailments') {
    return <SafeChildhoodRemediesPage />;
  }
  if (slug === 'building-immunity-children-constitutional-homeopathy') {
    return <BuildingImmunityChildrenPage />;
  }
  if (slug === 'homeopathic-approach-adhd-learning-difficulties') {
    return <ADHDHomeopathyPage />;
  }
  if (slug === 'homeopathic-remedies-stress-anxiety-men') {
    return <StressAnxietyMenPage />;
  }
  if (slug === 'supporting-cardiovascular-health-homeopathy-men') {
    return <CardiovascularHealthMenPage />;
  }
  if (slug === 'homeopathic-approaches-boost-male-energy-vitality') {
    return <MaleEnergyVitalityPage />;
  }

  // For other posts, show a generic template
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Generic blog post template */}
      <div 
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage: `url(${post.image})`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute top-8 left-8">
          <button 
            onClick={() => navigate('/blog')}
            className="flex items-center space-x-2 text-white hover:text-pink-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Blog</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
              <span className="bg-pink-100 text-[#8B1538] px-3 py-1 rounded-full font-medium">
                {post.category}
              </span>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-[#8B1538] mb-6 leading-tight" style={{ fontFamily: 'Times New Roman, serif' }}>
              {post.title}
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#8B1538] rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{post.author}</p>
                  <p className="text-sm text-gray-600">Homeopathic Practitioner</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-[#8B1538] transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-[#8B1538] transition-colors">
                  <Bookmark className="w-5 h-5" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                This is a detailed article about {post.title.toLowerCase()}. Content coming soon...
              </p>
              <p className="text-gray-600">
                Full article content would be loaded dynamically based on the specific post.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;