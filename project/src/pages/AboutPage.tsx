



// import  React , { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from "framer-motion";

// import { Heart, Award, Users, Clock, Leaf, Shield } from 'lucide-react';
// import './AboutUs.css';

// const heroDoctors = [
//   { name: "Dr. Anjali Verma", experience: "Certified Homeopathy Doctor | 15+ Years of Healing" },
//   { name: "Dr. Amit Sharma", experience: "Senior Homeopathy Specialist | 12+ Years of Healing" },
//   { name: "Dr. Neha Verma", experience: "Expert Homeopathy Consultant | 10+ Years of Healing" },
// ];

// const stats = [
//   { icon: Users, label: 'Happy Customers', value: '50,000+' },
//   { icon: Award, label: 'Years of Excellence', value: '15+' },
//   { icon: Heart, label: 'Products Available', value: '500+' },
//   { icon: Clock, label: 'Expert Doctors', value: '25+' },
// ];

// const values = [
//   {
//     icon: Leaf,
//     title: 'Natural Healing',
//     description: 'We believe in the power of nature to heal and restore balance to the body, mind, and spirit.',
//   },
//   {
//     icon: Shield,
//     title: 'Quality Assurance',
//     description: 'Every product is carefully tested and certified to ensure the highest standards of purity and potency.',
//   },
//   {
//     icon: Heart,
//     title: 'Compassionate Care',
//     description: 'We focus on understanding each individual\'s needs to provide personalized solutions.',
//   },
//   {
//     icon: Users,
//     title: 'Expert Guidance',
//     description: 'Our team brings decades of experience in classical homeopathy and holistic care.',
//   },
// ];

// const AboutPage = () => {
//    const [current, setCurrent] = useState(0);

//   // Auto-scroll every 3 seconds
//  useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent(prev => (prev === heroDoctors.length - 1 ? 0 : prev + 1));
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);


//   return (
//     <div id='about' className= "min-h-screen bg-gray-50">

//       {/* Hero Section */}
//       <section
//       className="relative bg-cover bg-center bg-no-repeat py-24 pt-20 h-[400px] w-full"
//       style={{
//         backgroundImage: `url('public/images/homopathy.jpeg')`,
//       }}
//     >
//       <div className="absolute inset-0" />

//       <div className="relative z-10 container mx-auto px-6 max-w-4xl text-center">
//         {/* Animated Name */}
//         <AnimatePresence mode="wait">
//           <motion.h1
//             key={current}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -30 }}
//             transition={{ duration: 0.8 }}
//             className="text-4xl md:text-5xl font-bold mb-4"
//             style={{ color: '#8B1538' }}
//           >
//             {heroDoctors[current].name}
//           </motion.h1>
//         </AnimatePresence>

//         {/* Animated Experience */}
//         <AnimatePresence mode="wait">
//           <motion.p
//             key={current + "-exp"}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.8 }}
//             className="text-xl md:text-2xl font-medium mb-2"
//             style={{ color: '#8B1538' }}
//           >
//             {heroDoctors[current].experience}
//           </motion.p>
//         </AnimatePresence>

//         <p className="text-lg md:text-xl mt-4 leading-relaxed" style={{ color: '#8B1538' }}>
//           Transforming lives with natural, personalized homeopathic care — safe, gentle, and effective.
//         </p>

//         <div className="mt-6 mx-auto h-1 w-24 rounded-full opacity-70" style={{ backgroundColor: '#8B1538' }} />
//       </div>
//     </section>

//       {/* Stats Section */}
//       <section className="py-10 bg-white">
//         <div className="container mx-auto px-2">
//           <div className="text-center mb-10">
//             <h2 className="text-4xl font-semibold mb-2" style={{ color: '#8B1538' }}>Our Impact</h2>
//             <p className="text-xl text-gray-500 mt-1">
//               Empowering health naturally — trusted by thousands.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
//             {stats.map((stat, index) => (
//               <motion.div
//                 key={stat.label}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 <div className="relative w-14 h-14 mx-auto mb-3">
//                   <div className="absolute inset-0 rounded-full opacity-20 blur-xl" style={{ backgroundColor: '#8B1538' }} />
//                   <div className="w-full h-full flex items-center justify-center rounded-full z-10 relative" style={{ backgroundColor: '#FDEEEE' }}>
//                     <stat.icon className="w-6 h-6" style={{ color: '#8B1538' }} />
//                   </div>
//                 </div>

//                 <div className="text-2xl font-semibold" style={{ color: '#8B1538' }}>
//                   {stat.value}
//                 </div>

//                 <div className="text-sm" style={{ color: '#8B1538' }}>{stat.label}</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Our Story */}
//       <section className="relative py-20 bg-white overflow-hidden">
//         <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
//           <motion.div
//             initial={{ opacity: 0, x: -40 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7 }}
//           >
//             <h2 className="text-4xl font-extrabold mb-6 leading-tight" style={{ color: '#8B1538' }}>
//               Our Story: Rooted in Healing 🌱
//             </h2>

//             <p className="text-lg text-gray-700 mb-4 font-medium">
//               Since 2009, <span className='text-[#8B1538]'>Homeo-en-live</span> has championed personalized, natural wellness.
//             </p>

//             <ul className="space-y-3 text-gray-700 text-base leading-relaxed list-disc list-inside">
//               {[
//                 "Grew from a small clinic to a global homeopathic movement",
//                 "We treat causes, not just symptoms — holistically",
//                 "Technology-powered care delivered to your doorstep"
//               ].map((item, i) => (
//                 <motion.li
//                   key={i}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.2, duration: 0.6 }}
//                 >
//                   {item}
//                 </motion.li>
//               ))}
//             </ul>

//             <div className="mt-6 h-1 w-24 rounded-full" style={{ backgroundColor: '#8B1538' }} />
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: 60 }}
//             animate={{ opacity: 1, x: 0 }}
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.5, type: "spring" }}
//             className="flex justify-center pr-6 lg:pr-16 relative"
//           >
//             <motion.img
//               src="https://www.pmrihomeo.com/wp-content/uploads/2023/01/Why-Homeopathy-Tablets-are-Sweet.jpg"
//               alt="Our Story"
//               className="w-[800px] h-auto object-contain"
//               animate={{ y: [0, -10, 0] }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 repeatType: "loop",
//                 ease: "easeInOut"
//               }}
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* Core Values */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
//             <h2 className="text-4xl font-bold mb-4" style={{ color: '#8B1538' }}>Our Core Values</h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">The principles we stand by, every step of the way.</p>
//           </motion.div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {values.map((value, index) => (
//               <motion.div key={value.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="flex items-start space-x-4 p-6 rounded-xl" style={{ backgroundColor: '#FDEEEE' }}>
//                 <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#FDEEEE' }}>
//                   <value.icon className="w-6 h-6" style={{ color: '#8B1538' }} />
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
//                   <p className="text-gray-600">{value.description}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Mission */}
//       <section className="py-16 text-white text-center" style={{ backgroundColor: '#8B1538' }}>
//         <div className="container mx-auto px-4 max-w-4xl">
//           <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold mb-6">Our Mission</motion.h2>
//           <p className="text-xl mb-8">
//             "To empower individuals and families with natural, safe, and effective pathic solutions that support holistic wellness."
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <a href="/consultation" className="px-8 py-4 rounded-lg font-semibold" style={{ backgroundColor: '#FFFFFF', color: '#8B1538' }}>Start Your Journey</a>
//             <a href="/products" className="border-2 border-white px-8 py-4 rounded-lg font-semibold text-white hover:bg-white hover:text-[#8B1538]">Explore Products</a>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default AboutPage;




import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Award, Heart, Clock, Leaf, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import './AboutUs.css';

// Images
const heroImage = '/Images/aboutusheroimage.jpg';
const defaultImage = '/Images/homopathy.jpeg';
const drKanikaImg = '/Images/dr.kanika.jpg';
const drYashikaImg = '/Images/dr.yashika.jpeg';
const drVibhuImg = '/Images/dr.vibhu.jpg';
const clinicImg1 = '/Images/clinic1.jpg';
const clinicImg2 = '/Images/clinic2.jpg';

// Hero Doctors for animation (from first file)
const heroDoctors = [
  { name: "Dr. Vibhu Malhotra", experience: "Homoeopathic Physician and Consultant | 15+ Years of Healing" },
  { name: "Dr. Yashika Arora Malhotra", experience: "Senior Homoeopathic Consultant | 10+ Years of Healing" },
  { name: "Dr. Kanika Malhotra", experience: "Senior Homoeopathic Consultant & Paediatrician | 15+ Years of Healing" },
];

// Detailed Doctors Data (from second file)
const doctorsData = [
  {
    id: 1,
    name: 'Dr. Vibhu Malhotra',
    specialization: 'Homoeopathic Physician and Consultant',
    degree: 'BHMS, M.D (Hom), DNHE, PGDHA PG(Hom.)London',
    experience: 15,
    phone: '+91-8377882733',
    email: 'drvibhumalhotra@gmail.com',
    rating: 4.9,
    reviews: 234,
    price: 500,
    images: [drVibhuImg, drYashikaImg, drKanikaImg, defaultImage]
  },
  {
    id: 2,
    name: 'Dr. Yashika Arora Malhotra',
    specialization: 'Senior Homoeopathic Consultant',
    degree: 'BHMS, M.D.(Hom.), DHNE',
    experience: 10,
    phone: '+91-9717478833',
    email: 'dryashikaaroramalhotra@gmail.com',
    rating: 4.9,
    reviews: 156,
    price: 500,
    images: [drYashikaImg, drVibhuImg, drKanikaImg, defaultImage]
  },
  {
    id: 3,
    name: 'Dr. Kanika Malhotra',
    specialization: 'Senior Homoeopathic Consultant & Paediatrician',
    degree: 'BHMS, M.D (Hom)',
    experience: 15,
    phone: '+91-9818478822',
    email: 'dr.kanikam09@gmail.com',
    rating: 4.8,
    reviews: 189,
    price: 500,
    images: [drKanikaImg, drVibhuImg, drYashikaImg, defaultImage]
  },
];

// Clinics Data with proper Google Maps URLs
const clinicsData = [
  {
    id: 1,
    name: 'HOMEO-EN-LIVE Homoeopathic Clinic',
    address: 'Baddi, Himachal Pradesh, India',
    timing: 'Mon–Sat: 6:00 AM – 9:00 PM, Sun: Closed',
    phone1: '097174 78833',
    phone2: '+91 83778 87733',
    email1: 'dryashikaaroramalhotra@gmail.com',
    email2: 'drvibhumalhotra@gmail.com',
    mapUrl: 'https://maps.google.com/?q=HOMEO-EN-LIVE+Homoeopathic+Clinic+Baddi+Himachal+Pradesh',
    images: [
      "https://images.unsplash.com/photo-1631248055158-edec7a3c072b?q=80&w=861&auto=format&fit=crop"
    ]
  },
  {
    id: 2,
    name: 'VM Medicare',
    address: '103, Kirti Deep Building DDA Commercial Complex, Nangal Raya, New Delhi, Delhi 110046',
    timing: 'Contact for timings',
    phone1: '9818478822',
    phone2: '',
    email1: '',
    email2: '',
    mapUrl: 'https://maps.google.com/?q=103+Kirti+Deep+Building+DDA+Commercial+Complex+Nangal+Raya+New+Delhi+110046',
    images: [
      "https://images.unsplash.com/photo-1746549859851-770ee2361e6c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0"
    ]
  },
  {
    id: 3,
    name: 'VM Medicare Pharmacy',
    address: 'Shop No.11, DDA MARKET, A5B A5C, Block A 5B, Possangipur, Janakpuri, Delhi, 110058',
    timing: 'Contact for timings',
    phone1: '+91 83778 87733',
    phone2: '9717478833',
    email1: '',
    email2: '',
    mapUrl: 'https://maps.google.com/?q=Shop+No.11+DDA+MARKET+A5B+A5C+Block+A5B+Possangipur+Janakpuri+Delhi+110058',
    images: [
      "https://images.unsplash.com/photo-1519494140681-8b17d830a3e9?q=80&w=400&auto=format&fit=crop"
    ]
  }
];

// Core Values (enhanced from both files)
const values = [
  {
    icon: Leaf,
    title: 'Natural Healing',
    description: 'We believe in the power of nature to heal and restore balance to the body, mind, and spirit.',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Every product is carefully tested and certified to ensure the highest standards of purity and potency.',
  },
  {
    icon: Heart,
    title: 'Compassionate Care',
    description: 'We focus on understanding each individual\'s needs to provide personalized solutions.',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Our team brings decades of experience in classical homeopathy and holistic care.',
  },
];

// Custom Slider Component
const CustomSlider = ({ images, name, autoplay = false }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % images.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [images.length, autoplay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full">
      <div className="relative h-96 overflow-hidden rounded-xl">
        <img
          src={images[currentSlide]}
          alt={`${name} ${currentSlide + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>
      
      {images.length > 1 && (
        <>
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const Counter = ({ end }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const stepTime = Math.abs(Math.floor(2000 / end));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [end]);
  return <span>{count}</span>;
};

// Doctor Card Component
const DoctorCard = ({ doctor, onClick }) => (
  <motion.div 
    className="bg-white rounded-2xl shadow-lg cursor-pointer p-6 hover:shadow-xl transition-all duration-300" 
    onClick={onClick} 
    whileHover={{ scale: 1.05 }}
  >
    <img 
      src={doctor.images[0]} 
      alt={doctor.name} 
      className="w-full h-72 object-cover rounded-xl mb-4" 
    />
    <div className="text-center">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{doctor.name}</h3>
      <p className="text-gray-700 text-sm mb-1">{doctor.specialization}</p>
      <p className="text-gray-600 text-sm mb-2">{doctor.degree}</p>
      <p className="text-[#8B1538] font-semibold mb-2">{doctor.experience}+ years experience</p>
      <p className="text-gray-700 mb-1">{doctor.phone}</p>
      <a 
        href={`mailto:${doctor.email}`} 
        className="text-[#8B1538] hover:text-[#7A1230] font-semibold mt-1 block transition-colors"
      >
        {doctor.email}
      </a>
      <p className="mt-3 font-bold text-[#8B1538] text-lg">₹{doctor.price} | Online</p>
      <div className="flex items-center justify-center mt-2">
        <span className="text-yellow-400 text-lg">{"★".repeat(Math.floor(doctor.rating))}</span>
        <span className="ml-2 text-gray-600">{doctor.rating} ({doctor.reviews} reviews)</span>
      </div>
    </div>
  </motion.div>
);

// Hero Section with Animated Names - REDUCED HEIGHT
const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev === heroDoctors.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-16 pt-20 h-[350px] w-full flex items-center justify-center"
      style={{
        backgroundImage: `url('public/Images/homoeopathy.jpeg')`,
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 container mx-auto px-6 max-w-4xl text-center">
        <AnimatePresence mode="wait">
          <motion.h1
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold mb-4 text-white"
          >
            {heroDoctors[current].name}
          </motion.h1>
        </AnimatePresence>

        <p className="text-base md:text-lg mt-4 leading-relaxed text-white">
          Transforming lives with natural, personalized homeopathic care — safe, gentle, and effective.
        </p>

        <div className="mt-6 mx-auto h-1 w-24 rounded-full bg-white opacity-70" />
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: 50000 },
    { icon: Award, label: 'Years of Excellence', value: 15 },
    { icon: Heart, label: 'Products Available', value: 500 },
    { icon: Clock, label: 'Expert Doctors', value: 25 },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-[#8B1538]">Our Impact</h2>
          <p className="text-xl text-gray-600">
            Empowering health naturally — trusted by thousands.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full bg-[#8B1538] opacity-20 blur-xl" />
                <div className="w-full h-full flex items-center justify-center rounded-full bg-[#FDEEEE] relative z-10">
                  <stat.icon className="w-8 h-8 text-[#8B1538]" />
                </div>
              </div>

              <div className="text-3xl font-bold text-[#8B1538] mb-2">
                <Counter end={stat.value} />
                {stat.label === 'Happy Customers' && '+'}
                {stat.label === 'Years of Excellence' && '+'}
                {stat.label === 'Products Available' && '+'}
                {stat.label === 'Expert Doctors' && '+'}
              </div>

              <div className="text-sm text-[#8B1538] font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Story Section
const StorySection = () => (
  <section className="py-20 bg-gray-50 overflow-hidden">
    <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-4xl font-extrabold mb-6 leading-tight text-[#8B1538]">
          Our Story: Rooted in Healing 🌱
        </h2>

        <p className="text-lg text-gray-700 mb-4 font-medium">
          Since 2009, <span className='text-[#8B1538] font-bold'>Homeo-en-live</span> has championed personalized, natural wellness.
        </p>

        <ul className="space-y-3 text-gray-700 text-base leading-relaxed list-disc list-inside">
          {[
            "Grew from a small clinic to a global homeopathic movement",
            "We treat causes, not just symptoms — holistically",
            "Technology-powered care delivered to your doorstep"
          ].map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>

        <div className="mt-6 h-1 w-24 rounded-full bg-[#8B1538]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="flex justify-center pr-6 lg:pr-16 relative"
      >
        <motion.img
          src="https://www.pmrihomeo.com/wp-content/uploads/2023/01/Why-Homeopathy-Tablets-are-Sweet.jpg"
          alt="Our Story"
          className="w-[800px] h-auto object-contain"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </div>
  </section>
);

// Core Values Section
const CoreValuesSection = () => (
  <section className="py-16 bg-white">
    <div className="container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold mb-4 text-[#8B1538]">Our Core Values</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          The principles we stand by, every step of the way.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {values.map((value, index) => (
          <motion.div 
            key={value.title} 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: index * 0.1 }} 
            className="flex items-start space-x-4 p-6 rounded-xl bg-[#FDEEEE] hover:shadow-lg transition-shadow duration-300"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-white shadow-sm">
              <value.icon className="w-6 h-6 text-[#8B1538]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Doctors Section
const DoctorsSection = () => {
  const [popupDoctor, setPopupDoctor] = useState(null);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6 text-[#8B1538]">Our Expert Doctors</h2>
        <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
          Meet our experienced homeopathic physicians providing personalized care with decades of combined expertise.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {doctorsData.map(doc => (
            <DoctorCard 
              key={doc.id} 
              doctor={doc} 
              onClick={() => setPopupDoctor(doc)} 
            />
          ))}
        </div>

        {popupDoctor && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              exit={{ scale: 0 }}
              className="bg-white rounded-3xl p-8 max-w-4xl w-full overflow-hidden shadow-xl relative max-h-[90vh] overflow-y-auto"
            >
              <button 
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors" 
                onClick={() => setPopupDoctor(null)}
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="mb-6">
                <CustomSlider 
                  images={popupDoctor.images} 
                  name={popupDoctor.name}
                  autoplay={true}
                />
              </div>
              
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4 text-[#8B1538]">{popupDoctor.name}</h2>
                <p className="text-gray-600 text-lg mb-2">{popupDoctor.specialization}</p>
                <p className="text-gray-600 mb-3">{popupDoctor.degree}</p>
                <p className="text-[#8B1538] font-semibold text-lg mb-3">{popupDoctor.experience}+ years experience</p>
                <p className="text-gray-700 mb-2">{popupDoctor.phone}</p>
                <a 
                  href={`mailto:${popupDoctor.email}`} 
                  className="text-[#8B1538] hover:text-[#7A1230] font-semibold block mb-4 transition-colors"
                >
                  {popupDoctor.email}
                </a>
                <p className="text-2xl font-bold text-[#8B1538] mb-4">₹{popupDoctor.price} | Online Consultation</p>
                <div className="flex items-center justify-center">
                  <span className="text-yellow-400 text-xl">{"★".repeat(Math.floor(popupDoctor.rating))}</span>
                  <span className="ml-2 text-gray-600 text-lg">{popupDoctor.rating} ({popupDoctor.reviews} reviews)</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

// Clinic Card Component - REMOVED POPUP FUNCTIONALITY
const ClinicCard = ({ clinic }) => (
  <motion.div 
    className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300" 
    whileHover={{ scale: 1.02 }}
  >
    <img 
      src={clinic.images[0]} 
      alt={clinic.name} 
      className="w-full h-80 object-cover rounded-xl mb-6" 
    />
    <div className="text-center">
      <h3 className="text-2xl font-bold mb-4 text-[#8B1538]">{clinic.name.toUpperCase()}</h3>
      <p className="text-gray-600 mb-3 text-left">{clinic.address}</p>
      <p className="text-gray-600 mb-3 text-left font-medium">⏰ {clinic.timing}</p>
      <p className="text-gray-700 font-medium mb-2 text-left">
        📞 {clinic.phone1}{clinic.phone2 && `, ${clinic.phone2}`}
      </p>
      {(clinic.email1 || clinic.email2) && (
        <p className="text-gray-700 mb-3 text-left">
          ✉️ {clinic.email1}{clinic.email2 && `, ${clinic.email2}`}
        </p>
      )}
      <a 
        href={clinic.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-[#8B1538] hover:text-[#7A1230] font-semibold transition-colors bg-[#FDEEEE] px-4 py-2 rounded-lg hover:bg-[#F5D5D5]"
      >
        📍 View on Google Maps
      </a>
    </div>
  </motion.div>
);

// Clinics Section - UPDATED TO REMOVE POPUP
const ClinicsSection = () => {
  const [currentClinic, setCurrentClinic] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentClinic(prev => (prev + 1) % clinicsData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6 text-[#8B1538]">Our Clinics</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Visit our well-equipped clinics for in-person consultations and comprehensive homeopathic care.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative overflow-hidden rounded-3xl">
            <motion.div
              key={currentClinic}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <ClinicCard clinic={clinicsData[currentClinic]} />
            </motion.div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-6">
            {clinicsData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentClinic(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentClinic === index ? 'bg-[#8B1538] scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Show all clinics in grid on larger screens */}
        
      </div>
    </section>
  );
};

// Mission Section
const MissionSection = () => (
  <section className="py-16 text-white text-center bg-[#8B1538]">
    <div className="container mx-auto px-6 max-w-4xl">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="text-4xl font-bold mb-6"
      >
        Our Mission
      </motion.h2>
      <p className="text-xl mb-8 leading-relaxed">
        "To empower individuals and families with natural, safe, and effective homeopathic solutions 
        that support holistic wellness and restore balance to mind, body, and spirit."
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a 
          href="/consultation" 
          className="px-8 py-4 rounded-lg font-semibold bg-white text-[#8B1538] hover:bg-gray-100 transition-colors"
        >
          Start Your Journey
        </a>
        <a 
          href="/products" 
          className="border-2 border-white px-8 py-4 rounded-lg font-semibold text-white hover:bg-white hover:text-[#8B1538] transition-colors"
        >
          Explore Products
        </a>
      </div>
    </div>
  </section>
);

// Main AboutPage Component
const AboutPage = () => (
  <div id="about" className="min-h-screen bg-white">
    <HeroSection />
    <StatsSection />
    <StorySection />
    <CoreValuesSection />
    <DoctorsSection />
    <ClinicsSection />
    <MissionSection />
  </div>
);

export default AboutPage;