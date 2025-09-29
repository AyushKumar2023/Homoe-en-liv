





// import React, { useState, useRef, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import {
//   Heart,
//   Search,
//   ShoppingBag,
//   User,
//   Menu,
//   X,
//   ChevronDown,
//   Phone,
//   MapPin,
//   Globe,
// } from "lucide-react";
// import { useApp } from "../contexts/AppContext";

// // ✅ Local import ensures the image is bundled and path-safe everywhere
// import logo from "../assets/logo.jpg";

// const Header: React.FC = () => {
//   const { state, dispatch } = useApp();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
//   const [isDiseasesOpen, setIsDiseasesOpen] = useState(false);
//   const [currentLanguage, setCurrentLanguage] = useState<
//     "EN" | "ES" | "FR" | "DE"
//   >("EN");
//   const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

//   const userMenuRef = useRef<HTMLDivElement>(null);
//   const diseasesMenuRef = useRef<HTMLDivElement>(null);

//   const cartItemCount = state.cart.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   const hideHeader = location.pathname === "/products";

//   // Sub-categories for each disease category (with correct route paths)
//   const diseaseSubCategories: Record<string, { name: string; path: string }[]> =
//     {
//       "hair-care": [
//         {
//           name: "Hair Fall Male",
//           path: "/diseases/hair-care/hair-fall-in-male",
//         },
//         {
//           name: "Hair Fall Female",
//           path: "/diseases/hair-care/hair-fall-in-female",
//         },
//       ],
//       "respiratory-health": [
//         { name: "Asthma", path: "/diseases/respiratory-health/asthma" },
//         { name: "Bronchitis", path: "/diseases/respiratory-health/bronchitis" },
//         {
//           name: "Chronic Cough",
//           path: "/diseases/respiratory-health/chronic-cough",
//         },
//         { name: "Pneumonia", path: "/diseases/respiratory-health/pneumonia" },
//         {
//           name: "Pulmonary Fibrosis",
//           path: "/diseases/respiratory-health/pulmonary-fibrosis",
//         },
//       ],
//       "skin-care": [
//         { name: "Acne Treatment", path: "/diseases/skin-care/acne-treatment" },
//         {
//           name: "Lipoma Treatment",
//           path: "/diseases/skin-care/lipoma-treatment",
//         },
//         {
//           name: "Psoriasis on Scalp",
//           path: "/diseases/skin-care/psoriasis-scalp-treatment",
//         },
//         {
//           name: "Urticaria (Hives)",
//           path: "/diseases/skin-care/urticaria-treatment",
//         },
//       ],
//       "urinary-kidney-health": [
//         {
//           name: "Kidney Stone",
//           path: "/diseases/urinary-kidney-health/kidney-stone",
//         },
//         {
//           name: "Chronic Kidney Disease",
//           path: "/diseases/urinary-kidney-health/chronic-kidney-disease",
//         },
//         {
//           name: "Renal Cyst",
//           path: "/diseases/urinary-kidney-health/renal-cyst",
//         },
//         {
//           name: "Urinary Tract Infection",
//           path: "/diseases/urinary-kidney-health/urinary-tract-infection",
//         },
//         {
//           name: "Proteinuria",
//           path: "/diseases/urinary-kidney-health/proteinuria",
//         },
//       ],
//       "womens-health": [
//         {
//           name: "Female Infertility",
//           path: "/diseases/womens-health/female-infertility",
//         },
//         { name: "PCOS/PCOD", path: "/diseases/womens-health/pcos-pcod" },
//         {
//           name: "Irregular Periods",
//           path: "/diseases/womens-health/irregular-periods",
//         },
//         {
//           name: "Uterine Fibroids",
//           path: "/diseases/womens-health/uterine-fibroids",
//         },
//       ],
//       "liver-health": [
//         { name: "Fatty Liver", path: "/diseases/liver-health/fatty-liver" },
//         {
//           name: "Liver Cirrhosis",
//           path: "/diseases/liver-health/liver-cirrhosis",
//         },
//         {
//           name: "Liver Fibrosis",
//           path: "/diseases/liver-health/liver-fibrosis",
//         },
//         {
//           name: "Liver Hepatitis",
//           path: "/diseases/liver-health/liver-hepatitis",
//         },
//       ],
//       "male-infertility": [
//         { name: "Azoospermia", path: "/diseases/male-infertility/azoospermia" },
//         { name: "Hydrocele", path: "/diseases/male-infertility/hydrocele" },
//         {
//           name: "Oligospermia",
//           path: "/diseases/male-infertility/Oligospermia",
//         },
//       ],
//     };

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         userMenuRef.current &&
//         !userMenuRef.current.contains(event.target as Node)
//       ) {
//         setIsUserMenuOpen(false);
//       }
//       if (
//         diseasesMenuRef.current &&
//         !diseasesMenuRef.current.contains(event.target as Node)
//       ) {
//         setIsDiseasesOpen(false);
//         setHoveredCategory(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const handleLogout = () => {
//     dispatch({ type: "LOGOUT" });
//     setIsUserMenuOpen(false);
//     navigate("/");
//   };

//   const languages = [
//     { code: "EN", name: "English" },
//     { code: "ES", name: "Español" },
//     { code: "FR", name: "Français" },
//     { code: "DE", name: "Deutsch" },
//   ] as const;

//   if (hideHeader) return null;

//   return (
//     <>
//       {/* Top Bar */}
//       <div className="bg-[#8B1538] text-white text-sm py-2">
//         <div className="container mx-auto px-4 flex justify-between items-center">
//           <div className="flex items-center space-x-6">
//             <div className="flex items-center space-x-2">
//               <Phone className="w-4 h-4" />
//               <span>+1 (555) 123-4567</span>
//             </div>
//             <div className="flex items-center space-x-2"></div>
//           </div>
//           <div className="flex items-center space-x-4">
//             <span>Free Shipping on Orders $399+</span>
//           </div>
//         </div>
//       </div>

//       {/* Main Header */}
//       <header className="bg-white shadow-md sticky top-0 z-50">
//         <div className="container mx-auto px-4">
//           <div className="flex items-center justify-between py-4">
//             {/* Logo */}
//             <Link
//               to="/"
//               className="flex items-center"
//               aria-label="Homoeo-en-live Home"
//             >
//               <img
//                 src="public/images/logo1.png"
//                 alt="Homoeo-en-live"
//                 className="h-10 w-16 sm:h-12 md:h-14 lg:h-16 lg:w-11  object-cover select-none"
//                 loading="eager"
//                 decoding="async"
//                 fetchPriority="high"
//               />
//             </Link>

//             {/* Search Bar */}
//             <div className="hidden md:flex flex-1 max-w-xl mx-8">
//               <div className="relative w-full">
//                 <input
//                   type="text"
//                   placeholder="Search for remedies, conditions, or brands..."
//                   className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-pink-200"
//                 />
//                 <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
//               </div>
//             </div>

//             {/* Actions */}
//             <div className="flex items-center space-x-4">
//               {/* User Menu */}
//               <div className="relative" ref={userMenuRef}>
//                 <button
//                   onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
//                   className="flex items-center space-x-1 text-gray-700 hover:text-[#8B1538]"
//                 >
//                   <User className="w-6 h-6" />
//                   <span className="hidden md:block">Account</span>
//                   <ChevronDown className="w-4 h-4" />
//                 </button>
//                 {isUserMenuOpen && (
//                   <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
//                     {state.user ? (
//                       <>
//                         <Link
//                           to="/dashboard"
//                           className="block px-4 py-2 hover:bg-gray-50"
//                         >
//                           My Dashboard
//                         </Link>
//                         <Link
//                           to="/orders"
//                           className="block px-4 py-2 hover:bg-gray-50"
//                         >
//                           My Orders
//                         </Link>
//                         <button
//                           onClick={handleLogout}
//                           className="w-full text-left px-4 py-2 hover:bg-gray-50"
//                         >
//                           Logout
//                         </button>
//                       </>
//                     ) : (
//                       <>
//                         <Link
//                           to="/login"
//                           className="block px-4 py-2 hover:bg-gray-50"
//                         >
//                           Login
//                         </Link>
//                         <Link
//                           to="/register"
//                           className="block px-4 py-2 hover:bg-gray-50"
//                         >
//                           Register
//                         </Link>
//                       </>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* Wishlist */}
//               <Link
//                 to="/wishlist"
//                 className="relative text-gray-700 hover:text-[#8B1538]"
//               >
//                 <Heart className="w-6 h-6" />
//                 {state.wishlist.length > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                     {state.wishlist.length}
//                   </span>
//                 )}
//               </Link>

//               {/* Cart */}
//               <Link
//                 to="/cart"
//                 className="relative text-gray-700 hover:text-[#8B1538]"
//               >
//                 <ShoppingBag className="w-6 h-6" />
//                 {cartItemCount > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                     {cartItemCount}
//                   </span>
//                 )}
//               </Link>

//               {/* Mobile Menu */}
//               <button
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 className="md:hidden"
//               >
//                 {isMenuOpen ? (
//                   <X className="w-6 h-6" />
//                 ) : (
//                   <Menu className="w-6 h-6" />
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Navigation */}
//           <nav className="hidden md:flex justify-center border-t border-gray-200 py-3">
//             <div className="flex items-center space-x-8">
//               <Link to="/" className="hover:text-[#8B1538]">
//                 Home
//               </Link>
//               <Link to="/about" className="hover:text-[#8B1538]">
//                 About Us
//               </Link>

//               {/* Diseases Link with Hover Dropdown */}
//               <div
//                 className="relative"
//                 ref={diseasesMenuRef}
//                 onMouseEnter={() => setIsDiseasesOpen(true)}
//                 onMouseLeave={() => {
//                   setIsDiseasesOpen(false);
//                   setHoveredCategory(null);
//                 }}
//               >
//                 <Link
//                   to="/diseases"
//                   className="flex items-center space-x-1 hover:text-[#8B1538]"
//                 >
//                   <span>Diseases</span>
//                   <ChevronDown className="w-4 h-4" />
//                 </Link>
//                 {isDiseasesOpen && (
//                   <div className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 z-50 min-w-max">
//                     <div className="relative">
//                       <div className="w-64 bg-gray-50">
//                         <div className="py-2">
//                           {/* Categories in Alphabetical Order */}
//                           <div className="relative">
//                             <Link
//                               to="/diseases/diabetes"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">Diabetes</span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/hair-care"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 border-b border-gray-200 transition-transform duration-200 transform hover:scale-105 rounded-md group"
//                               onMouseEnter={() =>
//                                 setHoveredCategory("hair-care")
//                               }
//                               onMouseLeave={() => setHoveredCategory(null)}
//                             >
//                               <span className="font-medium">Hair Care</span>
//                               <ChevronDown className="w-4 h-4 -rotate-90 text-gray-400" />
//                             </Link>
//                             {/* Hair Care Sub-dropdown */}
//                             {hoveredCategory === "hair-care" && (
//                               <div className="absolute top-0 left-full w-72 bg-white shadow-xl border border-gray-200 z-60">
//                                 <div className="py-2">
//                                   {diseaseSubCategories["hair-care"]?.map(
//                                     (subCategory, index) => (
//                                       <Link
//                                         key={index}
//                                         to={subCategory.path}
//                                         className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[#8B1538] border-b border-gray-100 last:border-b-0 transition-transform duration-200 transform hover:scale-105 rounded-md"
//                                       >
//                                         <span className="font-medium">
//                                           {subCategory.name}
//                                         </span>
//                                       </Link>
//                                     ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/heart-disease"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">Heart Disease</span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/irritable-bowel-syndrome"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">
//                                 Irritable Bowel Syndrome
//                               </span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/liver-health"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-transform duration-200 transform hover:scale-105 rounded-md group"
//                               onMouseEnter={() =>
//                                 setHoveredCategory("liver-health")
//                               }
//                               onMouseLeave={() => setHoveredCategory(null)}
//                             >
//                               <span className="font-medium">Liver Health</span>
//                               <ChevronDown className="w-4 h-4 -rotate-90 text-gray-400" />
//                             </Link>
//                             {/* Liver Health Sub-dropdown */}
//                             {hoveredCategory === "liver-health" && (
//                               <div className="absolute top-0 left-full w-72 bg-white shadow-xl border border-gray-200 z-60">
//                                 <div className="py-2">
//                                   {diseaseSubCategories["liver-health"]?.map(
//                                     (subCategory, index) => (
//                                       <Link
//                                         key={index}
//                                         to={subCategory.path}
//                                         className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[#8B1538] border-b border-gray-100 last:border-b-0 transition-transform duration-200 transform hover:scale-105 rounded-md"
//                                       >
//                                         <span className="font-medium">
//                                           {subCategory.name}
//                                         </span>
//                                       </Link>
//                                     ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/male-infertility"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 group transition-transform duration-200 transform hover:scale-105 rounded-md"
//                               onMouseEnter={() =>
//                                 setHoveredCategory("male-infertility")
//                               }
//                               onMouseLeave={() => setHoveredCategory(null)}
//                             >
//                               <span className="font-medium">
//                                 Male Infertility
//                               </span>
//                               <ChevronDown className="w-4 h-4 -rotate-90 text-gray-400" />
//                             </Link>
//                             {/* Male Infertility Sub-dropdown */}
//                             {hoveredCategory === "male-infertility" && (
//                               <div className="absolute top-0 left-full w-72 bg-white shadow-xl border border-gray-200 z-60">
//                                 <div className="py-2">
//                                   {diseaseSubCategories[
//                                     "male-infertility"
//                                   ]?.map((subCategory, index) => (
//                                     <Link
//                                       key={index}
//                                       to={subCategory.path}
//                                       className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[#8B1538] border-b border-gray-100 last:border-b-0 transition-transform duration-200 transform hover:scale-105 rounded-md"
//                                     >
//                                       <span className="font-medium">
//                                         {subCategory.name}
//                                       </span>
//                                     </Link>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/migraine"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">Migraine</span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/paralysis"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">Paralysis</span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/parkinson-disease"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">
//                                 Parkinson's Disease
//                               </span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/piles"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">Piles</span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/respiratory-health"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 border-b border-gray-200 transition-transform duration-200 transform hover:scale-105 rounded-md group"
//                               onMouseEnter={() =>
//                                 setHoveredCategory("respiratory-health")
//                               }
//                               onMouseLeave={() => setHoveredCategory(null)}
//                             >
//                               <span className="font-medium">
//                                 Respiratory Health
//                               </span>
//                               <ChevronDown className="w-4 h-4 -rotate-90 text-gray-400" />
//                             </Link>
//                             {/* Respiratory Health Sub-dropdown */}
//                             {hoveredCategory === "respiratory-health" && (
//                               <div className="absolute top-0 left-full w-72 bg-white shadow-xl border border-gray-200 z-60">
//                                 <div className="py-2">
//                                   {diseaseSubCategories[
//                                     "respiratory-health"
//                                   ]?.map((subCategory, index) => (
//                                     <Link
//                                       key={index}
//                                       to={subCategory.path}
//                                       className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[#8B1538] border-b border-gray-100 last:border-b-0 transition-transform duration-200 transform hover:scale-105 rounded-md"
//                                     >
//                                       <span className="font-medium">
//                                         {subCategory.name}
//                                       </span>
//                                     </Link>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/rheumatoid-arthritis"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">
//                                 Rheumatoid Arthritis
//                               </span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/skin-care"
//                               className={`flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 border-b border-gray-200 transition-transform duration-200 transform hover:scale-105 rounded-md group ${
//                                 hoveredCategory === "skin-care"
//                                   ? "bg-pink-200"
//                                   : ""
//                               }`}
//                               onMouseEnter={() =>
//                                 setHoveredCategory("skin-care")
//                               }
//                               onMouseLeave={() => setHoveredCategory(null)}
//                             >
//                               <span className="font-medium">Skin Care</span>
//                               <ChevronDown className="w-4 h-4 -rotate-90 text-gray-400" />
//                             </Link>
//                             {/* Skin Care Sub-dropdown */}
//                             {hoveredCategory === "skin-care" && (
//                               <div className="absolute top-0 left-full w-72 bg-white shadow-xl border border-gray-200 z-60">
//                                 <div className="py-2">
//                                   {diseaseSubCategories["skin-care"]?.map(
//                                     (subCategory, index) => (
//                                       <Link
//                                         key={index}
//                                         to={subCategory.path}
//                                         className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[#8B1538] border-b border-gray-100 last:border-b-0 transition-transform duration-200 transform hover:scale-105 rounded-md"
//                                       >
//                                         <span className="font-medium">
//                                           {subCategory.name}
//                                         </span>
//                                       </Link>
//                                     ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/urinary-kidney-health"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 border-b border-gray-200 transition-transform duration-200 transform hover:scale-105 rounded-md group"
//                               onMouseEnter={() =>
//                                 setHoveredCategory("urinary-kidney-health")
//                               }
//                               onMouseLeave={() => setHoveredCategory(null)}
//                             >
//                               <span className="font-medium">
//                                 Urinary &amp; Kidney Health
//                               </span>
//                               <ChevronDown className="w-4 h-4 -rotate-90 text-gray-400" />
//                             </Link>
//                             {/* Urinary & Kidney Health Sub-dropdown */}
//                             {hoveredCategory === "urinary-kidney-health" && (
//                               <div className="absolute top-0 left-full w-72 bg-white shadow-xl border border-gray-200 z-60">
//                                 <div className="py-2">
//                                   {diseaseSubCategories[
//                                     "urinary-kidney-health"
//                                   ]?.map((subCategory, index) => (
//                                     <Link
//                                       key={index}
//                                       to={subCategory.path}
//                                       className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[#8B1538] border-b border-gray-100 last:border-b-0 transition-transform duration-200 transform hover:scale-105 rounded-md"
//                                     >
//                                       <span className="font-medium">
//                                         {subCategory.name}
//                                       </span>
//                                     </Link>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/varicose-veins"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-colors group"
//                             >
//                               <span className="font-medium">
//                                 Varicose Veins
//                               </span>
//                             </Link>
//                           </div>

//                           <div className="relative">
//                             <Link
//                               to="/diseases/womens-health"
//                               className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-100 hover:text-gray-900 transition-transform duration-200 transform hover:scale-105 rounded-md group"
//                               onMouseEnter={() =>
//                                 setHoveredCategory("womens-health")
//                               }
//                               onMouseLeave={() => setHoveredCategory(null)}
//                             >
//                               <span className="font-medium">
//                                 Women's Health
//                               </span>
//                               <ChevronDown className="w-4 h-4 -rotate-90 text-gray-400" />
//                             </Link>
//                             {/* Women's Health Sub-dropdown */}
//                             {hoveredCategory === "womens-health" && (
//                               <div className="absolute top-0 left-full w-72 bg-white shadow-xl border border-gray-200 z-60">
//                                 <div className="py-2">
//                                   {diseaseSubCategories["womens-health"]?.map(
//                                     (subCategory, index) => (
//                                       <Link
//                                         key={index}
//                                         to={subCategory.path}
//                                         className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[#8B1538] border-b border-gray-100 last:border-b-0 transition-transform duration-200 transform hover:scale-105 rounded-md"
//                                       >
//                                         <span className="font-medium">
//                                           {subCategory.name}
//                                         </span>
//                                       </Link>
//                                     ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Blog Link - Simple navigation without dropdown */}
//               <Link to="/blog" className="hover:text-[#8B1538]">
//                 Blog
//               </Link>

//               <Link to="/products" className="hover:text-[#8B1538]">
//                 Products
//               </Link>
//               <Link to="/contact" className="hover:text-[#8B1538]">
//                 Contact Us
//               </Link>
//               <Link to="/consultation" className="hover:text-[#8B1538]">
//                 Consultation
//               </Link>
//             </div>
//           </nav>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-white border-t">
//             <div className="px-4 py-4 space-y-4">
//               <Link
//                 to="/"
//                 className="block py-2 hover:text-[#8B1538]"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 Home
//               </Link>
//               <Link
//                 to="/about"
//                 className="block py-2 hover:text-[#8B1538]"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 About Us
//               </Link>
//               <Link
//                 to="/diseases"
//                 className="block py-2 hover:text-[#8B1538]"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 Diseases
//               </Link>
//               <Link
//                 to="/blog"
//                 className="block py-2 hover:text-[#8B1538]"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 Blog
//               </Link>
//               <details>
//                 <summary className="flex justify-between items-center cursor-pointer py-2 hover:text-[#8B1538]">
//                   Disease Categories
//                 </summary>
//                 <div className="ml-4 mt-2 space-y-2">
//                   <details>
//                     <summary className="cursor-pointer py-1 text-sm font-medium">
//                       Hair Care
//                     </summary>
//                     <div className="ml-4 mt-1 space-y-1">
//                       {diseaseSubCategories["hair-care"].map((sub, index) => (
//                         <Link
//                           key={index}
//                           to={sub.path}
//                           className="block text-sm text-gray-600"
//                         >
//                           {sub.name}
//                         </Link>
//                       ))}
//                     </div>
//                   </details>
//                   <details>
//                     <summary className="cursor-pointer py-1 text-sm font-medium">
//                       Respiratory Health
//                     </summary>
//                     <div className="ml-4 mt-1 space-y-1">
//                       {diseaseSubCategories["respiratory-health"].map(
//                         (sub, index) => (
//                           <Link
//                             key={index}
//                             to={sub.path}
//                             className="block text-sm text-gray-600"
//                           >
//                             {sub.name}
//                           </Link>
//                         )
//                       )}
//                     </div>
//                   </details>
//                   <details>
//                     <summary className="cursor-pointer py-1 text-sm font-medium">
//                       Skin Care
//                     </summary>
//                     <div className="ml-4 mt-1 space-y-1">
//                       {diseaseSubCategories["skin-care"].map((sub, index) => (
//                         <Link
//                           key={index}
//                           to={sub.path}
//                           className="block text-sm text-gray-600"
//                         >
//                           {sub.name}
//                         </Link>
//                       ))}
//                     </div>
//                   </details>
//                   <details>
//                     <summary className="cursor-pointer py-1 text-sm font-medium">
//                       Urinary &amp; Kidney Health
//                     </summary>
//                     <div className="ml-4 mt-1 space-y-1">
//                       {diseaseSubCategories["urinary-kidney-health"].map(
//                         (sub, index) => (
//                           <Link
//                             key={index}
//                             to={sub.path}
//                             className="block text-sm text-gray-600"
//                           >
//                             {sub.name}
//                           </Link>
//                         )
//                       )}
//                     </div>
//                   </details>
//                   <details>
//                     <summary className="cursor-pointer py-1 text-sm font-medium">
//                       Women's Health
//                     </summary>
//                     <div className="ml-4 mt-1 space-y-1">
//                       {diseaseSubCategories["womens-health"].map(
//                         (sub, index) => (
//                           <Link
//                             key={index}
//                             to={sub.path}
//                             className="block text-sm text-gray-600"
//                           >
//                             {sub.name}
//                           </Link>
//                         )
//                       )}
//                     </div>
//                   </details>
//                 </div>
//               </details>
//               <Link
//                 to="/products"
//                 className="block py-2 hover:text-[#8B1538]"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 Products
//               </Link>
//               <Link
//                 to="/contact"
//                 className="block py-2 hover:text-[#8B1538]"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 Contact Us
//               </Link>
//               <Link
//                 to="/consultation"
//                 className="block py-2 hover:text-[#8B1538]"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 Consultation
//               </Link>
//             </div>
//           </div>
//         )}
//       </header>
//     </>
//   );
// };

// export default Header;

  



// import React, { useState, useRef, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import {
//   Heart,
//   Search,
//   ShoppingBag,
//   User,
//   Menu,
//   X,
//   ChevronDown,
//   Phone,
//   MapPin,
//   Globe,
// } from "lucide-react";
// import { useApp } from "../contexts/AppContext";

// const Header: React.FC = () => {
//   const { state, dispatch } = useApp();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
//   const [isDiseasesOpen, setIsDiseasesOpen] = useState(false);
//   const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

//   const userMenuRef = useRef<HTMLDivElement>(null);
//   const diseasesMenuRef = useRef<HTMLDivElement>(null);

//   const cartItemCount = state.cart.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   const hideHeader = location.pathname === "/products";

//   // Sub-categories for each disease category
//   const diseaseSubCategories: Record<string, { name: string; path: string }[]> = {
//     "hair-care": [
//       { name: "Hair Fall Male", path: "/diseases/hair-care/hair-fall-in-male" },
//       { name: "Hair Fall Female", path: "/diseases/hair-care/hair-fall-in-female" },
//     ],
//     "respiratory-health": [
//       { name: "Asthma", path: "/diseases/respiratory-health/asthma" },
//       { name: "Bronchitis", path: "/diseases/respiratory-health/bronchitis" },
//       { name: "Chronic Cough", path: "/diseases/respiratory-health/chronic-cough" },
//       { name: "Pneumonia", path: "/diseases/respiratory-health/pneumonia" },
//       { name: "Pulmonary Fibrosis", path: "/diseases/respiratory-health/pulmonary-fibrosis" },
//     ],
//     "skin-care": [
//       { name: "Acne Treatment", path: "/diseases/skin-care/acne-treatment" },
//       { name: "Lipoma Treatment", path: "/diseases/skin-care/lipoma-treatment" },
//       { name: "Psoriasis on Scalp", path: "/diseases/skin-care/psoriasis-scalp-treatment" },
//       { name: "Urticaria (Hives)", path: "/diseases/skin-care/urticaria-treatment" },
//     ],
//     // ... other categories
//   };

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
//         setIsUserMenuOpen(false);
//       }
//       if (diseasesMenuRef.current && !diseasesMenuRef.current.contains(event.target as Node)) {
//         setIsDiseasesOpen(false);
//         setHoveredCategory(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const handleLogout = () => {
//     dispatch({ type: "LOGOUT" });
//     setIsUserMenuOpen(false);
//     navigate("/");
//   };

//   if (hideHeader) return null;

//   return (
//     <>
//       {/* Top Bar */}
//       <div className="bg-[#8B1538] text-white text-sm py-2">
//         <div className="container mx-auto px-4 flex justify-between items-center">
//           <div className="flex items-center space-x-6">
//             <div className="flex items-center space-x-2">
//               <Phone className="w-4 h-4" />
//               <span>+1 (555) 123-4567</span>
//             </div>
//           </div>
//           <div className="flex items-center space-x-4">
//             <span>Free Shipping on Orders $399+</span>
//           </div>
//         </div>
//       </div>

//       {/* Main Header */}
//       <header className="bg-white shadow-md sticky top-0 z-50">
//         <div className="container mx-auto px-4">
//           <div className="flex items-center justify-between py-4">
//             {/* Logo with Video */}
//             <Link to="/" className="flex items-center space-x-4 min-w-0" aria-label="Homoeo-en-live Home">
//               {/* Static Logo Image */}
//               <div className="flex-shrink-0">
//                 <img
//                   src="/Images/logo1.png"
//                   alt="Homoeo-en-live Logo"
//                   className="h-16 w-16 sm:h-18 sm:w-18 lg:h-20 lg:w-20 object-contain"
//                   loading="eager"
//                   decoding="async"
//                   fetchPriority="high"
//                 />
//               </div>
              
//               {/* Video Text Animation */}
//               <div className="relative min-w-0 flex-1 max-w-sm">
//                 <video
//                   autoPlay
//                   muted
//                   loop
//                   playsInline
//                   className="h-12 sm:h-14 lg:h-16 w-full object-contain"
//                   style={{ 
//                     imageRendering: 'crisp-edges',
//                     WebkitImageRendering: 'crisp-edges',
//                     MozImageRendering: 'crisp-edges',
//                     filter: 'contrast(1.2) brightness(1.1) saturate(1.1)',
//                     minHeight: '48px',
//                     maxWidth: '100%'
//                   }}
//                 >
//                   {/* Your single video source */}
//                   <source src="/videos/homoeo-en-live-text.mp4" type="video/mp4" />
                  
//                   {/* Fallback text content inside video tag */}
//                   Your browser does not support the video tag.
//                 </video>
                
//                 {/* Fallback text that shows if video fails to load */}
//                 <div 
//                   className="absolute inset-0 flex items-center justify-start text-[#8B1538] font-bold text-xl sm:text-2xl lg:text-3xl video-fallback"
//                   style={{ 
//                     background: 'white',
//                     display: 'none',
//                     fontFamily: 'serif'
//                   }}
//                 >
//                   Homoeo-en-live™
//                 </div>
//               </div>
//             </Link>

//             {/* Search Bar */}
//             <div className="hidden md:flex flex-1 max-w-xl mx-8">
//               <div className="relative w-full">
//                 <input
//                   type="text"
//                   placeholder="Search for remedies, conditions, or brands..."
//                   className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-pink-200"
//                 />
//                 <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
//               </div>
//             </div>

//             {/* Actions */}
//             <div className="flex items-center space-x-4">
//               {/* User Menu */}
//               <div className="relative" ref={userMenuRef}>
//                 <button
//                   onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
//                   className="flex items-center space-x-1 text-gray-700 hover:text-[#8B1538]"
//                 >
//                   <User className="w-6 h-6" />
//                   <span className="hidden md:block">Account</span>
//                   <ChevronDown className="w-4 h-4" />
//                 </button>
//                 {isUserMenuOpen && (
//                   <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
//                     {state.user ? (
//                       <>
//                         <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-50">
//                           My Dashboard
//                         </Link>
//                         <Link to="/orders" className="block px-4 py-2 hover:bg-gray-50">
//                           My Orders
//                         </Link>
//                         <button
//                           onClick={handleLogout}
//                           className="w-full text-left px-4 py-2 hover:bg-gray-50"
//                         >
//                           Logout
//                         </button>
//                       </>
//                     ) : (
//                       <>
//                         <Link to="/login" className="block px-4 py-2 hover:bg-gray-50">
//                           Login
//                         </Link>
//                         <Link to="/register" className="block px-4 py-2 hover:bg-gray-50">
//                           Register
//                         </Link>
//                       </>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* Wishlist */}
//               <Link to="/wishlist" className="relative text-gray-700 hover:text-[#8B1538]">
//                 <Heart className="w-6 h-6" />
//                 {state.wishlist.length > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                     {state.wishlist.length}
//                   </span>
//                 )}
//               </Link>

//               {/* Cart */}
//               <Link to="/cart" className="relative text-gray-700 hover:text-[#8B1538]">
//                 <ShoppingBag className="w-6 h-6" />
//                 {cartItemCount > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                     {cartItemCount}
//                   </span>
//                 )}
//               </Link>

//               {/* Mobile Menu */}
//               <button
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 className="md:hidden"
//               >
//                 {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//               </button>
//             </div>
//           </div>

//           {/* Navigation */}
//           <nav className="hidden md:flex justify-center border-t border-gray-200 py-3">
//             <div className="flex items-center space-x-8">
//               <Link to="/" className="hover:text-[#8B1538]">Home</Link>
//               <Link to="/about" className="hover:text-[#8B1538]">About Us</Link>
              
//               {/* Diseases Link with Hover Dropdown */}
//               <div
//                 className="relative"
//                 ref={diseasesMenuRef}
//                 onMouseEnter={() => setIsDiseasesOpen(true)}
//                 onMouseLeave={() => {
//                   setIsDiseasesOpen(false);
//                   setHoveredCategory(null);
//                 }}
//               >
//                 <Link to="/diseases" className="flex items-center space-x-1 hover:text-[#8B1538]">
//                   <span>Diseases</span>
//                   <ChevronDown className="w-4 h-4" />
//                 </Link>
                
//                 {/* Dropdown menu would go here - keeping original structure */}
//                 {isDiseasesOpen && (
//                   <div className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 z-50 min-w-max">
//                     {/* Your existing dropdown content */}
//                   </div>
//                 )}
//               </div>

//               <Link to="/blog" className="hover:text-[#8B1538]">Blog</Link>
//               <Link to="/products" className="hover:text-[#8B1538]">Products</Link>
//               <Link to="/contact" className="hover:text-[#8B1538]">Contact Us</Link>
//               <Link to="/consultation" className="hover:text-[#8B1538]">Consultation</Link>
//             </div>
//           </nav>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-white border-t">
//             <div className="px-4 py-4 space-y-4">
//               <Link to="/" className="block py-2 hover:text-[#8B1538]" onClick={() => setIsMenuOpen(false)}>
//                 Home
//               </Link>
//               {/* Other mobile menu items */}
//             </div>
//           </div>
//         )}
//       </header>
//     </>
//   );
// };

// export default Header;



import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Heart,
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";
import { useApp } from "../contexts/AppContext";

const Header: React.FC = () => {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isDiseasesOpen, setIsDiseasesOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const diseasesMenuRef = useRef<HTMLDivElement>(null);

  const cartItemCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const hideHeader = location.pathname === "/products";

  // Sub-categories for each disease category
  const diseaseSubCategories: Record<string, { name: string; path: string }[]> = {
    "hair-care": [
      { name: "Hair Fall Male", path: "/diseases/hair-care/hair-fall-in-male" },
      { name: "Hair Fall Female", path: "/diseases/hair-care/hair-fall-in-female" },
    ],
    "respiratory-health": [
      { name: "Asthma", path: "/diseases/respiratory-health/asthma" },
      { name: "Bronchitis", path: "/diseases/respiratory-health/bronchitis" },
      { name: "Chronic Cough", path: "/diseases/respiratory-health/chronic-cough" },
      { name: "Pneumonia", path: "/diseases/respiratory-health/pneumonia" },
      { name: "Pulmonary Fibrosis", path: "/diseases/respiratory-health/pulmonary-fibrosis" },
    ],
    "skin-care": [
      { name: "Acne Treatment", path: "/diseases/skin-care/acne-treatment" },
      { name: "Lipoma Treatment", path: "/diseases/skin-care/lipoma-treatment" },
      { name: "Psoriasis on Scalp", path: "/diseases/skin-care/psoriasis-scalp-treatment" },
      { name: "Urticaria (Hives)", path: "/diseases/skin-care/urticaria-treatment" },
    ],
    // ... other categories
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (diseasesMenuRef.current && !diseasesMenuRef.current.contains(event.target as Node)) {
        setIsDiseasesOpen(false);
        setHoveredCategory(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    setIsUserMenuOpen(false);
    navigate("/");
  };

  if (hideHeader) return null;

  return (
    <>
      {/* Top Bar with Scrolling Text */}
      <div className="bg-gradient-to-r from-[#8B1538] to-[#A91B47] text-white text-sm py-2 overflow-hidden">
        <div className="flex">
          <div className="animate-scroll flex space-x-8 whitespace-nowrap">
            <span className="flex items-center space-x-2">
              <span className="font-semibold">🚚 Free Shipping on orders worth ≥ Rs. 350!</span>
            </span>
            <span className="flex items-center space-x-2">
              <span className="font-semibold">🎉 Get 20% off Use code: HOMEO20</span>
            </span>
            <span className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>Contact us: +91 98184 78833</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>📧 Email: Hello@homoeoenliv@gmail.com</span>
            </span>
            {/* Duplicate content for seamless loop */}
            <span className="flex items-center space-x-2">
              <span className="font-semibold">🚚 Free Shipping on orders worth ≥ Rs. 350!</span>
            </span>
            <span className="flex items-center space-x-2">
              <span className="font-semibold">🎉 Get 20% off </span>
            </span>
            <span className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>Contact us: +91 98184 78833</span>
            </span>
            <span className="flex items-center space-x-2">
              <span>📧 Email: Hello@homoeoenliv@gmail.com</span>
            </span>
          </div>
        </div>
        <style jsx>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
        `}</style>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo with Video - Normal Sizes */}
            <Link to="/" className="flex items-center space-x-3 group" aria-label="Homoeo-en-live Home">
              {/* Logo with subtle hover effect */}
              <div className="flex-shrink-0 relative">
                <img
                  src="/Images/logo1.png"
                  alt="Homoeo-en-live Logo"
                  className="h-14 w-14 sm:h-16 sm:w-16 object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              
              {/* Video Text with better styling */}
              <div className="relative min-w-0 flex-1 max-w-sm">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-12 sm:h-14 w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  style={{ 
                    imageRendering: 'crisp-edges',
                    WebkitImageRendering: 'crisp-edges',
                    MozImageRendering: 'crisp-edges',
                    filter: 'contrast(1.3) brightness(1.15) saturate(1.2)',
                    minHeight: '48px',
                    maxWidth: '100%'
                  }}
                >
                  <source src="/videos/homoeo-en-live-text.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Fallback text */}
                <div 
                  className="absolute inset-0 flex items-center justify-start text-[#8B1538] font-bold text-xl sm:text-2xl video-fallback"
                  style={{ 
                    background: 'white',
                    display: 'none',
                    fontFamily: 'Georgia, serif'
                  }}
                >
                  Homoeo-en-live™
                </div>
              </div>
            </Link>

            {/* Enhanced Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full group">
                <input
                  type="text"
                  placeholder="Search for remedies, conditions, or brands..."
                  className="w-full px-6 py-3 pl-12 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[#8B1538] focus:ring-4 focus:ring-[#8B1538]/10 transition-all duration-300 text-gray-700 bg-gray-50 group-hover:bg-white group-hover:shadow-md"
                />
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-[#8B1538] transition-colors duration-300" />
                <div className="absolute right-3 top-2.5 bg-[#8B1538] text-white px-4 py-1 rounded-full text-sm font-medium opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 cursor-pointer hover:bg-[#6B1029]">
                  Search
                </div>
              </div>
            </div>

            {/* Enhanced Actions */}
            <div className="flex items-center space-x-6">
              {/* Enhanced User Menu */}
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-[#8B1538] transition-all duration-300 p-2 rounded-lg hover:bg-[#8B1538]/5"
                >
                  <div className="relative">
                    <User className="w-6 h-6" />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <span className="hidden lg:block font-medium">Account</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-300" style={{ transform: isUserMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-3 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-50 animate-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-2 border-b border-gray-100 mb-2">
                      <p className="text-sm text-gray-600">Welcome back!</p>
                    </div>
                    {state.user ? (
                      <>
                        <Link to="/dashboard" className="flex items-center space-x-3 px-4 py-3 hover:bg-[#8B1538]/5 transition-colors duration-200">
                          <User className="w-4 h-4 text-[#8B1538]" />
                          <span className="font-medium">My Dashboard</span>
                        </Link>
                        <Link to="/orders" className="flex items-center space-x-3 px-4 py-3 hover:bg-[#8B1538]/5 transition-colors duration-200">
                          <ShoppingBag className="w-4 h-4 text-[#8B1538]" />
                          <span className="font-medium">My Orders</span>
                        </Link>
                        <div className="border-t border-gray-100 mt-2 pt-2">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors duration-200 text-red-600"
                          >
                            <span>Logout</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <Link to="/login" className="block px-4 py-3 hover:bg-[#8B1538]/5 transition-colors duration-200 font-medium">
                          Login
                        </Link>
                        <Link to="/register" className="block px-4 py-3 hover:bg-[#8B1538]/5 transition-colors duration-200 font-medium">
                          Register
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Enhanced Wishlist */}
              <Link to="/wishlist" className="relative text-gray-700 hover:text-[#8B1538] transition-all duration-300 p-2 rounded-lg hover:bg-[#8B1538]/5 group">
                <Heart className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                {state.wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#8B1538] to-[#A91B47] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg animate-pulse">
                    {state.wishlist.length}
                  </span>
                )}
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  Wishlist
                </span>
              </Link>

              {/* Enhanced Cart */}
              <Link to="/cart" className="relative text-gray-700 hover:text-[#8B1538] transition-all duration-300 p-2 rounded-lg hover:bg-[#8B1538]/5 group">
                <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#8B1538] to-[#A91B47] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg animate-bounce">
                    {cartItemCount}
                  </span>
                )}
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  Cart
                </span>
              </Link>

              {/* Enhanced Mobile Menu */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-[#8B1538]/10 transition-all duration-300 group"
              >
                <div className="relative w-6 h-6">
                  <span className={`absolute block h-0.5 w-6 bg-gray-700 transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 top-2.5' : 'top-1'} group-hover:bg-[#8B1538]`}></span>
                  <span className={`absolute block h-0.5 w-6 bg-gray-700 transform transition-all duration-300 top-2.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'} group-hover:bg-[#8B1538]`}></span>
                  <span className={`absolute block h-0.5 w-6 bg-gray-700 transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 top-2.5' : 'top-4'} group-hover:bg-[#8B1538]`}></span>
                </div>
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex justify-center border-t border-gray-200 py-3">
            <div className="flex items-center space-x-8">
              <Link to="/" className="hover:text-[#8B1538]">Home</Link>
              <Link to="/about" className="hover:text-[#8B1538]">About Us</Link>
              
              {/* Diseases Link with Hover Dropdown */}
              <div
                className="relative"
                ref={diseasesMenuRef}
                onMouseEnter={() => setIsDiseasesOpen(true)}
                onMouseLeave={() => {
                  setIsDiseasesOpen(false);
                  setHoveredCategory(null);
                }}
              >
                <Link to="/diseases" className="flex items-center space-x-1 hover:text-[#8B1538]">
                  <span>Diseases</span>
                  <ChevronDown className="w-4 h-4" />
                </Link>
                
                {/* Dropdown menu would go here - keeping original structure */}
                {isDiseasesOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 z-50 min-w-max">
                    {/* Your existing dropdown content */}
                  </div>
                )}
              </div>

              <Link to="/blog" className="hover:text-[#8B1538]">Blog</Link>
              <Link to="/products" className="hover:text-[#8B1538]">Products</Link>
              <Link to="/contact" className="hover:text-[#8B1538]">Contact Us</Link>
              <Link to="/consultation" className="hover:text-[#8B1538]">Consultation</Link>
            </div>
          </nav>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-4">
              <Link to="/" className="block py-2 hover:text-[#8B1538]" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              {/* Other mobile menu items */}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;