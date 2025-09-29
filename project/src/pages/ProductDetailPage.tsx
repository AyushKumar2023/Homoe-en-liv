



import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag, Share2, Truck, Shield, Award, ChevronLeft, ChevronRight, Home, Eye, Package } from 'lucide-react';
import { mockProducts } from '../ProductData/productmockData';
import { useApp } from '../contexts/AppContext';

// Product Card Component for related products (matching ProductsPage style)
interface ProductCardProps {
  product: any;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { state, dispatch } = useApp();
  const [isInCart, setIsInCart] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const isInWishlist = state.wishlist.some((item: any) => item.id === product.id);
  const cartItem = state.cart.find((item: any) => item.id === product.id);
  const isProductInCart = !!cartItem;

  const handleImageError = () => {
    setImageError(true);
  };

  const addToWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product as any });
    }
  };

  const handleAddToCart = () => {
    if (!isProductInCart) {
      dispatch({ type: 'ADD_TO_CART', payload: { ...product, quantity: 1 } as any });
      setIsInCart(true);
      setTimeout(() => setIsInCart(false), 2000);
    }
  };

  // Calculate discounted price
  const discountedPrice = product.discount > 0 
    ? product.price * (1 - product.discount / 100) 
    : product.price;

  const savings = product.price - discountedPrice;

  const placeholderImage = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23ffffff'/%3E%3Crect x='25' y='25' width='250' height='250' rx='8' fill='%23f8f9fa' stroke='%23e9ecef' stroke-width='1'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='12' text-anchor='middle' fill='%236c757d'%3E${encodeURIComponent(product.brand)}%3C/text%3E%3Ctext x='150' y='160' font-family='Arial' font-size='14' font-weight='bold' text-anchor='middle' fill='%23495057'%3E${encodeURIComponent(product.name)}%3C/text%3E%3Ctext x='150' y='180' font-family='Arial' font-size='10' text-anchor='middle' fill='%23adb5bd'%3E${encodeURIComponent(product.form)}%3C/text%3E%3C/svg%3E`;

  return (
    <div className={`bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden group relative ${className}`}>
      {/* Discount Badge */}
      {product.discount > 0 && (
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-[#8B1538] text-white text-xs font-bold px-2 py-0.5 rounded-sm">
            -{product.discount}%
          </span>
        </div>
      )}

      {/* Wishlist Icon */}
      <button 
        onClick={addToWishlist}
        className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white shadow-sm hover:shadow-md transition-all duration-200"
      >
        <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
      </button>

      {/* Product Image */}
      <div className="relative bg-white h-52 overflow-hidden">
        <img
          src={imageError ? placeholderImage : (product.image || product.images?.[0] || placeholderImage)}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          onError={handleImageError}
        />
        
        {/* View Product Icon */}
        <Link 
          to={`/product/${product.id}`}
          className="absolute bottom-2 right-2 z-10 p-2 rounded-full bg-white/90 shadow-md hover:shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100"
        >
          <Eye className="w-4 h-4 text-gray-600 hover:text-[#8B1538] transition-colors" />
        </Link>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Product Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 hover:text-[#8B1538] cursor-pointer transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">({product.reviewCount || 0})</span>
        </div>

        {/* Pricing */}
        <div className="mb-3">
          {product.discount > 0 && (
            <div className="text-sm text-gray-400 line-through">
              ₹{product.price.toFixed(2)}
            </div>
          )}
          <div className="text-lg font-bold text-red-600">
            ₹{discountedPrice.toFixed(2)}
          </div>
          {product.discount > 0 && (
            <div className="text-sm text-[#8B1538]">
              You Save: ₹{savings.toFixed(2)} ({product.discount}%)
            </div>
          )}
        </div>

        {/* Add to Cart Button */}
        <button 
          onClick={handleAddToCart}
          disabled={isProductInCart}
          className={`transition-all duration-300 text-white font-semibold flex items-center justify-center group/btn overflow-hidden ${
            isProductInCart 
              ? 'w-full bg-gray-400 cursor-not-allowed py-2.5 px-3 rounded text-xs' 
              : isInCart 
                ? 'w-full bg-lime-500 hover:bg-lime-600 py-2.5 px-3 rounded text-xs' 
                : 'w-10 h-10 bg-[#8B1538] hover:bg-[#7A1230] hover:w-full hover:py-2.5 hover:px-3 hover:rounded rounded-full mx-auto text-sm hover:text-xs'
          }`}
        >
          {isProductInCart ? (
            <span>In Cart</span>
          ) : isInCart ? (
            <div className="flex items-center space-x-2">
              <span className="bg-lime-600 rounded-full w-4 h-4 flex items-center justify-center text-xs">
                ✓
              </span>
              <span>Add to cart</span>
            </div>
          ) : (
            <>
              <span className="group-hover/btn:hidden">→</span>
              <span className="hidden group-hover/btn:block">Add to cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isInCart, setIsInCart] = useState(false);

  const product = mockProducts.find(p => p.id === id);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been moved.</p>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-3 bg-[#8B1538] text-white rounded-lg hover:bg-[#7A1230] transition-colors font-medium"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const isInWishlist = state.wishlist.some((item: any) => item.id === product.id);
  const cartItem = state.cart.find((item: any) => item.id === product.id);
  const isProductInCart = !!cartItem;
  
  const relatedProducts = mockProducts.filter(p => 
    p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (!isProductInCart) {
      const productWithQuantity = { ...product, quantity: 1 } as any;
      dispatch({ type: 'ADD_TO_CART', payload: productWithQuantity });
      setIsInCart(true);
      setTimeout(() => setIsInCart(false), 2000);
    }
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      const wishlistProduct = { ...product } as any;
      dispatch({ type: 'ADD_TO_WISHLIST', payload: wishlistProduct });
    }
  };

  const images = product.images || [product.image];
  
  const discountedPrice = product.discount > 0 
    ? product.price * (1 - product.discount / 100) 
    : product.price;
  
  const originalPrice = product.discount > 0 ? product.price : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Go Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-gray-600 hover:text-[#8B1538] transition-colors bg-gray-100 hover:bg-pink-50 px-4 py-2 rounded-lg shadow-sm hover:shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="font-medium">Go Back</span>
            </button>

            {/* Enhanced Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-full px-4 py-2">
              <Link to="/" className="flex items-center space-x-1 hover:text-[#8B1538] transition-colors">
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
              <Link to="/products" className="hover:text-[#8B1538] transition-colors">
                Products
              </Link>
              <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
              <span className="text-gray-900 font-medium truncate max-w-xs">{product.name}</span>
            </nav>

            {/* Brand Badge */}
            <div className="px-3 py-1 bg-pink-100 text-[#8B1538] rounded-full text-sm font-medium">
              {product.brand}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Enhanced Product Images */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-inner border border-gray-100">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain p-6 hover:scale-105 transition-transform duration-300"
                />
                
                {/* Enhanced Image Navigation */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage((selectedImage - 1 + images.length) % images.length)}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                      onClick={() => setSelectedImage((selectedImage + 1) % images.length)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>
                  </>
                )}

                {/* Enhanced Badges */}
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                  {product.isNew && (
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                      NEW
                    </span>
                  )}
                  {product.isBestSeller && (
                    <span className="px-3 py-1 bg-orange-600 text-white text-xs font-bold rounded-full shadow-lg">
                      BESTSELLER
                    </span>
                  )}
                  {product.discount > 0 && (
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full shadow-lg">
                      SAVE {product.discount}%
                    </span>
                  )}
                </div>

                {/* Image indicator */}
                {images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          selectedImage === index ? 'bg-[#8B1538] scale-125' : 'bg-white/60 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Enhanced Thumbnail Images */}
              {images.length > 1 && (
                <div className="flex space-x-3 overflow-x-auto pb-2">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                        selectedImage === index 
                          ? 'border-[#8B1538] shadow-lg ring-2 ring-pink-200' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-contain p-2"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Enhanced Product Info */}
            <div className="space-y-6">
              {/* Enhanced Brand & Title */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-[#8B1538] font-semibold bg-pink-50 px-3 py-1 rounded-full">{product.brand}</p>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{product.form}</span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">{product.name}</h1>
                
                {/* Enhanced Rating */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-2 rounded-lg">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{product.rating}</span>
                    <span className="text-xs text-gray-600">({product.reviewCount || 0} reviews)</span>
                  </div>
                </div>

                {/* Enhanced Price */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl font-bold text-[#8B1538]">₹{discountedPrice.toFixed(2)}</span>
                    {originalPrice && (
                      <>
                        <span className="text-xl text-gray-500 line-through">₹{originalPrice.toFixed(2)}</span>
                        <span className="text-sm font-semibold text-red-600 bg-red-100 px-2 py-1 rounded">
                          Save ₹{(originalPrice - discountedPrice).toFixed(2)}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Enhanced Stock Status */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#8B1538] animate-pulse" />
                    <span className="font-semibold text-[#8B1538]">In Stock</span>
                  </div>
                  <span className="text-sm text-gray-600">Package Size: {product.packageSize || 'Standard'}</span>
                </div>
              </div>

              {/* Enhanced Description */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <p className="text-blue-800 leading-relaxed text-sm">
                  {product.indications || product.description || 'Homeopathic remedy for natural healing and wellness.'}
                </p>
              </div>

              {/* Enhanced Action Buttons - Removed Quantity Selector */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isProductInCart}
                  className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg ${
                    isProductInCart 
                      ? 'bg-gray-400 cursor-not-allowed text-white' 
                      : isInCart 
                        ? 'bg-lime-500 hover:bg-lime-600 text-white transform hover:scale-105' 
                        : 'bg-[#8B1538] text-white hover:bg-[#7A1230] transform hover:scale-105 hover:shadow-xl'
                  }`}
                >
                  <ShoppingBag className="w-6 h-6" />
                  {isProductInCart ? (
                    <span>Already in Cart</span>
                  ) : isInCart ? (
                    <span>✓ Added to Cart</span>
                  ) : (
                    <span>Add to cart</span>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleToggleWishlist}
                    className={`py-3 px-4 rounded-xl border-2 transition-all duration-300 flex items-center justify-center space-x-2 font-medium shadow-sm hover:shadow-md ${
                      isInWishlist
                        ? 'border-red-500 bg-red-50 text-red-600 hover:bg-red-100'
                        : 'border-gray-300 text-gray-700 hover:border-red-300 hover:text-red-600'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                    <span>{isInWishlist ? 'Wishlisted' : 'Wishlist'}</span>
                  </button>

                  <button className="py-3 px-4 rounded-xl border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md flex items-center justify-center space-x-2">
                    <Share2 className="w-5 h-5" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Product Details Tabs */}
          <div className="border-t border-gray-200 bg-gray-50">
            <div className="flex space-x-0 px-8 bg-white border-b border-gray-200 overflow-x-auto">
              {[
                { id: 'description', label: 'Description' },
                { id: 'ingredients', label: 'Ingredients' },
                { id: 'usage', label: 'Usage Instructions' },
                { id: 'reviews', label: 'Reviews' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 border-b-3 transition-all font-semibold whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#8B1538] text-[#8B1538] bg-pink-50'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-8 bg-white">
              {activeTab === 'description' && (
                <div className="prose max-w-none">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                    <h3 className="text-xl font-bold text-blue-900 mb-4">Product Description</h3>
                    <p className="text-blue-800 leading-relaxed mb-4">
                      {product.indications || 'This homeopathic remedy is designed to support your natural healing process.'}
                    </p>
                    <p className="text-blue-700 leading-relaxed">
                      This homeopathic remedy is carefully prepared following traditional methods and 
                      modern quality standards. It's designed to support your body's natural healing 
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div>
                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 border border-pink-100">
                    <h3 className="text-xl font-bold text-[#8B1538] mb-4">Active Ingredients</h3>
                    <p className="text-[#7A1230] mb-4 font-medium">{product.name} in homeopathic potency</p>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
                      <p className="text-sm text-yellow-800">
                        <strong>Note:</strong> This product contains homeopathically prepared ingredients. 
                        Please consult with a healthcare professional before use if you are pregnant, 
                        nursing, or have any medical conditions.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'usage' && (
                <div>
                  <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-6 border border-purple-100">
                    <h3 className="text-xl font-bold text-purple-900 mb-4">How to Use</h3>
                    <p className="text-purple-800 mb-6 font-medium">Follow the dosage instructions on the package or as directed by your healthcare practitioner.</p>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-[#8B1538] rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                          <span className="text-white font-bold text-sm">1</span>
                        </div>
                        <p className="text-purple-800 font-medium">Take the recommended dosage as mentioned on package</p>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-[#8B1538] rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                          <span className="text-white font-bold text-sm">2</span>
                        </div>
                        <p className="text-purple-800 font-medium">Take 30 minutes before or after meals for best results</p>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-[#8B1538] rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                          <span className="text-white font-bold text-sm">3</span>
                        </div>
                        <p className="text-purple-800 font-medium">Store in a cool, dry place away from direct sunlight</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-100">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="flex items-center space-x-2 bg-yellow-100 px-4 py-2 rounded-lg">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i < Math.floor(product.rating) 
                                  ? 'fill-yellow-500 text-yellow-500' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xl font-bold text-yellow-900">{product.rating}</span>
                        <span className="text-yellow-800 font-medium">({product.reviewCount || 0} Customer Reviews)</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Sample Reviews */}
                      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                            <span className="font-bold text-gray-900">Excellent product!</span>
                          </div>
                          <span className="text-sm text-gray-500 bg-pink-100 px-2 py-1 rounded">Verified Purchase</span>
                        </div>
                        <p className="text-gray-700 mb-3 leading-relaxed">
                          This remedy worked wonderfully for my condition. Noticed improvement within a few days 
                          of regular use. Highly recommend to anyone looking for natural healing solutions!
                        </p>
                        <p className="text-sm text-gray-500 font-medium">By Sarah M. • 2 weeks ago</p>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              {[...Array(4)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              ))}
                              <Star className="w-4 h-4 text-gray-300" />
                            </div>
                            <span className="font-bold text-gray-900">Good quality</span>
                          </div>
                          <span className="text-sm text-gray-500 bg-pink-100 px-2 py-1 rounded">Verified Purchase</span>
                        </div>
                        <p className="text-gray-700 mb-3 leading-relaxed">
                          Good product with fast shipping. The packaging was excellent and the product 
                          quality is as expected. Will definitely order again.
                        </p>
                        <p className="text-sm text-gray-500 font-medium">By Mike R. • 1 month ago</p>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                            <span className="font-bold text-gray-900">Highly effective!</span>
                          </div>
                          <span className="text-sm text-gray-500 bg-pink-100 px-2 py-1 rounded">Verified Purchase</span>
                        </div>
                        <p className="text-gray-700 mb-3 leading-relaxed">
                          Amazing results! I've been using this for a few weeks now and the improvement is remarkable. 
                          Great quality homeopathic medicine from a trusted brand.
                        </p>
                        <p className="text-sm text-gray-500 font-medium">By Dr. Priya S. • 3 weeks ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Related Products</h2>
              <Link 
                to="/products" 
                className="text-[#8B1538] hover:text-[#7A1230] font-medium flex items-center space-x-1 bg-pink-50 hover:bg-pink-100 px-4 py-2 rounded-lg transition-colors"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(relatedProduct => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Trust Badges */}
        <div className="mt-16 bg-gradient-to-r from-[#8B1538] to-[#A01B4A] rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Why Choose Our Products?</h3>
            <p className="text-pink-100">Trusted by thousands of customers for natural healing</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold mb-1">100% Authentic</h4>
              <p className="text-sm text-pink-100">Genuine homeopathic medicines</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold mb-1">Quality Tested</h4>
              <p className="text-sm text-pink-100">Rigorous quality standards</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold mb-1">Fast Delivery</h4>
              <p className="text-sm text-pink-100">Quick & secure shipping</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold mb-1">Customer Care</h4>
              <p className="text-sm text-pink-100">24/7 support available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;