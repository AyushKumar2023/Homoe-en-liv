// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { ChevronLeft, ChevronRight, Star, Award, Shield, Truck, HeartHandshake, Users, Clock, UserCheck, Heart, Play, ArrowRight, CheckCircle, TrendingUp, Leaf, ChevronDown } from 'lucide-react';
// import ProductCard from '../components/ProductCard';
// import { mockProducts, categories, blogPosts, whyChooseUsPoints, testimonials, diseases, advertisements } from '../data/mockData';
// import { motion, AnimatePresence } from 'framer-motion';


// // Icon mapping for dynamic rendering
// const iconMap = {
//   UserCheck,
//   Clock,
//   Users,
//   Heart,
//   Shield,
//   Award,
//   Leaf
// };


  
// const HomePage: React.FC = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);
//   const [currentAd, setCurrentAd] = useState(0);
//   const [openDropdown, setOpenDropdown] = useState<string | null>(null);

//   const heroSlides = [
//     {
//       id: 1,
//       title: 'Natural Healing for Every Disease',
//       subtitle: 'Discover the power of Homoeopathy with our comprehensive range of natural remedies for 20+ diseases',
//       image: 'https://images.pexels.com/photos/3683083/pexels-photo-3683083.jpeg?auto=compress&cs=tinysrgb&w=1200',
//       cta: 'Explore Diseases',
//       link: '/diseases',
//       secondaryCta: 'Shop Products',
//       secondaryLink: '/products'
//     },
//     {
//       id: 2,
//       title: 'Expert Homoeopathic Care',
//       subtitle: 'Consult with certified practitioners who specialize in treating chronic diseases naturally',
//       image: 'https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=1200',
//       cta: 'Find Your Disease',
//       link: '/diseases',
//       secondaryCta: 'Book Consultation',
//       secondaryLink: '/consultation'
//     },
//     {
//       id: 3,
//       title: 'Premium Natural Remedies',
//       subtitle: 'Shop from our extensive collection of FDA-approved Homoeopathic medicines with free shipping',
//       image: 'https://images.pexels.com/photos/4099271/pexels-photo-4099271.jpeg?auto=compress&cs=tinysrgb&w=1200',
//       cta: 'Shop Now',
//       link: '/products',
//       secondaryCta: 'Learn More',
//       secondaryLink: '/about'
//     }
//   ];

//   const diseases = [
//   { id: "d1", name: "Asthma", categoryId: "c1", description: "A condition that affects breathing and airways." },
//   { id: "d2", name: "Bronchitis", categoryId: "c1", description: "Inflammation of the bronchial tubes." },
//   { id: "d3", name: "Eczema", categoryId: "c2", description: "A skin condition causing itchiness and rashes." }
// ];

// const team = [
//   {
//     name: 'Dr. Sarah Wilson',
//     role: 'Chief Medical Officer',
//     image: 'public/images/femaleDoc.jpeg',
//   },
//   {
//     name: 'Dr. Michael Chen',
//     role: 'Senior Homoeopath',
//     image: 'public/images/Digital.jpeg',
//   },
//   {
//     name: 'Dr. Emily Johnson',
//     role: 'Women\'s Health Specialist',
//     image: 'public/images/download.jpeg',
//   },
// ];


//   const featuredProducts = mockProducts.filter(product => product.isFeatured);
//   const bestSellers = mockProducts.filter(product => product.isBestSeller);
//   const saleProducts = mockProducts.filter(product => product.isOnSale);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [heroSlides.length]);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, []);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentAd((prev) => (prev + 1) % advertisements.length);
//     }, 3000);
//     return () => clearInterval(timer);
//   }, []);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
//   };

//   const groupedDiseases = diseases.reduce((acc, disease) => {
//     if (!acc[disease.category]) {
//       acc[disease.category] = [];
//     }
//     acc[disease.category].push(disease);
//     return acc;
//   }, {} as Record<string, typeof diseases>);

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Hero Section */}
//       <section className="relative h-screen overflow-hidden">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={currentSlide}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//             className="absolute inset-0"
//           >
//             <img
//               src={heroSlides[currentSlide].image}
//               alt={heroSlides[currentSlide].title}
//               className="w-full h-full object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
//             <div className="absolute inset-0 flex items-center justify-center">
//               <div className="text-center text-white max-w-4xl px-4">
//                 <motion.h1 
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.2 }}
//                   className="text-5xl md:text-7xl font-bold mb-6 font-heading"
//                 >
//                   {heroSlides[currentSlide].title}
//                 </motion.h1>
//                 <motion.p 
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.4 }}
//                   className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed"
//                 >
//                   {heroSlides[currentSlide].subtitle}
//                 </motion.p>
//                 <motion.div
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.6 }}
//                   className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
//                 >
//                   <Link
//                     to={heroSlides[currentSlide].link}
//                     className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
//                   >
//                     <span>{heroSlides[currentSlide].cta}</span>
//                     <ArrowRight className="w-5 h-5" />
//                   </Link>
//                   {heroSlides[currentSlide].secondaryCta && (
//                     <Link
//                       to={heroSlides[currentSlide].secondaryLink!}
//                       className="inline-flex items-center space-x-2 border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
//                     >
//                       <span>{heroSlides[currentSlide].secondaryCta}</span>
//                     </Link>
//                   )}
//                 </motion.div>
                
//                 {/* Trust Indicators */}
//                 <motion.div
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.8 }}
//                   className="mt-12 flex items-center justify-center space-x-8 text-white/80"
//                 >
//                   <div className="flex items-center space-x-2">
//                     <CheckCircle className="w-5 h-5" />
//                     <span className="text-sm">FDA Approved</span>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <Users className="w-5 h-5" />
//                     <span className="text-sm">50,000+ Patients</span>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <Award className="w-5 h-5" />
//                     <span className="text-sm">15+ Years Experience</span>
//                   </div>
//                 </motion.div>
//               </div>
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         {/* Navigation Arrows */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
//         >
//           <ChevronLeft className="w-6 h-6 text-white" />
//         </button>
//         <button
//           onClick={nextSlide}
//           className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
//         >
//           <ChevronRight className="w-6 h-6 text-white" />
//         </button>

//         {/* Slide Indicators */}
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
//           {heroSlides.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 index === currentSlide ? 'bg-white' : 'bg-white/50'
//               }`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Seasonal Advertisements Carousel */}
//       <section className="py-8 bg-gradient-to-r from-emerald-50 to-teal-50">
//         <div className="container mx-auto px-4">
//           <div className="relative overflow-hidden rounded-3xl">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentAd}
//                 initial={{ opacity: 0, x: 100 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -100 }}
//                 transition={{ duration: 0.5 }}
//                 className="relative"
//               >
//                 <Link to={advertisements[currentAd].link}>
//                   <div className="relative h-48 md:h-64 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl overflow-hidden">
//                     <img
//                       src={advertisements[currentAd].image}
//                       alt={advertisements[currentAd].title}
//                       className="absolute inset-0 w-full h-full object-cover opacity-30"
//                     />
//                     <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
//                       <div>
//                         <h2 className="text-3xl md:text-4xl font-bold mb-2">{advertisements[currentAd].title}</h2>
//                         <p className="text-xl mb-4">{advertisements[currentAd].subtitle}</p>
//                         <p className="text-lg opacity-90">{advertisements[currentAd].description}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               </motion.div>
//             </AnimatePresence>
            
//             {/* Ad Indicators */}
//             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
//               {advertisements.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentAd(index)}
//                   className={`w-2 h-2 rounded-full transition-all duration-300 ${
//                     index === currentAd ? 'bg-white' : 'bg-white/50'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Diseases Navigation Section */}

   


//     {/* Heading */}
//    <section className="bg-white py-16">
//   <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
    
//     {/* Left Side - Consultation Advantages */}
//     <div>
//       <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//         Homoeo-EN-LIVE <span className="text-blue-900">CONSULTATION</span> ADVANTAGES
//       </h2>
//       <p className="text-gray-700 font-light mb-8 max-w-xl">
//         Each day, over 200 patients engage in conversations with a <span className='text-green-700 font-semibold'> Homoeo-en-live </span>
//        doctor to uncover 
//         the underlying causes of their health concerns and receive tailored treatment right at their doorstep. 
//         Here are the factors contributing to the trust of millions worldwide.
//       </p>

//       <div className="grid grid-cols-3 md:grid-cols-3 gap-10">
//         {/* Advantage 1 */}
//         <div className="bg-white p-4 shadow-md rounded text-center">
//           <img src="public/images/client.png" alt="Happy Patients" className="mx-auto h-16 mb-2" />
//           <h3 className="text-green-900 font-bold text-lg">2,00,000+</h3>
//           <p className="text-sm text-gray-600">Happy Patients</p>
//         </div>
        
//         {/* Advantage 2 */}
//         <div className="bg-white p-4 shadow-md rounded text-center">
//           <img src="public/images/doctor.png" alt="Certified Doctors" className="mx-auto h-16 mb-2" />
//           <h3 className="text-green-900 font-bold text-lg">Certified</h3>
//           <p className="text-sm text-gray-600">Doctors</p>
//         </div>

//         {/* Advantage 3 */}
//         <div className="bg-white p-4 shadow-md rounded text-center">
//           <img src="public/images/natural.png" alt="Safe & Natural" className="mx-auto h-16 mb-2" />
//           <h3 className="text-green-900 font-bold text-lg">100%</h3>
//           <p className="text-sm text-gray-600">Safe & Natural</p>
//         </div>

       
//       </div>
//     </div>

//     {/* Right Side - Appointment Form */}
//     <div className="bg-white p-8 shadow-xl rounded-md w-full max-w-md mx-auto">
//       <h3 className="text-xl font-bold text-white text-center bg-blue-800 py-3 rounded mb-6">
//         GET AN APPOINTMENT
//       </h3>
//       <form className="space-y-4">
//         <input type="text" placeholder="Name *" className="w-full border border-gray-300 p-3 rounded" />
//         <input type="email" placeholder="Email address *" className="w-full border border-gray-300 p-3 rounded" />
        
//         <select className="w-full border border-gray-300 p-3 rounded" required>
//   <option value="" disabled selected>Suffering from</option>
//   <option>Kidney Disease</option>
//   <option>Respiratory Disease</option>
//   <option>Liver</option>
//   <option>Male Infertility</option>
//   <option>Skin</option>
//   <option>Hair Fall</option>
//   <option>Diabetes</option>
//   <option>Migraine</option>
//   <option>Piles</option>
//   <option>Skin Pigmentation</option>
//   <option>Thyroid</option>
//   <option>PCOS & PCOD</option>
//   <option>Weight Loss</option>
//   <option>Weight Gain</option>
//   <option>Other Problems</option>
// </select>


//         <div className="flex gap-2">
//           <select className="w-1/3 border border-gray-300 p-3 rounded">
//             <option>India (+91)</option>
//             <option>USA (+1)</option>
//             <option>UK (+44)</option>
//           </select>
//           <input type="tel" placeholder="Your Number *" className="w-2/3 border border-gray-300 p-3 rounded" />
//         </div>

//         <textarea placeholder="Message" rows="3" className="w-full border border-gray-300 p-3 rounded"></textarea>

//         <button
//           type="submit"
//           className="w-full bg-green-800 text-white font-semibold py-3 rounded hover:bg-green-900 transition"
//         >
//           BOOK AN APPOINTMENT
//         </button>
//       </form>
//     </div>
//   </div>
// </section>




//       {/* Why Choose Us */}
   



// <section className="py-20 bg-white">
//   <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

//     {/* Left: Animated Image */}
//     <motion.div
//       initial={{ opacity: 0, x: -30 }}
//       whileInView={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.6 }}
//       className="flex justify-center"
//     >
//       <div className="w-[380px] h-[380px] md:w-[500px] md:h-[460px] overflow-hidden ">
//         <img
//           src="public/images/design.png"
//           alt="Consultation"
//           className="w-full h-full object-cover hover:shadow-2xl"
//         />
//       </div>
//     </motion.div>

//     {/* Right: Text Content */}
//     <motion.div
//       initial={{ opacity: 0, x: 30 }}
//       whileInView={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.6 }}
//     >
//       <h2 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-2 leading-tight font-heading">
//         Homoeo-en-live
//       </h2>
//       <h3 className="text-xl font-semibold text-red-500 italic mb-5">
//         Your Trusted Health Partner
//       </h3>

//       <p className="text-md text-gray-700 font-medium mb-4 leading-relaxed">
//         <span className="font-semibold text-green-900">Bharat Homoeopathy</span> has provided effective Homoeopathic natural solutions to patients across India, utilizing both online and offline modalities.
//       </p>

//       <p className="text-gray-800 leading-relaxed text-base md:text-[17px]">
//         <span className="font-semibold text-green-900">Homoeo-en-live</span>, India’s leading Homoeopathic hospital, addresses the root cause of conditions while restoring overall health and well-being. We specialize in providing personalized remedies based on each patient’s needs.
//         <br /><br />
//         We offer a non-invasive, side-effect-free approach to chronic illness care. Our experts treat various conditions including:
//         <span className="block mt-3 text-green-900 font-semibold">
//           Kidney Failure, Liver Failure, Psoriasis, Vitiligo, Azoospermia, Varicocele, Oligospermia, Asthma, COPD, Hydrocele,
//           Female Issues, Parkinson’s, Paralysis, IBS, and Heart Disease.
//         </span>
//       </p>
//     </motion.div>

//   </div>
// </section>



//       {/* Featured Products */}
                   
// <section className="py-20 bg-[#5c7a5c]">
//   <div className="container mx-auto px-6">
//     {/* Section Heading */}
//     <div className="text-center mb-16">
//       <h2 className="text-4xl font-extrabold text-yellow-200 mb-6 leading-tight">
//         Our Treatments
//       </h2>
//       <p className="text-lg text-white max-w-3xl mx-auto leading-relaxed text-center">
//         With a legacy of helping thousands recover from chronic conditions, Homoeo-En-live is your
//         trusted health partner. Our team of doctors, dietitians, and wellness experts provide ethical,
//         natural, and effective care — treating from the root with personalized remedies.
//       </p>
//     </div>

//     {/* Remedy Cards */}
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//       {[
//         {
//           title: "Liver",
//           description:
//             "The liver is an essential organ that breaks down food, cleanses the body, and synthesises essential proteins. It frequently cleanses the body's toxic substances by disintegrating them into smaller byproducts.",
//           image: "public/images/organ.png",
//         },
//         {
//           title: "Skin",
//           description:
//             "In Skin Diseases, most patients trust Homoeopathy for long-term treatment; its main aim is to cure the excess histamine releases, which is the primary root cause of skin diseases.",
//           image: "public/images/Skin.png",
//         },
//         {
//           title: "Respiratory",
//           description:
//             "Respiratory diseases typically affect the respiratory system of the human body. These diseases can affect the life of patients physically or psychologically. The reason for these diseases is varied countries to country.",
//           image: "public/images/respiratry.png",
//         },
//         {
//           title: "Female Problems",
//           description:
//             "Discover expert advice on managing female health problems, from hormonal imbalances and menstrual disorders to reproductive health and menopause.",
//           image: "public/images/female.png",
//         },
//         {
//           title: "Dibetes",
//           description:
//             "Thousands of diabetic patients have received treatment at Bharat Homoeopathy. which provides care to patients with Type 1 and Type 2 diabetes who have had the disease for more than five years.",
//           image: "public/images/dibetes.png",
//         },
//         {
//           title: "Migrane",
//           description:
//             "Migraine shows very minimal signs in the beginning. It starts from some primary symptoms like irritation, nervousness, and headaches.",
//           image: "public/images/migrane.png",
//         },
//       ].map((item, index) => (
//         <div
//           key={index}
//           className="bg-[#f5f5eb] rounded-t-[80px] rounded-b-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-between"
//         >
//           <div className="text-center">
//             <img
//               src={item.image}
//               alt={item.title}
//               className="mx-auto w-20 h-20 mb-6 object-contain drop-shadow-sm"
//             />
//             <h3 className="text-xl font-bold text-green-900 mb-3">{item.title}</h3>
//             <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>
//           </div>
//           <div className="mt-6">
//             <Link
//               to="/products"
//               className="inline-block bg-green-700 text-white px-6 py-2 rounded-full hover:bg-green-800 hover:shadow-md transition-all duration-300 text-sm font-medium"
//             >
//               View Products
//             </Link>
//           </div>
//         </div>
//       ))}
//     </div>

//     {/* View More Button */}
//     <div className="mt-12 text-center">
//       <Link
//         to="/diseases"
//         className="inline-block bg-yellow-200 text-green-900 font-semibold px-8 py-3 rounded-full shadow-md hover:bg-yellow-300 hover:shadow-lg transition-all duration-300"
//       >
//         View More Treatments
//       </Link>
//     </div>
//   </div>
// </section>



//       {/* Categories Section */}
 
//      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
//   <div className="container mx-auto px-4 text-center">
//     <h2 className="text-4xl font-bold text-green-800 mb-4">Meet Our Experts</h2>
//     <p className="text-lg text-green-600 mb-12 max-w-2xl mx-auto">
//       Our certified Homoeopathic doctors guide your healing journey with expertise and care.
//     </p>

//     <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
//       {team.map((doctor, index) => (
//         <motion.div
//           key={index}
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
//           className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 ease-in-out"
//         >
//           {/* Doctor Image */}
//           <div className="overflow-hidden   rounded-3xl">
//             <img
//               src={doctor.image}
//               alt={doctor.name}
//               className="w-full  h-64 object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:brightness-105"
//             />
//           </div>

//           {/* Slide-up Info */}
//           <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md py-4 px-6 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out rounded-t-3xl">
//             <h3 className="text-lg font-semibold text-green-800">{doctor.name}</h3>
//             <p className="text-sm text-gray-600">{doctor.role}</p>
//           </div>
//         </motion.div>
//       ))}
//     </div>
//   </div>
// </section>







//       {/* Sale Products Section */}
//             <section className="py-20 bg-white">
//   <div className="container mx-auto px-4">
//     {/* Header */}
//     <div className="flex flex-col md:flex-row items-center justify-between mb-14 gap-6 md:gap-0">
//       <div>
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           className="flex items-center space-x-4 mb-4"
//         >
//           <div className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-bold text-sm animate-pulse">
//             SALE
//           </div>
//           <h2 className="text-4xl font-bold text-gray-900 font-heading">
//             Limited Time Offers
//           </h2>
//         </motion.div>
//         <p className="text-lg md:text-xl text-gray-600">
//           Don't miss out on these amazing deals
//         </p>
//       </div>

//       <Link
//         to="/products?sale=true"
//         className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-105"
//       >
//         <span>View All Offers</span>
//         <ArrowRight className="w-5 h-5" />
//       </Link>
//     </div>

//     {/* Product Grid */}
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
//       {saleProducts.map((product, index) => (
//         <motion.div
//           key={product.id}
//           initial={{ y: 40, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           transition={{ delay: index * 0.07, type: "spring", stiffness: 90 }}
//           viewport={{ once: true }}
//         >
//           <div className="group bg-white p-4 rounded-xl shadow hover:shadow-xl hover:ring-2 hover:ring-red-400/40 transition duration-300 relative">
//             {/* Discount Badge */}
//             <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-0.5 rounded shadow">
//               -{product.discount}%
//             </div>

//             {/* Product Image */}
//             <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-xl transition-transform duration-300 transform group-hover:scale-105">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-full object-contain"
//               />
//             </div>

//             {/* Product Name */}
//             <h3 className="text-center text-sm font-semibold text-gray-800 mb-1 group-hover:text-green-700 transition">
//               {product.name}
//             </h3>

//             {/* Rating */}
//             <div className="flex justify-center items-center text-yellow-400 text-sm mb-1">
//               {'★'.repeat(Math.floor(product.rating))}
//               {'☆'.repeat(5 - Math.floor(product.rating))}
//               <span className="ml-1 text-gray-500 text-xs">({product.reviews})</span>
//             </div>

//             {/* Price */}
//             <div className="text-center text-sm mb-1">
//               <span className="line-through text-gray-400">₹{product.originalPrice}</span>{' '}
//               <span className="text-red-600 font-bold">₹{product.salePrice}</span>
//             </div>

//             {/* Savings */}
//             <p className="text-xs text-green-600 text-center mb-3">
//               You Save: ₹{product.saving}
//             </p>

//             {/* Button */}
//             {product.inStock ? (
//               <button className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2 px-4 rounded-full flex items-center justify-center gap-2 transition hover:scale-105 duration-300">
//                 Add to cart
//               </button>
//             ) : (
//               <button className="w-full bg-red-400 text-white text-sm font-semibold py-2 px-4 rounded-full cursor-not-allowed opacity-70">
//                 Out of Stock
//               </button>
//             )}
//           </div>
//         </motion.div>
//       ))}
//     </div>
//   </div>
// </section>
 






//       {/* Testimonials */}
       

// <section className="relative py-16 bg-green-100 text-white overflow-hidden">
//   <div className="container mx-auto px-4">

//     {/* Soft Background Flares */}
//     <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
//       <div className="absolute w-72 h-72 bg-emerald-300/20 rounded-full blur-[120px] top-[-3rem] left-[-3rem] animate-pulse"></div>
//       <div className="absolute w-64 h-64 bg-pink-200/20 rounded-full blur-[100px] bottom-[-3rem] right-[-3rem] animate-ping"></div>
//     </div>

//     {/* Heading */}
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       className="text-center mb-14 relative z-10"
//     >
//       <h2 className="text-3xl md:text-4xl font-semibold font-serif mb-3 tracking-tight text-emerald-900">
//         💬 What Our Patients Say
//       </h2>
//       <p className="text-sm md:text-base text-emerald-800/70 max-w-xl mx-auto">
//         Real healing journeys, shared by those who trusted Homoeopathy.
//       </p>
//     </motion.div>

//     {/* Testimonial Card */}
//     <div className="max-w-2xl mx-auto relative z-10">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={currentTestimonial}
//           initial={{ opacity: 0, scale: 0.95, y: 30 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.95, y: -30 }}
//           transition={{ duration: 0.6, ease: 'easeOut' }}
//           className="relative bg-emerald-900 text-white backdrop-blur-lg rounded-2xl px-6 py-10 shadow-xl hover:shadow-2xl transition-all text-center border border-white/10"
//         >
//           {/* Avatar */}
//           <div className="relative mx-auto w-20 h-20 mb-4">
//             <div className="absolute inset-0 rounded-full bg-pink-500 blur-lg opacity-30 animate-spin-slow z-0"></div>
//             <img
//               src={testimonials[currentTestimonial].image}
//               alt={testimonials[currentTestimonial].name}
//               className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md relative z-10"
//             />
//           </div>

//           {/* Stars */}
//           <div className="flex justify-center mb-3 space-x-1">
//             {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
//               <Star key={i} className="w-4 h-4 text-yellow-300 fill-yellow-300" />
//             ))}
//           </div>

//           {/* Feedback */}
//           <blockquote className="text-sm italic text-white/90 font-light mb-4 leading-relaxed max-w-lg mx-auto">
//             “{testimonials[currentTestimonial].feedback}”
//           </blockquote>

//           {/* Name & Info */}
//           <div className="text-white text-sm space-y-0.5">
//             <p className="font-medium">{testimonials[currentTestimonial].name}</p>
//             <p className="text-white">{testimonials[currentTestimonial].condition}</p>
//             <p className="text-white text-xs">{testimonials[currentTestimonial].location}</p>
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {/* Dots */}
//       <div className="flex justify-center mt-6 space-x-2">
//         {testimonials.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentTestimonial(index)}
//             className={`w-3 h-3 rounded-full transition-all duration-300 ${
//               index === currentTestimonial
//                 ? 'bg-white scale-110'
//                 : 'bg-white/30 hover:bg-white/60'
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   </div>
// </section>




//       {/* Stats Section */}
    

//       {/* Health Blog Preview */}

// <section className="py-16 bg-gray-50">
//   <div className="container mx-auto px-4">
//     {/* Header */}
//     <div className="flex flex-wrap items-center justify-between mb-12 gap-4">
//       <div>
//         <h2 className="text-4xl font-bold text-gray-900 mb-4 font-heading">
//           Health & Wellness Blog
//         </h2>
//         <p className="text-xl text-gray-600">
//           Expert insights and natural health tips from our doctors
//         </p>
//       </div>
//       <Link
//         to="/blog"
//         className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-300 flex items-center space-x-2"
//       >
//         <span>Read More</span>
//         <ArrowRight className="w-5 h-5" />
//       </Link>
//     </div>

//     {/* Cards in grid layout (no scrollbars) */}
//     <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
//       {blogPosts.map((post, index) => (
//         <motion.article
//           key={post.id}
//           initial={{ y: 50, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           transition={{ delay: index * 0.1 }}
//           viewport={{ once: true }}
//           className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
//         >
//           <div className="relative overflow-hidden">
//             <img
//               src={post.image}
//               alt={post.title}
//               className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
//             />
//             <div className="absolute top-4 left-4">
//               <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
//                 {post.category}
//               </span>
//             </div>
//           </div>
//           <div className="p-6">
//             <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
//               <span>{post.readTime}</span>
//               <span>•</span>
//               <span>{post.date}</span>
//             </div>
//             <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
//               {post.title}
//             </h3>
//             <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
//             <div className="flex items-center justify-between">
//               <span className="text-sm text-gray-500">By {post.author}</span>
//               <Link
//                 to={`/blog/${post.id}`}
//                 className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
//               >
//                 <span>Read More</span>
//                 <ArrowRight className="w-4 h-4" />
//               </Link>
//             </div>
//           </div>
//         </motion.article>
//       ))}
//     </div>
//   </div>
// </section>


//       {/* Promotional Banner */}
      
//     </div>
//   );
// };

// export default HomePage;



// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { ChevronLeft, ChevronRight, Star, Award, Shield, Truck, HeartHandshake, Users, Clock, UserCheck, Heart, Play, ArrowRight, CheckCircle, TrendingUp, Leaf, ChevronDown } from 'lucide-react';
// import ProductCard from '../components/ProductCard';
// import { mockProducts, categories, blogPosts, whyChooseUsPoints, testimonials, diseases, advertisements } from '../data/mockData';
// import { motion, AnimatePresence } from 'framer-motion';


// // Icon mapping for dynamic rendering
// const iconMap = {
//   UserCheck,
//   Clock,
//   Users,
//   Heart,
//   Shield,
//   Award,
//   Leaf
// };


  
// const HomePage: React.FC = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);
//   const [currentAd, setCurrentAd] = useState(0);
//   const [openDropdown, setOpenDropdown] = useState<string | null>(null);

//   const heroSlides = [
//     {
//       id: 1,
//       title: 'Natural Healing for Every Disease',
//       subtitle: 'Discover the power of Homoeopathy with our comprehensive range of natural remedies for 20+ diseases',
//       image: 'https://images.pexels.com/photos/3683083/pexels-photo-3683083.jpeg?auto=compress&cs=tinysrgb&w=1200',
//       cta: 'Explore Diseases',
//       link: '/diseases',
//       secondaryCta: 'Shop Products',
//       secondaryLink: '/products'
//     },
//     {
//       id: 2,
//       title: 'Expert Homoeopathic Care',
//       subtitle: 'Consult with certified practitioners who specialize in treating chronic diseases naturally',
//       image: 'https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=1200',
//       cta: 'Find Your Disease',
//       link: '/diseases',
//       secondaryCta: 'Book Consultation',
//       secondaryLink: '/consultation'
//     },
//     {
//       id: 3,
//       title: 'Premium Natural Remedies',
//       subtitle: 'Shop from our extensive collection of FDA-approved Homoeopathic medicines with free shipping',
//       image: 'https://images.pexels.com/photos/4099271/pexels-photo-4099271.jpeg?auto=compress&cs=tinysrgb&w=1200',
//       cta: 'Shop Now',
//       link: '/products',
//       secondaryCta: 'Learn More',
//       secondaryLink: '/about'
//     }
//   ];

//   const diseases = [
//   { id: "d1", name: "Asthma", categoryId: "c1", description: "A condition that affects breathing and airways." },
//   { id: "d2", name: "Bronchitis", categoryId: "c1", description: "Inflammation of the bronchial tubes." },
//   { id: "d3", name: "Eczema", categoryId: "c2", description: "A skin condition causing itchiness and rashes." }
// ];

// const team = [
//   {
//     name: 'Dr. Sarah Wilson',
//     role: 'Chief Medical Officer',
//     image: 'public/images/femaleDoc.jpeg',
//   },
//   {
//     name: 'Dr. Michael Chen',
//     role: 'Senior Homoeopath',
//     image: 'public/images/Digital.jpeg',
//   },
//   {
//     name: 'Dr. Emily Johnson',
//     role: 'Women\'s Health Specialist',
//     image: 'public/images/download.jpeg',
//   },
// ];


//   const featuredProducts = mockProducts.filter(product => product.isFeatured);
//   const bestSellers = mockProducts.filter(product => product.isBestSeller);
//   const saleProducts = mockProducts.filter(product => product.isOnSale);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [heroSlides.length]);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, []);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentAd((prev) => (prev + 1) % advertisements.length);
//     }, 3000);
//     return () => clearInterval(timer);
//   }, []);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
//   };

//   const groupedDiseases = diseases.reduce((acc, disease) => {
//     if (!acc[disease.category]) {
//       acc[disease.category] = [];
//     }
//     acc[disease.category].push(disease);
//     return acc;
//   }, {} as Record<string, typeof diseases>);

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Hero Section */}
//       <section className="relative h-screen overflow-hidden">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={currentSlide}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//             className="absolute inset-0"
//           >
//             <img
//               src={heroSlides[currentSlide].image}
//               alt={heroSlides[currentSlide].title}
//               className="w-full h-full object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
//             <div className="absolute inset-0 flex items-center justify-center">
//               <div className="text-center text-white max-w-4xl px-4">
//                 <motion.h1 
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.2 }}
//                   className="text-5xl md:text-7xl font-bold mb-6 font-heading"
//                 >
//                   {heroSlides[currentSlide].title}
//                 </motion.h1>
//                 <motion.p 
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.4 }}
//                   className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed"
//                 >
//                   {heroSlides[currentSlide].subtitle}
//                 </motion.p>
//                 <motion.div
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.6 }}
//                   className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
//                 >
//                   <Link
//                     to={heroSlides[currentSlide].link}
//                     className="inline-flex items-center space-x-2 bg-[#8B1538] hover:bg-[#7A1230] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
//                   >
//                     <span>{heroSlides[currentSlide].cta}</span>
//                     <ArrowRight className="w-5 h-5" />
//                   </Link>
//                   {heroSlides[currentSlide].secondaryCta && (
//                     <Link
//                       to={heroSlides[currentSlide].secondaryLink!}
//                       className="inline-flex items-center space-x-2 border-2 border-white text-white hover:bg-white hover:text-[#8B1538] px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
//                     >
//                       <span>{heroSlides[currentSlide].secondaryCta}</span>
//                     </Link>
//                   )}
//                 </motion.div>
                
//                 {/* Trust Indicators */}
//                 <motion.div
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ delay: 0.8 }}
//                   className="mt-12 flex items-center justify-center space-x-8 text-white/80"
//                 >
//                   <div className="flex items-center space-x-2">
//                     <CheckCircle className="w-5 h-5" />
//                     <span className="text-sm">FDA Approved</span>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <Users className="w-5 h-5" />
//                     <span className="text-sm">50,000+ Patients</span>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <Award className="w-5 h-5" />
//                     <span className="text-sm">15+ Years Experience</span>
//                   </div>
//                 </motion.div>
//               </div>
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         {/* Navigation Arrows */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
//         >
//           <ChevronLeft className="w-6 h-6 text-white" />
//         </button>
//         <button
//           onClick={nextSlide}
//           className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
//         >
//           <ChevronRight className="w-6 h-6 text-white" />
//         </button>

//         {/* Slide Indicators */}
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
//           {heroSlides.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 index === currentSlide ? 'bg-white' : 'bg-white/50'
//               }`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Seasonal Advertisements Carousel */}
//       <section className="py-8 bg-gradient-to-r from-pink-50 to-red-50">
//         <div className="container mx-auto px-4">
//           <div className="relative overflow-hidden rounded-3xl">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentAd}
//                 initial={{ opacity: 0, x: 100 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -100 }}
//                 transition={{ duration: 0.5 }}
//                 className="relative"
//               >
//                 <Link to={advertisements[currentAd].link}>
//                   <div className="relative h-48 md:h-64 bg-gradient-to-r from-[#8B1538] to-[#A01B4A] rounded-3xl overflow-hidden">
//                     <img
//                       src={advertisements[currentAd].image}
//                       alt={advertisements[currentAd].title}
//                       className="absolute inset-0 w-full h-full object-cover"
//                     />
//                     <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
//                       <div>
//                         <h2 className="text-3xl md:text-4xl font-bold mb-2">{advertisements[currentAd].title}</h2>
//                         <p className="text-xl mb-4">{advertisements[currentAd].subtitle}</p>
//                         <p className="text-lg opacity-90">{advertisements[currentAd].description}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               </motion.div>
//             </AnimatePresence>
            
//             {/* Ad Indicators */}
//             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
//               {advertisements.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentAd(index)}
//                   className={`w-2 h-2 rounded-full transition-all duration-300 ${
//                     index === currentAd ? 'bg-white' : 'bg-white/50'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Diseases Navigation Section */}

   


//     {/* Heading */}
//    <section className="bg-white py-16">
//   <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
    
//     {/* Left Side - Consultation Advantages */}
//     <div>
//       <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//         Homoeo-EN-LIVE <span className="text-blue-900">CONSULTATION</span> ADVANTAGES
//       </h2>
//       <p className="text-gray-700 font-light mb-8 max-w-xl">
//         Each day, over 200 patients engage in conversations with a <span className='text-[#8B1538] font-semibold'> Homoeo-en-live </span>
//        doctor to uncover 
//         the underlying causes of their health concerns and receive tailored treatment right at their doorstep. 
//         Here are the factors contributing to the trust of millions worldwide.
//       </p>

//       <div className="grid grid-cols-3 md:grid-cols-3 gap-10">
//         {/* Advantage 1 */}
//         <div className="bg-white p-4 shadow-md rounded text-center">
//           <img src="public/images/client.png" alt="Happy Patients" className="mx-auto h-16 mb-2" />
//           <h3 className="text-[#8B1538] font-bold text-lg">2,00,000+</h3>
//           <p className="text-sm text-gray-600">Happy Patients</p>
//         </div>
        
//         {/* Advantage 2 */}
//         <div className="bg-white p-4 shadow-md rounded text-center">
//           <img src="public/images/doctor.png" alt="Certified Doctors" className="mx-auto h-16 mb-2" />
//           <h3 className="text-[#8B1538] font-bold text-lg">Certified</h3>
//           <p className="text-sm text-gray-600">Doctors</p>
//         </div>

//         {/* Advantage 3 */}
//         <div className="bg-white p-4 shadow-md rounded text-center">
//           <img src="public/images/natural.png" alt="Safe & Natural" className="mx-auto h-16 mb-2" />
//           <h3 className="text-[#8B1538] font-bold text-lg">100%</h3>
//           <p className="text-sm text-gray-600">Safe & Natural</p>
//         </div>

       
//       </div>
//     </div>

//     {/* Right Side - Appointment Form */}
//     <div className="bg-white p-8 shadow-xl rounded-md w-full max-w-md mx-auto">
//       <h3 className="text-xl font-bold text-white text-center bg-blue-800 py-3 rounded mb-6">
//         GET AN APPOINTMENT
//       </h3>
//       <form className="space-y-4">
//         <input type="text" placeholder="Name *" className="w-full border border-gray-300 p-3 rounded" />
//         <input type="email" placeholder="Email address *" className="w-full border border-gray-300 p-3 rounded" />
        
//         <select className="w-full border border-gray-300 p-3 rounded" required>
//   <option value="" disabled selected>Suffering from</option>
//   <option>Kidney Disease</option>
//   <option>Respiratory Disease</option>
//   <option>Liver</option>
//   <option>Male Infertility</option>
//   <option>Skin</option>
//   <option>Hair Fall</option>
//   <option>Diabetes</option>
//   <option>Migraine</option>
//   <option>Piles</option>
//   <option>Skin Pigmentation</option>
//   <option>Thyroid</option>
//   <option>PCOS & PCOD</option>
//   <option>Weight Loss</option>
//   <option>Weight Gain</option>
//   <option>Other Problems</option>
// </select>


//         <div className="flex gap-2">
//           <select className="w-1/3 border border-gray-300 p-3 rounded">
//             <option>India (+91)</option>
//             <option>USA (+1)</option>
//             <option>UK (+44)</option>
//           </select>
//           <input type="tel" placeholder="Your Number *" className="w-2/3 border border-gray-300 p-3 rounded" />
//         </div>

//         <textarea placeholder="Message" rows="3" className="w-full border border-gray-300 p-3 rounded"></textarea>

//         <button
//           type="submit"
//           className="w-full bg-[#8B1538] text-white font-semibold py-3 rounded hover:bg-[#7A1230] transition"
//         >
//           BOOK AN APPOINTMENT
//         </button>
//       </form>
//     </div>
//   </div>
// </section>




//       {/* Why Choose Us */}
   



// <section className="py-20 bg-white">
//   <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

//     {/* Left: Animated Image */}
//     <motion.div
//       initial={{ opacity: 0, x: -30 }}
//       whileInView={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.6 }}
//       className="flex justify-center"
//     >
//       <div className="w-[380px] h-[380px] md:w-[500px] md:h-[460px] overflow-hidden ">
//         <img
//           src="public/images/design.png"
//           alt="Consultation"
//           className="w-full h-full object-cover hover:shadow-2xl"
//         />
//       </div>
//     </motion.div>

//     {/* Right: Text Content */}
//     <motion.div
//       initial={{ opacity: 0, x: 30 }}
//       whileInView={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.6 }}
//     >
//       <h2 className="text-4xl md:text-5xl font-extrabold text-[#8B1538] mb-2 leading-tight font-heading">
//         Homoeo-en-live
//       </h2>
//       <h3 className="text-xl font-semibold text-red-500 italic mb-5">
//         Your Trusted Health Partner
//       </h3>

//       <p className="text-md text-gray-700 font-medium mb-4 leading-relaxed">
//         <span className="font-semibold text-[#8B1538]">Bharat Homoeopathy</span> has provided effective Homoeopathic natural solutions to patients across India, utilizing both online and offline modalities.
//       </p>

//       <p className="text-gray-800 leading-relaxed text-base md:text-[17px]">
//         <span className="font-semibold text-[#8B1538]">Homoeo-en-live</span>, India's leading Homoeopathic hospital, addresses the root cause of conditions while restoring overall health and well-being. We specialize in providing personalized remedies based on each patient's needs.
//         <br /><br />
//         We offer a non-invasive, side-effect-free approach to chronic illness care. Our experts treat various conditions including:
//         <span className="block mt-3 text-[#8B1538] font-semibold">
//           Kidney Failure, Liver Failure, Psoriasis, Vitiligo, Azoospermia, Varicocele, Oligospermia, Asthma, COPD, Hydrocele,
//           Female Issues, Parkinson's, Paralysis, IBS, and Heart Disease.
//         </span>
//       </p>
//     </motion.div>

//   </div>
// </section>



//       {/* Featured Products */}
                   
// <section className="py-20 bg-[#8B1538]">
//   <div className="container mx-auto px-6">
//     {/* Section Heading */}
//     <div className="text-center mb-16">
//       <h2 className="text-4xl font-extrabold text-yellow-200 mb-6 leading-tight">
//         Our Treatments
//       </h2>
//       <p className="text-lg text-white max-w-3xl mx-auto leading-relaxed text-center">
//         With a legacy of helping thousands recover from chronic conditions, Homoeo-En-live is your
//         trusted health partner. Our team of doctors, dietitians, and wellness experts provide ethical,
//         natural, and effective care — treating from the root with personalized remedies.
//       </p>
//     </div>

//     {/* Remedy Cards */}
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//       {[
//         {
//           title: "Liver",
//           description:
//             "The liver is an essential organ that breaks down food, cleanses the body, and synthesises essential proteins. It frequently cleanses the body's toxic substances by disintegrating them into smaller byproducts.",
//           image: "public/images/organ.png",
//         },
//         {
//           title: "Skin",
//           description:
//             "In Skin Diseases, most patients trust Homoeopathy for long-term treatment; its main aim is to cure the excess histamine releases, which is the primary root cause of skin diseases.",
//           image: "public/images/Skin.png",
//         },
//         {
//           title: "Respiratory",
//           description:
//             "Respiratory diseases typically affect the respiratory system of the human body. These diseases can affect the life of patients physically or psychologically. The reason for these diseases is varied countries to country.",
//           image: "public/images/respiratry.png",
//         },
//         {
//           title: "Female Problems",
//           description:
//             "Discover expert advice on managing female health problems, from hormonal imbalances and menstrual disorders to reproductive health and menopause.",
//           image: "public/images/female.png",
//         },
//         {
//           title: "Dibetes",
//           description:
//             "Thousands of diabetic patients have received treatment at Bharat Homoeopathy. which provides care to patients with Type 1 and Type 2 diabetes who have had the disease for more than five years.",
//           image: "public/images/dibetes.png",
//         },
//         {
//           title: "Migrane",
//           description:
//             "Migraine shows very minimal signs in the beginning. It starts from some primary symptoms like irritation, nervousness, and headaches.",
//           image: "public/images/migrane.png",
//         },
//       ].map((item, index) => (
//         <div
//           key={index}
//           className="bg-[#f5f5eb] rounded-t-[80px] rounded-b-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-between"
//         >
//           <div className="text-center">
//             <img
//               src={item.image}
//               alt={item.title}
//               className="mx-auto w-20 h-20 mb-6 object-contain drop-shadow-sm"
//             />
//             <h3 className="text-xl font-bold text-[#8B1538] mb-3">{item.title}</h3>
//             <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>
//           </div>
//           <div className="mt-6">
//             <Link
//               to="/products"
//               className="inline-block bg-[#7A1230] text-white px-6 py-2 rounded-full hover:bg-[#6B0F28] hover:shadow-md transition-all duration-300 text-sm font-medium"
//             >
//               View Products
//             </Link>
//           </div>
//         </div>
//       ))}
//     </div>

//     {/* View More Button */}
//     <div className="mt-12 text-center">
//       <Link
//         to="/diseases"
//         className="inline-block bg-yellow-200 text-[#8B1538] font-semibold px-8 py-3 rounded-full shadow-md hover:bg-yellow-300 hover:shadow-lg transition-all duration-300"
//       >
//         View More Treatments
//       </Link>
//     </div>
//   </div>
// </section>



//       {/* Categories Section */}
 
//      <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
//   <div className="container mx-auto px-4 text-center">
//     <h2 className="text-4xl font-bold text-[#8B1538] mb-4">Meet Our Experts</h2>
//     <p className="text-lg text-[#A01B4A] mb-12 max-w-2xl mx-auto">
//       Our certified Homoeopathic doctors guide your healing journey with expertise and care.
//     </p>

//     <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
//       {team.map((doctor, index) => (
//         <motion.div
//           key={index}
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
//           className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 ease-in-out"
//         >
//           {/* Doctor Image */}
//           <div className="overflow-hidden   rounded-3xl">
//             <img
//               src={doctor.image}
//               alt={doctor.name}
//               className="w-full  h-64 object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:brightness-105"
//             />
//           </div>

//           {/* Slide-up Info */}
//           <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md py-4 px-6 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out rounded-t-3xl">
//             <h3 className="text-lg font-semibold text-[#8B1538]">{doctor.name}</h3>
//             <p className="text-sm text-gray-600">{doctor.role}</p>
//           </div>
//         </motion.div>
//       ))}
//     </div>
//   </div>
// </section>







//       {/* Sale Products Section */}
//             <section className="py-20 bg-white">
//   <div className="container mx-auto px-4">
//     {/* Header */}
//     <div className="flex flex-col md:flex-row items-center justify-between mb-14 gap-6 md:gap-0">
//       <div>
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           className="flex items-center space-x-4 mb-4"
//         >
//           <div className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-bold text-sm animate-pulse">
//             SALE
//           </div>
//           <h2 className="text-4xl font-bold text-gray-900 font-heading">
//             Limited Time Offers
//           </h2>
//         </motion.div>
//         <p className="text-lg md:text-xl text-gray-600">
//           Don't miss out on these amazing deals
//         </p>
//       </div>

//       <Link
//         to="/products?sale=true"
//         className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-105"
//       >
//         <span>View All Offers</span>
//         <ArrowRight className="w-5 h-5" />
//       </Link>
//     </div>

//     {/* Product Grid */}
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
//       {saleProducts.map((product, index) => (
//         <motion.div
//           key={product.id}
//           initial={{ y: 40, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           transition={{ delay: index * 0.07, type: "spring", stiffness: 90 }}
//           viewport={{ once: true }}
//         >
//           <div className="group bg-white p-4 rounded-xl shadow hover:shadow-xl hover:ring-2 hover:ring-red-400/40 transition duration-300 relative">
//             {/* Discount Badge */}
//             <div className="absolute top-2 left-2 bg-[#8B1538] text-white text-xs font-semibold px-2 py-0.5 rounded shadow">
//               -{product.discount}%
//             </div>

//             {/* Product Image */}
//             <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-xl transition-transform duration-300 transform group-hover:scale-105">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-full object-contain"
//               />
//             </div>

//             {/* Product Name */}
//             <h3 className="text-center text-sm font-semibold text-gray-800 mb-1 group-hover:text-[#8B1538] transition">
//               {product.name}
//             </h3>

//             {/* Rating */}
//             <div className="flex justify-center items-center text-yellow-400 text-sm mb-1">
//               {'★'.repeat(Math.floor(product.rating))}
//               {'☆'.repeat(5 - Math.floor(product.rating))}
//               <span className="ml-1 text-gray-500 text-xs">({product.reviews})</span>
//             </div>

//             {/* Price */}
//             <div className="text-center text-sm mb-1">
//               <span className="line-through text-gray-400">₹{product.originalPrice}</span>{' '}
//               <span className="text-red-600 font-bold">₹{product.salePrice}</span>
//             </div>

//             {/* Savings */}
//             <p className="text-xs text-[#8B1538] text-center mb-3">
//               You Save: ₹{product.saving}
//             </p>

//             {/* Button */}
//             {product.inStock ? (
//               <button className="w-full bg-[#8B1538] hover:bg-[#7A1230] text-white text-sm font-semibold py-2 px-4 rounded-full flex items-center justify-center gap-2 transition hover:scale-105 duration-300">
//                 Add to cart
//               </button>
//             ) : (
//               <button className="w-full bg-red-400 text-white text-sm font-semibold py-2 px-4 rounded-full cursor-not-allowed opacity-70">
//                 Out of Stock
//               </button>
//             )}
//           </div>
//         </motion.div>
//       ))}
//     </div>
//   </div>
// </section>
 






//       {/* Testimonials */}
       

// <section className="relative py-16 bg-pink-100 text-white overflow-hidden">
//   <div className="container mx-auto px-4">

//     {/* Soft Background Flares */}
//     <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
//       <div className="absolute w-72 h-72 bg-pink-300/20 rounded-full blur-[120px] top-[-3rem] left-[-3rem] animate-pulse"></div>
//       <div className="absolute w-64 h-64 bg-red-200/20 rounded-full blur-[100px] bottom-[-3rem] right-[-3rem] animate-ping"></div>
//     </div>

//     {/* Heading */}
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       className="text-center mb-14 relative z-10"
//     >
//       <h2 className="text-3xl md:text-4xl font-semibold font-serif mb-3 tracking-tight text-[#8B1538]">
//         💬 What Our Patients Say
//       </h2>
//       <p className="text-sm md:text-base text-[#7A1230] max-w-xl mx-auto">
//         Real healing journeys, shared by those who trusted Homoeopathy.
//       </p>
//     </motion.div>

//     {/* Testimonial Card */}
//     <div className="max-w-2xl mx-auto relative z-10">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={currentTestimonial}
//           initial={{ opacity: 0, scale: 0.95, y: 30 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.95, y: -30 }}
//           transition={{ duration: 0.6, ease: 'easeOut' }}
//           className="relative bg-[#8B1538] text-white backdrop-blur-lg rounded-2xl px-6 py-10 shadow-xl hover:shadow-2xl transition-all text-center border border-white/10"
//         >
//           {/* Avatar */}
//           <div className="relative mx-auto w-20 h-20 mb-4">
//             <div className="absolute inset-0 rounded-full bg-pink-500 blur-lg opacity-30 animate-spin-slow z-0"></div>
//             <img
//               src={testimonials[currentTestimonial].image}
//               alt={testimonials[currentTestimonial].name}
//               className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md relative z-10"
//             />
//           </div>

//           {/* Stars */}
//           <div className="flex justify-center mb-3 space-x-1">
//             {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
//               <Star key={i} className="w-4 h-4 text-yellow-300 fill-yellow-300" />
//             ))}
//           </div>

//           {/* Feedback */}
//           <blockquote className="text-sm italic text-white/90 font-light mb-4 leading-relaxed max-w-lg mx-auto">
//             "{testimonials[currentTestimonial].feedback}"
//           </blockquote>

//           {/* Name & Info */}
//           <div className="text-white text-sm space-y-0.5">
//             <p className="font-medium">{testimonials[currentTestimonial].name}</p>
//             <p className="text-white">{testimonials[currentTestimonial].condition}</p>
//             <p className="text-white text-xs">{testimonials[currentTestimonial].location}</p>
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {/* Dots */}
//       <div className="flex justify-center mt-6 space-x-2">
//         {testimonials.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentTestimonial(index)}
//             className={`w-3 h-3 rounded-full transition-all duration-300 ${
//               index === currentTestimonial
//                 ? 'bg-[#8B1538] scale-110'
//                 : 'bg-[#8B1538]/30 hover:bg-[#8B1538]/60'
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   </div>
// </section>




//       {/* Stats Section */}
    

//       {/* Health Blog Preview */}

// <section className="py-16 bg-gray-50">
//   <div className="container mx-auto px-4">
//     {/* Header */}
//     <div className="flex flex-wrap items-center justify-between mb-12 gap-4">
//       <div>
//         <h2 className="text-4xl font-bold text-gray-900 mb-4 font-heading">
//           Health & Wellness Blog
//         </h2>
//         <p className="text-xl text-gray-600">
//           Expert insights and natural health tips from our doctors
//         </p>
//       </div>
//       <Link
//         to="/blog"
//         className="bg-[#8B1538] hover:bg-[#7A1230] text-white px-6 py-3 rounded-full font-semibold transition-colors duration-300 flex items-center space-x-2"
//       >
//         <span>Read More</span>
//         <ArrowRight className="w-5 h-5" />
//       </Link>
//     </div>

//     {/* Cards in grid layout (no scrollbars) */}
//     <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
//       {blogPosts.map((post, index) => (
//         <motion.article
//           key={post.id}
//           initial={{ y: 50, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           transition={{ delay: index * 0.1 }}
//           viewport={{ once: true }}
//           className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
//         >
//           <div className="relative overflow-hidden">
//             <img
//               src={post.image}
//               alt={post.title}
//               className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
//             />
//             <div className="absolute top-4 left-4">
//               <span className="bg-[#8B1538] text-white px-3 py-1 rounded-full text-sm font-medium">
//                 {post.category}
//               </span>
//             </div>
//           </div>
//           <div className="p-6">
//             <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
//               <span>{post.readTime}</span>
//               <span>•</span>
//               <span>{post.date}</span>
//             </div>
//             <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#8B1538] transition-colors">
//               {post.title}
//             </h3>
//             <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
//             <div className="flex items-center justify-between">
//               <span className="text-sm text-gray-500">By {post.author}</span>
//               <Link
//                 to={`/blog/${post.id}`}
//                 className="text-[#8B1538] hover:text-[#7A1230] font-medium flex items-center space-x-1"
//               >
//                 <span>Read More</span>
//                 <ArrowRight className="w-4 h-4" />
//               </Link>
//             </div>
//           </div>
//         </motion.article>
//       ))}
//     </div>
//   </div>
// </section>


//       {/* Promotional Banner */}
      
//     </div>
//   );
// };

// export default HomePage;


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star, Award, Shield, Truck, HeartHandshake, Users, Clock, UserCheck, Heart, Play, ArrowRight, CheckCircle, TrendingUp, Leaf, ChevronDown, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts, categories, blogPosts, whyChooseUsPoints, testimonials, diseases, advertisements } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';


// Icon mapping for dynamic rendering
const iconMap = {
  UserCheck,
  Clock,
  Users,
  Heart,
  Shield,
  Award,
  Leaf
};


  
const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentAd, setCurrentAd] = useState(0);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);


// ⬇️ inside your component, after `useState`



  const heroSlides = [
    {
      id: 1,
      title: 'Natural Healing for Every Disease',
      subtitle: 'Discover the power of Homoeopathy with our comprehensive range of natural remedies for 20+ diseases',
      image: 'https://images.pexels.com/photos/3683083/pexels-photo-3683083.jpeg?auto=compress&cs=tinysrgb&w=1200',
      cta: 'Explore Diseases',
      link: '/diseases',
      secondaryCta: 'Shop Products',
      secondaryLink: '/products'
    },
    {
      id: 2,
      title: 'Expert Homoeopathic Care',
      subtitle: 'Consult with certified practitioners who specialize in treating chronic diseases naturally',
      image: 'https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=1200',
      cta: 'Find Your Disease',
      link: '/diseases',
      secondaryCta: 'Book Consultation',
      secondaryLink: '/consultation'
    },
    {
      id: 3,
      title: 'Premium Natural Remedies',
      subtitle: 'Shop from our extensive collection of FDA-approved Homoeopathic medicines with free shipping',
      image: 'https://cdcssl.ibsrv.net/ibimg/smb/1360x906_80/webmgr/1q/p/y/iStock-511603596.jpg.webp?5a4d177f27055cda3a107c1d858298d0',
      cta: 'Shop Now',
      link: '/products',
      secondaryCta: 'Learn More',
      secondaryLink: '/about'
    }
  ];

  const diseases = [
  { id: "d1", name: "Asthma", categoryId: "c1", description: "A condition that affects breathing and airways." },
  { id: "d2", name: "Bronchitis", categoryId: "c1", description: "Inflammation of the bronchial tubes." },
  { id: "d3", name: "Eczema", categoryId: "c2", description: "A skin condition causing itchiness and rashes." }
];

const team = [
  {
    name: 'Dr. Vibhu Malhotra',
    role: 'Homoeopathic Physician and Consultant',
    image: '/Images/dr.vibhu.jpg',
      className: 'w-32 h-32 rounded-full object-cover'
    
  },
  {
    name: 'Dr. Yashika Malhotra',
    role: 'Senior Homoeopathic Consultant',
    image: '/Images/dr.yashika.jpeg',
      className: 'w-32 h-32 rounded-full object-cover'
  },
  {
    name: 'Dr. Kanika Arora Malhotra',
    role: 'Senior Homoeopathic Consultant & Paediatrician',
    image: '/Images/dr.kanika.jpg',
      className: 'w-32 h-32 rounded-full object-cover',
  },
];


  const featuredProducts = mockProducts.filter(product => product.isFeatured);
  const bestSellers = mockProducts.filter(product => product.isBestSeller);
  const saleProducts = mockProducts.filter(product => product.isOnSale);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  }, 5000); // change every 5 seconds

  return () => clearInterval(interval);
}, [testimonials.length]);


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAd((prev) => (prev + 1) % advertisements.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const groupedDiseases = diseases.reduce((acc, disease) => {
    if (!acc[disease.category]) {
      acc[disease.category] = [];
    }
    acc[disease.category].push(disease);
    return acc;
  }, {} as Record<string, typeof diseases>);

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          {/* Floating Particles */}
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                animate={{
                  y: [0, -100, 0],
                  x: [0, Math.sin(i) * 50, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  left: `${10 + i * 15}%`,
                  top: `${20 + i * 10}%`,
                }}
              />
            ))}
          </div>

          {/* Geometric Shapes */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 right-20 w-32 h-32 border-2 border-white/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 left-20 w-24 h-24 border-2 border-white/5 rounded-lg transform rotate-45"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              className="w-full h-full object-cover"
            />
            
            {/* Enhanced Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            
            {/* Animated Content Container */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white max-w-5xl px-6">
                
                {/* Floating Badge */}
                <motion.div
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="inline-flex items-center space-x-2 bg-[#8B1538]/20 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span className="text-sm font-medium text-white/90">Trusted by 200,000+ Patients</span>
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                </motion.div>

                {/* Main Title with Enhanced Animation */}
                <motion.h1 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                  className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-heading leading-tight"
                >
                  <span className="block">
                    {heroSlides[currentSlide].title.split(' ').map((word, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="inline-block mr-4"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                </motion.h1>

                {/* Subtitle with Typewriter Effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="mb-10"
                >
                  <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 leading-relaxed max-w-4xl mx-auto font-light">
                    {heroSlides[currentSlide].subtitle}
                  </p>
                </motion.div>

                {/* Enhanced CTA Buttons */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12"
                >
                  <Link
                    to={heroSlides[currentSlide].link}
                    className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-[#8B1538] to-[#A01B4A] hover:from-[#7A1230] hover:to-[#8B1538] text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-500 hover:scale-105 hover:shadow-2xl overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">{heroSlides[currentSlide].cta}</span>
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
                  </Link>
                  
                  {heroSlides[currentSlide].secondaryCta && (
                    <Link
                      to={heroSlides[currentSlide].secondaryLink!}
                      className="group relative inline-flex items-center space-x-3 border-2 border-white/50 text-white hover:bg-white hover:text-[#8B1538] px-10 py-4 rounded-full text-lg font-semibold transition-all duration-500 backdrop-blur-sm hover:scale-105 hover:shadow-xl"
                    >
                      <span>{heroSlides[currentSlide].secondaryCta}</span>
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5"
                      >
                        <Play className="w-5 h-5" />
                      </motion.div>
                    </Link>
                  )}
                </motion.div>
                
                {/* Enhanced Trust Indicators */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="flex flex-wrap items-center justify-center gap-8 text-white/80"
                >
                  {[
                    { icon: CheckCircle, text: "FDA Approved", color: "text-green-300" },
                    { icon: Users, text: "200,000+ Patients", color: "text-blue-300" },
                    { icon: Award, text: "15+ Years Experience", color: "text-yellow-300" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.2 + index * 0.1, type: "spring", stiffness: 200 }}
                      className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20"
                    >
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                      <span className="text-sm font-medium">{item.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Enhanced Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 group"
        >
          <div className="bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-4 transition-all duration-300 border border-white/20 group-hover:scale-110">
            <ChevronLeft className="w-6 h-6 text-white group-hover:text-white/90" />
          </div>
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 group"
        >
          <div className="bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-4 transition-all duration-300 border border-white/20 group-hover:scale-110">
            <ChevronRight className="w-6 h-6 text-white group-hover:text-white/90" />
          </div>
        </button>

        {/* Enhanced Slide Indicators */}
        {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="relative group"
            >
              <div className={`w-12 h-1 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white' 
                  : 'bg-white/40 group-hover:bg-white/60'
              }`} />
              {index === currentSlide && (
                <motion.div
                  layoutId="activeSlide"
                  className="absolute -top-1 -left-1 w-14 h-3 rounded-full border-2 border-white/60"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div> */}

        {/* Scroll Down Indicator */}
        {/* <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-16 left-1/2 transform -translate-x-1/2 hidden md:block"
        >
        </motion.div> */}
      </section>

      {/* Seasonal Advertisements Carousel */}
      <section className="py-8 bg-gradient-to-r from-pink-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentAd}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <Link to={advertisements[currentAd].link}>
                  <div className="relative h-48 md:h-64 bg-gradient-to-r from-[#8B1538] to-[#A01B4A] rounded-3xl overflow-hidden">
                    <img
                      src={advertisements[currentAd].image}
                      alt={advertisements[currentAd].title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
                      <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">{advertisements[currentAd].title}</h2>
                        <p className="text-xl mb-4">{advertisements[currentAd].subtitle}</p>
                        <p className="text-lg opacity-90">{advertisements[currentAd].description}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
            
            {/* Ad Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {advertisements.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentAd(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentAd ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Diseases Navigation Section */}

   


    {/* Heading */}
   <section className="bg-white py-16">
  <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
    
    {/* Left Side - Consultation Advantages */}
    <div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Homoeo-EN-LIVE <span className="text-blue-900">CONSULTATION</span> ADVANTAGES
      </h2>
      <p className="text-gray-700 font-light mb-8 max-w-xl">
        Each day, over 200 patients engage in conversations with a <span className='text-[#8B1538] font-semibold'> Homoeo-en-live </span>
       doctor to uncover 
        the underlying causes of their health concerns and receive tailored treatment right at their doorstep. 
        Here are the factors contributing to the trust of millions worldwide.
      </p>

      <div className="grid grid-cols-3 md:grid-cols-3 gap-10">
        {/* Advantage 1 */}
        <div className="bg-white p-4 shadow-md rounded text-center">
          <img src="public/images/client.png" alt="Happy Patients" className="mx-auto h-16 mb-2" />
          <h3 className="text-[#8B1538] font-bold text-lg">2,00,000+</h3>
          <p className="text-sm text-gray-600">Happy Patients</p>
        </div>
        
        {/* Advantage 2 */}
        <div className="bg-white p-4 shadow-md rounded text-center">
          <img src="public/images/doctor.png" alt="Certified Doctors" className="mx-auto h-16 mb-2" />
          <h3 className="text-[#8B1538] font-bold text-lg">Certified</h3>
          <p className="text-sm text-gray-600">Doctors</p>
        </div>

        {/* Advantage 3 */}
        <div className="bg-white p-4 shadow-md rounded text-center">
          <img src="public/images/natural.png" alt="Safe & Natural" className="mx-auto h-16 mb-2" />
          <h3 className="text-[#8B1538] font-bold text-lg">100%</h3>
          <p className="text-sm text-gray-600">Safe & Natural</p>
        </div>

       
      </div>
    </div>

    {/* Right Side - Appointment Form */}
    <div className="bg-white p-8 shadow-xl rounded-md w-full max-w-md mx-auto">
      <h3 className="text-xl font-bold text-white text-center bg-blue-800 py-3 rounded mb-6">
        GET AN APPOINTMENT
      </h3>
      <form className="space-y-4">
        <input type="text" placeholder="Name *" className="w-full border border-gray-300 p-3 rounded" />
        <input type="email" placeholder="Email address *" className="w-full border border-gray-300 p-3 rounded" />
        
        <select className="w-full border border-gray-300 p-3 rounded" required>
  <option value="" disabled selected>Suffering from</option>
  <option>Kidney Disease</option>
  <option>Respiratory Disease</option>
  <option>Liver</option>
  <option>Male Infertility</option>
  <option>Skin</option>
  <option>Hair Fall</option>
  <option>Diabetes</option>
  <option>Migraine</option>
  <option>Piles</option>
  <option>Skin Pigmentation</option>
  <option>Thyroid</option>
  <option>PCOS & PCOD</option>
  <option>Weight Loss</option>
  <option>Weight Gain</option>
  <option>Other Problems</option>
</select>


        <div className="flex gap-2">
          <select className="w-1/3 border border-gray-300 p-3 rounded">
            <option>India (+91)</option>
            <option>USA (+1)</option>
            <option>UK (+44)</option>
          </select>
          <input type="tel" placeholder="Your Number *" className="w-2/3 border border-gray-300 p-3 rounded" />
        </div>

        <textarea placeholder="Message" rows="3" className="w-full border border-gray-300 p-3 rounded"></textarea>

        <button
          type="submit"
          className="w-full bg-[#8B1538] text-white font-semibold py-3 rounded hover:bg-[#7A1230] transition"
        >
          BOOK AN APPOINTMENT
        </button>
      </form>
    </div>
  </div>
</section>




      {/* Why Choose Us */}
   



<section className="py-20 bg-white">
  <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    {/* Left: Animated Image */}
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="flex justify-center"
    >
      <div className="w-[380px] h-[380px] md:w-[500px] md:h-[460px] overflow-hidden ">
        <img
          src="public/images/design.png"
          alt="Consultation"
          className="w-full h-full object-cover hover:shadow-2xl"
        />
      </div>
    </motion.div>

    {/* Right: Text Content */}
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-4xl md:text-5xl font-extrabold text-[#8B1538] mb-2 leading-tight font-heading">
        Homoeo-en-live
      </h2>
      <h3 className="text-xl font-semibold text-red-500 italic mb-5">
        Healthy Heart Transforming Life 
      </h3>

      <p className="text-md text-gray-700 font-medium mb-4 leading-relaxed">
        <span className="font-semibold text-[#8B1538]">Bharat Homoeopathy</span> has provided effective Homoeopathic natural solutions to patients across India, utilizing both online and offline modalities.
      </p>

      <p className="text-gray-800 leading-relaxed text-base md:text-[17px]">
        <span className="font-semibold text-[#8B1538]">Homoeo-en-live</span>, India's leading Homoeopathic hospital, addresses the root cause of conditions while restoring overall health and well-being. We specialize in providing personalized remedies based on each patient's needs.
        <br /><br />
        We offer a non-invasive, side-effect-free approach to chronic illness care. Our experts treat various conditions including:
        <span className="block mt-3 text-[#8B1538] font-semibold">
          Kidney Failure, Liver Failure, Psoriasis, Vitiligo, Azoospermia, Varicocele, Oligospermia, Asthma, COPD, Hydrocele,
          Female Issues, Parkinson's, Paralysis, IBS, and Heart Disease.
        </span>
      </p>
    </motion.div>

  </div>
</section>



      {/* Featured Products */}
                   
<section className="py-20 bg-[#8B1538]">
  <div className="container mx-auto px-6">
    {/* Section Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-extrabold text-yellow-200 mb-6 leading-tight">
        Our Treatments
      </h2>
      <p className="text-lg text-white max-w-3xl mx-auto leading-relaxed text-center">
        With a legacy of helping thousands recover from chronic conditions, Homoeo-En-live is your
        trusted health partner. Our team of doctors, dietitians, and wellness experts provide ethical,
        natural, and effective care — treating from the root with personalized remedies.
      </p>
    </div>

    {/* Remedy Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {[
        {
          title: "Liver",
          description:
            "The liver is an essential organ that breaks down food, cleanses the body, and synthesises essential proteins. It frequently cleanses the body's toxic substances by disintegrating them into smaller byproducts.",
          image: "public/images/organ.png",
        },
        {
          title: "Skin",
          description:
            "In Skin Diseases, most patients trust Homoeopathy for long-term treatment; its main aim is to cure the excess histamine releases, which is the primary root cause of skin diseases.",
          image: "public/images/Skin.png",
        },
        {
          title: "Respiratory",
          description:
            "Respiratory diseases typically affect the respiratory system of the human body. These diseases can affect the life of patients physically or psychologically. The reason for these diseases is varied countries to country.",
          image: "public/images/respiratry.png",
        },
        {
          title: "Female Problems",
          description:
            "Discover expert advice on managing female health problems, from hormonal imbalances and menstrual disorders to reproductive health and menopause.",
          image: "public/images/female.png",
        },
        {
          title: "Dibetes",
          description:
            "Thousands of diabetic patients have received treatment at Bharat Homoeopathy. which provides care to patients with Type 1 and Type 2 diabetes who have had the disease for more than five years.",
          image: "public/images/dibetes.png",
        },
        {
          title: "Migrane",
          description:
            "Migraine shows very minimal signs in the beginning. It starts from some primary symptoms like irritation, nervousness, and headaches.",
          image: "public/images/migrane.png",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-[#f5f5eb] rounded-t-[80px] rounded-b-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-between"
        >
          <div className="text-center">
            <img
              src={item.image}
              alt={item.title}
              className="mx-auto w-20 h-20 mb-6 object-contain drop-shadow-sm"
            />
            <h3 className="text-xl font-bold text-[#8B1538] mb-3">{item.title}</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>
          </div>
          <div className="mt-6">
            <Link
              to="/products"
              className="inline-block bg-[#7A1230] text-white px-6 py-2 rounded-full hover:bg-[#6B0F28] hover:shadow-md transition-all duration-300 text-sm font-medium"
            >
              View Products
            </Link>
          </div>
        </div>
      ))}
    </div>

    {/* View More Button */}
    <div className="mt-12 text-center">
      <Link
        to="/diseases"
        className="inline-block bg-yellow-200 text-[#8B1538] font-semibold px-8 py-3 rounded-full shadow-md hover:bg-yellow-300 hover:shadow-lg transition-all duration-300"
      >
        View More Treatments
      </Link>
    </div>
  </div>
</section>



      {/* Categories Section */}
 
     <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-4xl font-bold text-[#8B1538] mb-4">Meet Our Experts</h2>
    <p className="text-lg text-[#A01B4A] mb-12 max-w-2xl mx-auto">
      Our certified Homoeopathic doctors guide your healing journey with expertise and care.
    </p>

    <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
      {team.map((doctor, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
          className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 ease-in-out"
        >
          {/* Doctor Image */}
          <div className="overflow-hidden rounded-3xl h-64 w-full flex items-center justify-center bg-white">
  <img
    src={doctor.image}
    alt={doctor.name}
    className="h-full w-auto object-contain transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:brightness-105"
  />
</div>


          {/* Slide-up Info */}
          <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md py-4 px-6 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out rounded-t-3xl">
            <h3 className="text-lg font-semibold text-[#8B1538]">{doctor.name}</h3>
            <p className="text-sm text-gray-600">{doctor.role}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>






      {/* Sale Products Section */}
            <section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="flex flex-col md:flex-row items-center justify-between mb-14 gap-6 md:gap-0">
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center space-x-4 mb-4"
        >
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-bold text-sm animate-pulse">
            SALE
          </div>
          <h2 className="text-4xl font-bold text-gray-900 font-heading">
            Limited Time Offers
          </h2>
        </motion.div>
        <p className="text-lg md:text-xl text-gray-600">
          Don't miss out on these amazing deals
        </p>
      </div>

      <Link
        to="/products?sale=true"
        className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-105"
      >
        <span>View All Offers</span>
        <ArrowRight className="w-5 h-5" />
      </Link>
    </div>

    {/* Product Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
      {saleProducts.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.07, type: "spring", stiffness: 90 }}
          viewport={{ once: true }}
        >
          <div className="group bg-white p-4 rounded-xl shadow hover:shadow-xl hover:ring-2 hover:ring-red-400/40 transition duration-300 relative">
            {/* Discount Badge */}
            <div className="absolute top-2 left-2 bg-[#8B1538] text-white text-xs font-semibold px-2 py-0.5 rounded shadow">
              -{product.discount}%
            </div>

            {/* Product Image */}
            <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-xl transition-transform duration-300 transform group-hover:scale-105">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Product Name */}
            <h3 className="text-center text-sm font-semibold text-gray-800 mb-1 group-hover:text-[#8B1538] transition">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex justify-center items-center text-yellow-400 text-sm mb-1">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
              <span className="ml-1 text-gray-500 text-xs">({product.reviews})</span>
            </div>

            

            {/* Savings */}
          
            {/* Button */}
            {product.inStock ? (
              <button className="w-full bg-[#8B1538] hover:bg-[#7A1230] text-white text-sm font-semibold py-2 px-4 rounded-full flex items-center justify-center gap-2 transition hover:scale-105 duration-300">
                Add to cart
              </button>
            ) : (
              <button className="w-full bg-red-400 text-white text-sm font-semibold py-2 px-4 rounded-full cursor-not-allowed opacity-70">
                Out of Stock
              </button>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>
 






      {/* Testimonials */}
       

<section className="relative py-16 bg-gradient-to-br from-[#5A0E1B] via-[#7A1230] to-[#8B1538] text-white overflow-hidden">
  <div className="container mx-auto px-4">

    {/* Strong Background Flares */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute w-72 h-72 bg-red-500/20 rounded-full blur-[120px] top-[-3rem] left-[-3rem] animate-pulse"></div>
      <div className="absolute w-64 h-64 bg-rose-600/20 rounded-full blur-[100px] bottom-[-3rem] right-[-3rem] animate-ping"></div>
    </div>

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-14 relative z-10"
    >
      <h2 className="text-3xl md:text-4xl font-semibold font-serif mb-3 tracking-tight text-white drop-shadow-lg">
        💬 What Our Patients Say
      </h2>
      <p className="text-sm md:text-base text-rose-200 max-w-xl mx-auto">
        Real healing journeys, shared by those who trusted Homoeopathy.
      </p>
    </motion.div>

    {/* Testimonial Card */}
    <div className="max-w-2xl mx-auto relative z-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTestimonial}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative bg-gradient-to-tr from-white/90 via-rose-100/80 to-white/90 text-[#8B1538] backdrop-blur-xl rounded-2xl px-6 py-10 shadow-2xl hover:shadow-[0_0_40px_rgba(255,200,200,0.6)] transition-all text-center border border-rose-200/50"
        >
          {/* Avatar */}
          <div className="relative mx-auto w-20 h-20 mb-4">
            <div className="absolute inset-0 rounded-full bg-red-400 blur-lg opacity-40 animate-spin-slow z-0"></div>
            <img
              src={testimonials[currentTestimonial].image}
              alt={testimonials[currentTestimonial].name}
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md relative z-10"
            />
          </div>

          {/* Stars */}
          <div className="flex justify-center mb-3 space-x-1">
            {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400 drop-shadow-md" />
            ))}
          </div>

          {/* Feedback */}
          <blockquote className="text-sm italic text-[#7A1230] font-light mb-4 leading-relaxed max-w-lg mx-auto">
            "{testimonials[currentTestimonial].feedback}"
          </blockquote>

          {/* Name & Info */}
          <div className="text-sm space-y-0.5 text-[#8B1538]">
            <p className="font-medium">{testimonials[currentTestimonial].name}</p>
            <p className="text-[#A51E47]">{testimonials[currentTestimonial].condition}</p>
            <p className="text-[#B72A52] text-xs">{testimonials[currentTestimonial].location}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTestimonial(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentTestimonial
                ? "bg-[#8B1538] scale-125 animate-pulse shadow-md"
                : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  </div>
</section>





      {/* Stats Section */}
    

      {/* Health Blog Preview */}

<section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    {/* Header */}
    <div className="flex flex-wrap items-center justify-between mb-12 gap-4">
      <div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4 font-heading">
          Health & Wellness Blog
        </h2>
        <p className="text-xl text-gray-600">
          Expert insights and natural health tips from our doctors
        </p>
      </div>
      <Link
        to="/blog"
        className="bg-[#8B1538] hover:bg-[#7A1230] text-white px-6 py-3 rounded-full font-semibold transition-colors duration-300 flex items-center space-x-2"
      >
        <span>Read More</span>
        <ArrowRight className="w-5 h-5" />
      </Link>
    </div>

    {/* Cards in grid layout (no scrollbars) */}
    <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {blogPosts.map((post, index) => (
        <motion.article
          key={post.id}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
        >
          <div className="relative overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-[#8B1538] text-white px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
              <span>{post.readTime}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#8B1538] transition-colors">
              {post.title}
            </h3>
            <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">By {post.author}</span>
              <Link
                to={`/blog/${post.id}`}
                className="text-[#8B1538] hover:text-[#7A1230] font-medium flex items-center space-x-1"
              >
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </div>
</section>


      {/* Promotional Banner */}
      
    </div>
  );
};

export default HomePage;
