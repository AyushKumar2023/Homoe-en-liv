// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Heart, ShoppingBag, X } from 'lucide-react';
// import { useApp } from '../contexts/AppContext';
// import ProductCard from '../components/ProductCard';
// import { motion, AnimatePresence } from 'framer-motion';

// const WishlistPage: React.FC = () => {
//   const { state, dispatch } = useApp();

//   const removeFromWishlist = (productId: string) => {
//     dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
//   };

//   if (state.wishlist.length === 0) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div 
//             className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
//             style={{ backgroundColor: '#f3e8eb' }}
//           >
//             <Heart className="w-12 h-12" style={{ color: '#8B1538' }} />
//           </div>
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
//           <p className="text-gray-600 mb-8">Save your favorite remedies for later</p>
//           <Link
//             to="/products"
//             className="inline-flex items-center space-x-2 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 text-lg hover:shadow-lg"
//             style={{ backgroundColor: '#8B1538' }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.backgroundColor = '#6d0f2c';
//               e.currentTarget.style.transform = 'translateY(-2px)';
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.backgroundColor = '#8B1538';
//               e.currentTarget.style.transform = 'translateY(0)';
//             }}
//           >
//             <ShoppingBag className="w-6 h-6" />
//             <span>Browse Products</span>
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="container mx-auto px-4 py-8">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
//           <p className="text-gray-600">
//             <span style={{ color: '#8B1538', fontWeight: '600' }}>
//               {state.wishlist.length}
//             </span> items saved for later
//           </p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           <AnimatePresence>
//             {state.wishlist.map((product) => (
//               <motion.div
//                 key={product.id}
//                 initial={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.8 }}
//                 className="relative group"
//               >
//                 <button
//                   onClick={() => removeFromWishlist(product.id)}
//                   className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-gray-100"
//                   style={{
//                     boxShadow: '0 4px 6px -1px rgba(139, 21, 56, 0.1), 0 2px 4px -1px rgba(139, 21, 56, 0.06)'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.borderColor = '#8B1538';
//                     e.currentTarget.style.backgroundColor = '#fef7f7';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.borderColor = '#e5e7eb';
//                     e.currentTarget.style.backgroundColor = 'white';
//                   }}
//                 >
//                   <X 
//                     className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors duration-200" 
//                     style={{
//                       '--tw-text-opacity': '1',
//                       color: 'rgb(156 163 175 / var(--tw-text-opacity))'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.color = '#8B1538';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.color = 'rgb(156 163 175)';
//                     }}
//                   />
//                 </button>
//                 <ProductCard product={product} />
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>

//         {/* Additional Actions Section */}
//         <div className="mt-12 text-center">
//           <div className="bg-white rounded-xl shadow-md p-6 max-w-2xl mx-auto">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">
//               Love your selections?
//             </h3>
//             <p className="text-gray-600 mb-6">
//               Continue shopping to discover more natural remedies and wellness products
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Link
//                 to="/products"
//                 className="inline-flex items-center justify-center space-x-2 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg"
//                 style={{ backgroundColor: '#8B1538' }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.backgroundColor = '#6d0f2c';
//                   e.currentTarget.style.transform = 'translateY(-1px)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.backgroundColor = '#8B1538';
//                   e.currentTarget.style.transform = 'translateY(0)';
//                 }}
//               >
//                 <ShoppingBag className="w-5 h-5" />
//                 <span>Continue Shopping</span>
//               </Link>
              
//               <button
//                 className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 border-2"
//                 style={{ 
//                   borderColor: '#8B1538', 
//                   color: '#8B1538',
//                   backgroundColor: 'transparent'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.backgroundColor = '#8B1538';
//                   e.currentTarget.style.color = 'white';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.backgroundColor = 'transparent';
//                   e.currentTarget.style.color = '#8B1538';
//                 }}
//                 onClick={() => {
//                   // Add all wishlist items to cart
//                   state.wishlist.forEach(product => {
//                     dispatch({ 
//                       type: 'ADD_TO_CART', 
//                       payload: { ...product, quantity: 1 } 
//                     });
//                   });
//                 }}
//               >
//                 <Heart className="w-5 h-5" />
//                 <span>Add All to Cart</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WishlistPage;


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, X, Star } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

// Helper function to get review count safely
const getReviewCount = (product: any): number => {
  // Handle both array of reviews and direct reviewCount
  if (product.reviews && Array.isArray(product.reviews)) {
    return product.reviews.length;
  }
  if (typeof product.reviewCount === 'number') {
    return product.reviewCount;
  }
  return 0;
};

// Updated Product Card Component matching the ProductsPage style
interface WishlistProductCardProps {
  product: any;
  className?: string;
}

const WishlistProductCard: React.FC<WishlistProductCardProps> = ({ product, className = '' }) => {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  
  const isInWishlist = state.wishlist.some((item: any) => item.id === product.id);

  const handleImageError = () => {
    setImageError(true);
  };

  const addToWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    }
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  const placeholderImage = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23ffffff'/%3E%3Crect x='25' y='25' width='250' height='250' rx='8' fill='%23f8f9fa' stroke='%23e9ecef' stroke-width='1'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='12' text-anchor='middle' fill='%236c757d'%3E${encodeURIComponent(product.brand)}%3C/text%3E%3Ctext x='150' y='160' font-family='Arial' font-size='14' font-weight='bold' text-anchor='middle' fill='%23495057'%3E${encodeURIComponent(product.name)}%3C/text%3E%3Ctext x='150' y='180' font-family='Arial' font-size='10' text-anchor='middle' fill='%23adb5bd'%3E${encodeURIComponent(product.form)}%3C/text%3E%3C/svg%3E`;

  const imageToUse = imageError ? placeholderImage : (product.image || product.images?.[0] || placeholderImage);

  return (
    <div className={`bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden group relative h-full flex flex-col ${className}`}>
      {/* Discount Badge */}
      {product.discount > 0 && (
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-[#8B1538] text-white text-xs font-bold px-1.5 py-0.5 rounded">
            -{product.discount}%
          </span>
        </div>
      )}

      {/* Best Seller Badge */}
      {product.isBestSeller && (
        <div className="absolute top-2 left-2 z-10" style={{ marginTop: product.discount > 0 ? '22px' : '0' }}>
          <span className="bg-yellow-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
            Best Seller
          </span>
        </div>
      )}

      {/* Wishlist Icon */}
      <button 
        onClick={addToWishlist}
        className="absolute top-2 right-2 z-10 p-1 rounded-full bg-white shadow-sm hover:shadow-md transition-all duration-200"
      >
        <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
      </button>

      {/* Product Image */}
      <div className="relative bg-white h-32 overflow-hidden flex-shrink-0">
        <img
          src={imageToUse}
          alt={product.name}
          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          onError={handleImageError}
        />
      </div>

      {/* Product Info */}
      <div className="p-2.5 flex flex-col flex-grow">
        {/* Brand */}
        <div className="text-xs text-gray-500 mb-1 font-medium">{product.brand}</div>
        
        {/* Product Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 text-sm mb-1.5 line-clamp-2 hover:text-[#8B1538] cursor-pointer transition-colors leading-tight h-10">
            {product.name}
          </h3>
        </Link>

        {/* Potency & Form */}
        <div className="flex items-center space-x-1 mb-2 text-xs">
          {product.potency && (
            <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-xs">
              {product.potency}
            </span>
          )}
          <span className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">
            {product.form}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">({getReviewCount(product)})</span>
        </div>

        {/* Pricing */}
        <div className="mb-2">
          {product.mrp && product.mrp > product.price && (
            <div className="text-xs text-gray-400 line-through">
              ₹{product.mrp.toFixed(0)}
            </div>
          )}
          <div className="text-base font-bold text-[#8B1538]">
            ₹{product.price.toFixed(0)}
          </div>
          {product.discount > 0 && (
            <div className="text-xs text-green-600">
              Save {product.discount}%
            </div>
          )}
        </div>

        {/* Stock Status */}
        <div className="mb-2">
          {product.inStock ? (
            <span className="text-xs text-green-600 font-medium">✓ In Stock</span>
          ) : (
            <span className="text-xs text-red-600 font-medium">Out of Stock</span>
          )}
        </div>

        {/* Indications */}
        <div className="text-xs text-gray-600 mb-3 line-clamp-2 flex-grow">
          <span className="font-medium">For:</span> {product.indications}
        </div>

        {/* View Product Button - Navigate to detail page */}
        <div className="mt-auto">
          <button 
            onClick={handleViewDetails}
            disabled={!product.inStock}
            className={`transition-all duration-300 text-white font-semibold flex items-center justify-center group/btn overflow-hidden ${
              !product.inStock
                ? 'w-full bg-gray-300 cursor-not-allowed py-2 px-3 rounded text-xs'
                : 'w-8 h-8 bg-[#8B1538] hover:bg-[#7A1230] hover:w-full hover:py-2 hover:px-3 hover:rounded rounded-full mx-auto text-sm hover:text-xs'
            }`}
          >
            {!product.inStock ? (
              <span>Out of Stock</span>
            ) : (
              <>
                <span className="group-hover/btn:hidden">→</span>
                <span className="hidden group-hover/btn:block">View Details</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const WishlistPage: React.FC = () => {
  const { state, dispatch } = useApp();

  const removeFromWishlist = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
  };

  if (state.wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div 
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: '#f3e8eb' }}
          >
            <Heart className="w-12 h-12" style={{ color: '#8B1538' }} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-8">Save your favorite remedies for later</p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 text-lg hover:shadow-lg"
            style={{ backgroundColor: '#8B1538' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#6d0f2c';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#8B1538';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <ShoppingBag className="w-6 h-6" />
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
          <p className="text-gray-600">
            <span style={{ color: '#8B1538', fontWeight: '600' }}>
              {state.wishlist.length}
            </span> items saved for later
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          <AnimatePresence>
            {state.wishlist.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative group"
              >
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-4 right-4 z-20 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-gray-100"
                  style={{
                    boxShadow: '0 4px 6px -1px rgba(139, 21, 56, 0.1), 0 2px 4px -1px rgba(139, 21, 56, 0.06)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#8B1538';
                    e.currentTarget.style.backgroundColor = '#fef7f7';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  <X 
                    className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors duration-200" 
                    style={{
                      '--tw-text-opacity': '1',
                      color: 'rgb(156 163 175 / var(--tw-text-opacity))'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#8B1538';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgb(156 163 175)';
                    }}
                  />
                </button>
                <WishlistProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Additional Actions Section */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl shadow-md p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Love your selections?
            </h3>
            <p className="text-gray-600 mb-6">
              Continue shopping to discover more natural remedies and wellness products
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="inline-flex items-center justify-center space-x-2 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: '#8B1538' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#6d0f2c';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#8B1538';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Continue Shopping</span>
              </Link>
              
              <button
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 border-2"
                style={{ 
                  borderColor: '#8B1538', 
                  color: '#8B1538',
                  backgroundColor: 'transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#8B1538';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#8B1538';
                }}
                onClick={() => {
                  // Add all wishlist items to cart
                  state.wishlist.forEach(product => {
                    dispatch({ 
                      type: 'ADD_TO_CART', 
                      payload: { ...product, quantity: 1 } 
                    });
                  });
                }}
              >
                <Heart className="w-5 h-5" />
                <span>Add All to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;