import React, { useState, useMemo } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { Grid, List, Search, X, ChevronDown, Heart, ShoppingBag, User, Home, Star, Filter, ChevronRight, Package, Award } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

// Import from your actual productMockData file
import { 
  mockProducts,
  updatedCategories as categories,
  brands,
  productForms as forms,
  type Product,
  type Category
} from '../ProductData/productmockData';

// Banner interface with all required properties
interface Banner {
  type: string;
  title: string;
  subtitle?: string;
  image: string;
  bgGradient: string;
  badgeColor?: string;
  discount?: string;
  discountSubtext?: string;
  buttonText?: string;
  badgeText?: string;
}

// Helper function to get review count safely
const getReviewCount = (product: Product): number => {
  // Handle both array of reviews and direct reviewCount
  if (product.reviews && Array.isArray(product.reviews)) {
    return product.reviews.length;
  }
  if (typeof product.reviewCount === 'number') {
    return product.reviewCount;
  }
  return 0;
};

// Enhanced Product Card Component
interface SchwabeProductCardProps {
  product: Product;
  className?: string;
}

const SchwabeProductCard: React.FC<SchwabeProductCardProps> = ({ product, className = '' }) => {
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

const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state } = useApp();
  
  const [searchTerm, setSearchTerm] = useState<string>(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || '');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedForms, setSelectedForms] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [currentBannerIndex, setCurrentBannerIndex] = useState<number>(0);

  // Banner data
  const banners: Banner[] = [
    {
      type: "simple",
      title: "Premium Homeopathic Medicine Collection",
      subtitle: "",
      image: "https://ukhmb.com/images/default.jpg",
      bgGradient: "from-gray-50 via-white to-gray-50",
      badgeColor: "",
      discount: "",
      discountSubtext: "",
      buttonText: "",
      badgeText: ""
    },
    {
      type: "simple",
      title: "Natural Hair Care Solutions",
      subtitle: "",
      image: "https://www.eshwarappahomeopathyclinics.com/img/banner18.jpg",
      bgGradient: "from-white to-gray-50",
      badgeColor: "",
      discount: "",
      discountSubtext: "",
      buttonText: "",
      badgeText: ""
    },
    {
      type: "simple",
      title: "Trusted Wellness Partners",
      subtitle: "",
      image: "https://drratnakarsynopsisclinics.com/images/vision-mission-img.jpg",
      bgGradient: "from-white to-gray-50",
      badgeColor: "",
      discount: "",
      discountSubtext: "",
      buttonText: "",
      badgeText: ""
    }
  ];

  // Auto-rotate banners
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners.length]);

  const cartItemCount = state.cart.reduce((total: number, item: any) => total + item.quantity, 0);
  const maxPrice = Math.max(...mockProducts.map(p => p.price));

  // Create sorted categories from your updated categories - sorted by product count
  const sortedCategories = [...categories].sort((a, b) => b.productCount - a.productCount);

  const filteredProducts = useMemo(() => {
    let filtered: Product[] = [...mockProducts];

    // Search filter
    if (searchTerm) {
      const lowerQuery = searchTerm.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.brand.toLowerCase().includes(lowerQuery) ||
        product.indications.toLowerCase().includes(lowerQuery) ||
        product.diseaseCategory.toLowerCase().includes(lowerQuery)
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Form filter
    if (selectedForms.length > 0) {
      filtered = filtered.filter(product => selectedForms.includes(product.form));
    }

    // Ensure all products are in stock (force override any data issues)
    filtered = filtered.map(product => ({
      ...product,
      inStock: true
    }));

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        case 'discount':
          return b.discount - a.discount;
        case 'bestseller':
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, selectedBrands, priceRange, selectedForms, sortBy]);

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const handleFormToggle = (form: string) => {
    setSelectedForms(prev => 
      prev.includes(form) 
        ? prev.filter(f => f !== form)
        : [...prev, form]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedBrands([]);
    setPriceRange([0, maxPrice]);
    setSelectedForms([]);
    setSearchParams({});
  };

  const activeFiltersCount = 
    (searchTerm ? 1 : 0) +
    (selectedCategory ? 1 : 0) +
    selectedBrands.length +
    selectedForms.length +
    (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0);

  const scrollCategoryContainer = (direction: 'left' | 'right') => {
    const container = document.getElementById('categoryContainer');
    if (container) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        {/* Top Navigation Bar */}
        <div className="bg-[#8B1538] text-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-2 text-sm">
              <div className="flex items-center space-x-6">
                <span className="flex items-center space-x-1">
                  <span>+91-1234567890</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span>info@home-en-live.com</span>
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <Link to="/about" className="hover:text-pink-200 transition-colors">About Us</Link>
                <Link to="/contact" className="hover:text-pink-200 transition-colors">Contact</Link>
                <Link to="/help" className="hover:text-pink-200 transition-colors">Help</Link>
                <Link to="/account" className="hover:text-pink-200 transition-colors flex items-center space-x-1">
                  <User className="w-4 h-4" />
                  <span>Account</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container  px-0">
          <div className="flex items-center justify-between py-0">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Link to="/" className="flex items-center space-x-3 group">
                 <img
                  src="/Images/productimg.jpeg"
                  alt="Homoeo-en-live Logo"
                  className="h-24 w-48 object-contain"
                  loading="eager"
                  decoding="async"
                />
                <div>
                  
                  
                </div>
              </Link>

              {/* Breadcrumb */}
             <nav className="hidden md:flex text-base text-gray-600 bg-gray-50 rounded-full px-4 py-2">
  <Link to="/" className="flex items-center space-x-2 hover:text-[#8B1538] transition-colors">
    <Home className="w-5 h-5" />
    <span className="text-gray-900 font-medium text-base">Home</span>
  </Link>
  <ChevronRight className="w-5 h-5 mx-2 text-gray-400" />
  <span className="text-gray-900 font-semibold text-base">Products</span>
  {selectedCategory && (
    <>
      <ChevronRight className="w-5 h-5 mx-2 text-gray-400" />
      <span className="text-[#8B1538] font-semibold text-base">
        {categories.find(c => c.id === selectedCategory)?.name}
      </span>
    </>
  )}
</nav>

            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-3">
              <Link 
                to="/wishlist" 
                className="relative p-3 text-gray-700 hover:text-red-600 transition-all duration-300 rounded-xl hover:bg-red-50 group"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {state.wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
                    {state.wishlist.length}
                  </span>
                )}
              </Link>

              <Link 
                to="/cart" 
                className="relative p-3 text-gray-700 hover:text-[#8B1538] transition-all duration-300 rounded-xl hover:bg-pink-50 group"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-bounce">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Banner with Carousel */}
        <div className="mb-8">
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <div className="w-full overflow-hidden h-64 sm:h-80 lg:h-96">
              <img 
                src={banners[currentBannerIndex].image}
                alt={banners[currentBannerIndex].title} 
                className="w-full h-full object-cover block"
              />
            </div>

            {/* Interactive Carousel Dots */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentBannerIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentBannerIndex 
                      ? 'bg-white scale-125 shadow-lg' 
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            >
              <ChevronDown className="w-5 h-5 rotate-90" />
            </button>
            
            <button
              onClick={() => setCurrentBannerIndex((prev) => (prev + 1) % banners.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            >
              <ChevronDown className="w-5 h-5 -rotate-90" />
            </button>
          </div>
        </div>

        {/* Categories Navigation Bar */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-8">
          <div className="px-6 py-4">
            <div className="flex items-center">
              {/* Left Navigation Arrow */}
              <button 
                onClick={() => scrollCategoryContainer('left')}
                className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm mr-4"
              >
                <ChevronDown className="w-4 h-4 rotate-90 text-gray-600" />
              </button>

              {/* Categories Container */}
              <div className="flex-1 overflow-hidden">
                <div 
                  className="flex items-center space-x-4" 
                  id="categoryContainer" 
                  style={{
                    scrollBehavior: 'smooth', 
                    overflowX: 'auto', 
                    scrollbarWidth: 'none', 
                    msOverflowStyle: 'none'
                  }}
                >
                  {/* All Products Button */}
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`whitespace-nowrap px-6 py-3 rounded-lg font-medium transition-all ${
                      selectedCategory === ''
                        ? 'bg-[#8B1538] text-white shadow-lg'
                        : 'bg-gray-50 text-gray-700 hover:bg-pink-50 hover:text-[#8B1538] border border-gray-200'
                    }`}
                  >
                    All Products
                  </button>

                  {/* Category Buttons */}
                  {sortedCategories.map((category: Category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`whitespace-nowrap px-6 py-3 rounded-lg font-medium transition-all ${
                        selectedCategory === category.id
                          ? 'bg-[#8B1538] text-white shadow-lg'
                          : 'bg-gray-50 text-gray-700 hover:bg-pink-50 hover:text-[#8B1538] border border-gray-200'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Right Navigation Arrow */}
              <button 
                onClick={() => scrollCategoryContainer('right')}
                className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm ml-4"
              >
                <ChevronDown className="w-4 h-4 -rotate-90 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-8">
          {/* Sidebar */}
          <div className={`xl:w-64 ${showMobileFilters ? 'fixed inset-0 z-50 bg-white overflow-y-auto' : 'hidden xl:block'}`}>
            <div className="space-y-6">
              {/* Search Section */}
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                <div className="xl:hidden flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                  <button 
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search wellness products..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-1 focus:ring-pink-200 transition-all bg-white text-sm"
                  />
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              {/* Filters */}
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Advanced Filters</h3>
                
                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                  </label>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max={maxPrice}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-3 bg-pink-200 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #8B1538 0%, #8B1538 ${(priceRange[1] / maxPrice) * 100}%, #fce7f3 ${(priceRange[1] / maxPrice) * 100}%, #fce7f3 100%)`
                      }}
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>₹0</span>
                      <span>₹{maxPrice}</span>
                    </div>
                  </div>
                </div>

                {/* Brands */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Brands</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {brands.map((brand: string) => (
                      <label key={brand} className="flex items-center group cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandToggle(brand)}
                          className="mr-3 text-[#8B1538] rounded focus:ring-pink-500"
                        />
                        <span className="text-sm group-hover:text-[#8B1538] transition-colors">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Forms */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Product Forms</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {forms.map((form: string) => (
                      <label key={form} className="flex items-center group cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedForms.includes(form)}
                          onChange={() => handleFormToggle(form)}
                          className="mr-3 text-[#8B1538] rounded focus:ring-pink-500"
                        />
                        <span className="text-sm group-hover:text-[#8B1538] transition-colors">{form}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="w-full py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all transform hover:scale-105 shadow-lg"
                  >
                    Clear All Filters ({activeFiltersCount})
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center space-x-1 text-gray-600">
                      <Package className="w-4 h-4" />
                      <span className="font-medium">{filteredProducts.length} of {mockProducts.length} products</span>
                    </span>
                    {!selectedCategory && !searchTerm && (
                      <div className="flex items-center space-x-1 px-3 py-1 bg-pink-100 rounded-full border border-pink-200">
                        <span className="text-[#8B1538] text-sm font-medium">Premium homeopathic & herbal remedies</span>
                      </div>
                    )}
                    {searchTerm && (
                      <span className="flex items-center space-x-1 text-gray-600">
                        <Search className="w-4 h-4" />
                        <span>for "{searchTerm}"</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Mobile Filter Toggle */}
                  <button
                    onClick={() => setShowMobileFilters(true)}
                    className="xl:hidden flex items-center space-x-2 px-4 py-2 bg-[#8B1538] text-white rounded-lg hover:bg-[#7A1230] transition-all shadow-sm"
                  >
                    <Filter className="w-4 h-4" />
                    <span className="font-medium">Filters</span>
                    {activeFiltersCount > 0 && (
                      <span className="bg-white/20 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                        {activeFiltersCount}
                      </span>
                    )}
                  </button>

                  {/* View Toggle */}
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-md transition-all ${
                        viewMode === 'grid' 
                          ? 'bg-white text-[#8B1538] shadow-sm' 
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-md transition-all ${
                        viewMode === 'list' 
                          ? 'bg-white text-[#8B1538] shadow-sm' 
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-1 focus:ring-pink-200 bg-white text-sm font-medium"
                  >
                    <option value="name">Default sorting</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest First</option>
                    <option value="bestseller">Best Sellers</option>
                    <option value="discount">Highest Discount</option>
                  </select>
                </div>
              </div>

              {/* Filter Chips */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-200">
                  {searchTerm && (
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-pink-100 text-[#8B1538] border border-pink-200">
                      <Search className="w-4 h-4 mr-2" />
                      "{searchTerm}"
                      <button
                        onClick={() => setSearchTerm('')}
                        className="ml-2 text-[#8B1538] hover:text-[#7A1230] hover:bg-pink-200 rounded-full p-1 transition-all"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedCategory && (
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
                      <span className="mr-2">
                        {categories.find(c => c.id === selectedCategory)?.name}
                      </span>
                      <button
                        onClick={() => setSelectedCategory('')}
                        className="ml-2 text-blue-600 hover:text-blue-800 hover:bg-blue-200 rounded-full p-1 transition-all"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedBrands.map((brand: string) => (
                    <span key={brand} className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-purple-100 text-purple-800 border border-purple-200">
                      {brand}
                      <button
                        onClick={() => handleBrandToggle(brand)}
                        className="ml-2 text-purple-600 hover:text-purple-800 hover:bg-purple-200 rounded-full p-1 transition-all"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedForms.map((form: string) => (
                    <span key={form} className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-orange-100 text-orange-800 border border-orange-200">
                      {form}
                      <button
                        onClick={() => handleFormToggle(form)}
                        className="ml-2 text-orange-600 hover:text-orange-800 hover:bg-orange-200 rounded-full p-1 transition-all"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Products Grid/List */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                  <Search className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No products found</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-8 py-4 bg-[#8B1538] text-white rounded-xl hover:bg-[#7A1230] transition-all font-medium shadow-lg transform hover:scale-105"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4' 
                  : 'space-y-4'
              }`}>
                {filteredProducts.map((product: Product) => (
                  <SchwabeProductCard
                    key={product.id}
                    product={product}
                    className={viewMode === 'list' ? 'flex' : ''}
                  />
                ))}
              </div>
            )}

            {/* Load More Button */}
            {filteredProducts.length > 0 && filteredProducts.length >= 20 && (
              <div className="text-center mt-12">
                <button className="px-10 py-4 bg-[#8B1538] text-white rounded-xl hover:bg-[#7A1230] transition-all font-medium shadow-lg transform hover:scale-105">
                  Load More Products
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Footer */}
      <div className="bg-white border-t border-gray-200 py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Premium Collection</h3>
            <p className="text-gray-600">Trusted natural wellness solutions for better health</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#8B1538] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-[#8B1538] mb-1">{mockProducts.length}+</div>
              <div className="text-sm text-gray-600 font-medium">Premium Products</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-yellow-600 mb-1">{mockProducts.filter(p => p.isBestSeller).length}</div>
              <div className="text-sm text-gray-600 font-medium">Best Sellers</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#A01B4A] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                <Grid className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-[#A01B4A] mb-1">{categories.length}</div>
              <div className="text-sm text-gray-600 font-medium">Health Categories</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#7A1230] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-[#7A1230] mb-1">{brands.length}</div>
              <div className="text-sm text-gray-600 font-medium">Trusted Brands</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button for Mobile */}
      <div className="xl:hidden fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="bg-[#8B1538] text-white p-4 rounded-full shadow-2xl hover:bg-[#7A1230] transition-all transform hover:scale-110"
        >
          <Filter className="w-6 h-6" />
          {activeFiltersCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-pulse">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductsPage;










// import React, { useState, useMemo } from 'react';
// import { useSearchParams, Link, useNavigate } from 'react-router-dom';
// import { Grid, List, Search, X, ChevronDown, Heart, ShoppingBag, User, Home, Star, Filter, ChevronRight, Package, Award } from 'lucide-react';
// import { useApp } from '../contexts/AppContext';

// // Import from your actual productMockData file
// import { 
//   mockProducts,
//   updatedCategories as categories,
//   brands,
//   productForms as forms,
//   type Product,
//   type Category
// } from '../ProductData/productmockData';

// // Banner interface with all required properties
// interface Banner {
//   type: string;
//   title: string;
//   subtitle?: string;
//   image: string;
//   bgGradient: string;
//   badgeColor?: string;
//   discount?: string;
//   discountSubtext?: string;
//   buttonText?: string;
//   badgeText?: string;
// }

// // Helper function to get review count safely
// const getReviewCount = (product: Product): number => {
//   // Handle both array of reviews and direct reviewCount
//   if (product.reviews && Array.isArray(product.reviews)) {
//     return product.reviews.length;
//   }
//   if (typeof product.reviewCount === 'number') {
//     return product.reviewCount;
//   }
//   return 0;
// };

// // Enhanced Product Card Component
// interface SchwabeProductCardProps {
//   product: Product;
//   className?: string;
// }

// const SchwabeProductCard: React.FC<SchwabeProductCardProps> = ({ product, className = '' }) => {
//   const { state, dispatch } = useApp();
//   const navigate = useNavigate();
//   const [imageError, setImageError] = useState(false);
  
//   const isInWishlist = state.wishlist.some((item: any) => item.id === product.id);

//   const handleImageError = () => {
//     setImageError(true);
//   };

//   const addToWishlist = () => {
//     if (isInWishlist) {
//       dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
//     } else {
//       dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
//     }
//   };

//   const handleViewDetails = () => {
//     navigate(`/product/${product.id}`);
//   };

//   const placeholderImage = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23ffffff'/%3E%3Crect x='25' y='25' width='250' height='250' rx='8' fill='%23f8f9fa' stroke='%23e9ecef' stroke-width='1'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='12' text-anchor='middle' fill='%236c757d'%3E${encodeURIComponent(product.brand)}%3C/text%3E%3Ctext x='150' y='160' font-family='Arial' font-size='14' font-weight='bold' text-anchor='middle' fill='%23495057'%3E${encodeURIComponent(product.name)}%3C/text%3E%3Ctext x='150' y='180' font-family='Arial' font-size='10' text-anchor='middle' fill='%23adb5bd'%3E${encodeURIComponent(product.form)}%3C/text%3E%3C/svg%3E`;

//   const imageToUse = imageError ? placeholderImage : (product.image || product.images?.[0] || placeholderImage);

//   return (
//     <div className={`bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden group relative h-full flex flex-col ${className}`}>
//       {/* Discount Badge */}
//       {product.discount > 0 && (
//         <div className="absolute top-2 left-2 z-10">
//           <span className="bg-[#8B1538] text-white text-xs font-bold px-1.5 py-0.5 rounded">
//             -{product.discount}%
//           </span>
//         </div>
//       )}

//       {/* Best Seller Badge */}
//       {product.isBestSeller && (
//         <div className="absolute top-2 left-2 z-10" style={{ marginTop: product.discount > 0 ? '22px' : '0' }}>
//           <span className="bg-yellow-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
//             Best Seller
//           </span>
//         </div>
//       )}

//       {/* Wishlist Icon */}
//       <button 
//         onClick={addToWishlist}
//         className="absolute top-2 right-2 z-10 p-1 rounded-full bg-white shadow-sm hover:shadow-md transition-all duration-200"
//       >
//         <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
//       </button>

//       {/* Product Image */}
//       <div className="relative bg-white h-32 overflow-hidden flex-shrink-0">
//         <img
//           src={imageToUse}
//           alt={product.name}
//           className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
//           onError={handleImageError}
//         />
//       </div>

//       {/* Product Info */}
//       <div className="p-2.5 flex flex-col flex-grow">
//         {/* Brand */}
//         <div className="text-xs text-gray-500 mb-1 font-medium">{product.brand}</div>
        
//         {/* Product Name */}
//         <Link to={`/product/${product.id}`}>
//           <h3 className="font-semibold text-gray-900 text-sm mb-1.5 line-clamp-2 hover:text-[#8B1538] cursor-pointer transition-colors leading-tight h-10">
//             {product.name}
//           </h3>
//         </Link>

//         {/* Potency & Form */}
//         <div className="flex items-center space-x-1 mb-2 text-xs">
//           {product.potency && (
//             <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-xs">
//               {product.potency}
//             </span>
//           )}
//           <span className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">
//             {product.form}
//           </span>
//         </div>

//         {/* Rating */}
//         <div className="flex items-center mb-2">
//           <div className="flex items-center">
//             {[...Array(5)].map((_, i) => (
//               <Star
//                 key={i}
//                 className={`w-3 h-3 ${
//                   i < Math.floor(product.rating)
//                     ? 'text-yellow-400 fill-current'
//                     : 'text-gray-300'
//                 }`}
//               />
//             ))}
//           </div>
//           <span className="text-xs text-gray-500 ml-1">({getReviewCount(product)})</span>
//         </div>

//         {/* Pricing */}
//         <div className="mb-2">
//           {product.mrp && product.mrp > product.price && (
//             <div className="text-xs text-gray-400 line-through">
//               ₹{product.mrp.toFixed(0)}
//             </div>
//           )}
//           <div className="text-base font-bold text-[#8B1538]">
//             ₹{product.price.toFixed(0)}
//           </div>
//           {product.discount > 0 && (
//             <div className="text-xs text-green-600">
//               Save {product.discount}%
//             </div>
//           )}
//         </div>

//         {/* Stock Status */}
//         <div className="mb-2">
//           {product.inStock ? (
//             <span className="text-xs text-green-600 font-medium">✓ In Stock</span>
//           ) : (
//             <span className="text-xs text-red-600 font-medium">Out of Stock</span>
//           )}
//         </div>

//         {/* Indications */}
//         <div className="text-xs text-gray-600 mb-3 line-clamp-2 flex-grow">
//           <span className="font-medium">For:</span> {product.indications}
//         </div>

//         {/* View Product Button - Navigate to detail page */}
//         <div className="mt-auto">
//           <button 
//             onClick={handleViewDetails}
//             disabled={!product.inStock}
//             className={`transition-all duration-300 text-white font-semibold flex items-center justify-center group/btn overflow-hidden ${
//               !product.inStock
//                 ? 'w-full bg-gray-300 cursor-not-allowed py-2 px-3 rounded text-xs'
//                 : 'w-8 h-8 bg-[#8B1538] hover:bg-[#7A1230] hover:w-full hover:py-2 hover:px-3 hover:rounded rounded-full mx-auto text-sm hover:text-xs'
//             }`}
//           >
//             {!product.inStock ? (
//               <span>Out of Stock</span>
//             ) : (
//               <>
//                 <span className="group-hover/btn:hidden">→</span>
//                 <span className="hidden group-hover/btn:block">View Details</span>
//               </>
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const ProductsPage: React.FC = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const { state } = useApp();
  
//   const [searchTerm, setSearchTerm] = useState<string>(searchParams.get('search') || '');
//   const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || '');
//   const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
//   const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
//   const [selectedForms, setSelectedForms] = useState<string[]>([]);
//   const [sortBy, setSortBy] = useState<string>('name');
//   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
//   const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
//   const [currentBannerIndex, setCurrentBannerIndex] = useState<number>(0);

//   // Banner data
//   const banners: Banner[] = [
//     {
//       type: "simple",
//       title: "Premium Homeopathic Medicine Collection",
//       subtitle: "",
//       image: "https://ukhmb.com/images/default.jpg",
//       bgGradient: "from-gray-50 via-white to-gray-50",
//       badgeColor: "",
//       discount: "",
//       discountSubtext: "",
//       buttonText: "",
//       badgeText: ""
//     },
//     {
//       type: "simple",
//       title: "Natural Hair Care Solutions",
//       subtitle: "",
//       image: "https://www.eshwarappahomeopathyclinics.com/img/banner18.jpg",
//       bgGradient: "from-white to-gray-50",
//       badgeColor: "",
//       discount: "",
//       discountSubtext: "",
//       buttonText: "",
//       badgeText: ""
//     },
//     {
//       type: "simple",
//       title: "Trusted Wellness Partners",
//       subtitle: "",
//       image: "https://drratnakarsynopsisclinics.com/images/vision-mission-img.jpg",
//       bgGradient: "from-white to-gray-50",
//       badgeColor: "",
//       discount: "",
//       discountSubtext: "",
//       buttonText: "",
//       badgeText: ""
//     }
//   ];

//   // Auto-rotate banners
//   React.useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [banners.length]);

//   const cartItemCount = state.cart.reduce((total: number, item: any) => total + item.quantity, 0);
//   const maxPrice = Math.max(...mockProducts.map(p => p.price));

//   // Create sorted categories from your updated categories - sorted by product count
//   const sortedCategories = [...categories].sort((a, b) => b.productCount - a.productCount);

//   const filteredProducts = useMemo(() => {
//     let filtered: Product[] = [...mockProducts];

//     // Search filter
//     if (searchTerm) {
//       const lowerQuery = searchTerm.toLowerCase();
//       filtered = filtered.filter(product => 
//         product.name.toLowerCase().includes(lowerQuery) ||
//         product.brand.toLowerCase().includes(lowerQuery) ||
//         product.indications.toLowerCase().includes(lowerQuery) ||
//         product.diseaseCategory.toLowerCase().includes(lowerQuery)
//       );
//     }

//     // Category filter
//     if (selectedCategory) {
//       filtered = filtered.filter(product => product.category === selectedCategory);
//     }

//     // Brand filter
//     if (selectedBrands.length > 0) {
//       filtered = filtered.filter(product => selectedBrands.includes(product.brand));
//     }

//     // Price range filter
//     filtered = filtered.filter(product => 
//       product.price >= priceRange[0] && product.price <= priceRange[1]
//     );

//     // Form filter
//     if (selectedForms.length > 0) {
//       filtered = filtered.filter(product => selectedForms.includes(product.form));
//     }

//     // Ensure all products are in stock (force override any data issues)
//     filtered = filtered.map(product => ({
//       ...product,
//       inStock: true
//     }));

//     // Sorting
//     filtered.sort((a, b) => {
//       switch (sortBy) {
//         case 'price-low':
//           return a.price - b.price;
//         case 'price-high':
//           return b.price - a.price;
//         case 'rating':
//           return b.rating - a.rating;
//         case 'newest':
//           return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
//         case 'discount':
//           return b.discount - a.discount;
//         case 'bestseller':
//           return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
//         default:
//           return a.name.localeCompare(b.name);
//       }
//     });

//     return filtered;
//   }, [searchTerm, selectedCategory, selectedBrands, priceRange, selectedForms, sortBy]);

//   const handleBrandToggle = (brand: string) => {
//     setSelectedBrands(prev => 
//       prev.includes(brand) 
//         ? prev.filter(b => b !== brand)
//         : [...prev, brand]
//     );
//   };

//   const handleFormToggle = (form: string) => {
//     setSelectedForms(prev => 
//       prev.includes(form) 
//         ? prev.filter(f => f !== form)
//         : [...prev, form]
//     );
//   };

//   const clearFilters = () => {
//     setSearchTerm('');
//     setSelectedCategory('');
//     setSelectedBrands([]);
//     setPriceRange([0, maxPrice]);
//     setSelectedForms([]);
//     setSearchParams({});
//   };

//   const activeFiltersCount = 
//     (searchTerm ? 1 : 0) +
//     (selectedCategory ? 1 : 0) +
//     selectedBrands.length +
//     selectedForms.length +
//     (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0);

//   const scrollCategoryContainer = (direction: 'left' | 'right') => {
//     const container = document.getElementById('categoryContainer');
//     if (container) {
//       const scrollAmount = direction === 'left' ? -200 : 200;
//       container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm border-b border-gray-100">
//         {/* Top Navigation Bar */}
//         <div className="bg-[#8B1538] text-white">
//           <div className="container mx-auto px-4">
//             <div className="flex items-center justify-between py-2 text-sm">
//               <div className="flex items-center space-x-6">
//                 <span className="flex items-center space-x-1">
//                   <span>Free Shipping on orders worth ≥ Rs. 350!</span>
//                 </span>
//                 <span className="flex items-center space-x-1">
//                   <span>Get 20% off Use code: HOMEO20</span>
//                 </span>
//               </div>
//               <div className="flex items-center space-x-4">
//                 <span className="flex items-center space-x-1">
//                   <span>Contact us: +91 98184 78833</span>
//                 </span>
//                 <span className="flex items-center space-x-1">
//                   <span>Email: Hello@homoeoenliv@gmail.com</span>
//                 </span>
//                 <Link to="/account" className="hover:text-pink-200 transition-colors flex items-center space-x-1">
//                   <User className="w-4 h-4" />
//                   <span>Account</span>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Main Header */}
//         <div className="container mx-auto px-2">
//           <div className="flex items-center justify-between py-2">
//             {/* Logo */}
//             <div className="flex items-center space-x-6">
//               <Link to="/" className="flex items-center space-x-3 group">
//                 <img
//                   src="/Images/productimg.jpeg"
//                   alt="Homoeo-en-live Logo"
//                   className="h-24 w-48 object-contain"
//                   loading="eager"
//                   decoding="async"
//                 />
//               </Link>

//               {/* Breadcrumb */}
//               <nav className="hidden md:flex text-sm text-gray-600 bg-gray-50 rounded-full px-4 py-2">
//                 <Link to="/" className="flex items-center space-x-2 hover:text-[#8B1538] transition-colors">
//                   <Home className="w-6 h-6" />
//                   <span>Home</span>
//                 </Link>
//                 <ChevronRight className="w-6 h-6 mx-2 text-gray-400" />
//                 <span className="text-gray-900 font-medium">Products</span>
//                 {selectedCategory && (
//                   <>
//                     <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
//                     <span className="text-[#8B1538] font-medium">
//                       {categories.find(c => c.id === selectedCategory)?.name}
//                     </span>
//                   </>
//                 )}
//               </nav>
//             </div>

//             {/* User Actions */}
//             <div className="flex items-center space-x-3">
//               <Link 
//                 to="/wishlist" 
//                 className="relative p-3 text-gray-700 hover:text-red-600 transition-all duration-300 rounded-xl hover:bg-red-50 group"
//               >
//                 <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
//                 {state.wishlist.length > 0 && (
//                   <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
//                     {state.wishlist.length}
//                   </span>
//                 )}
//               </Link>

//               <Link 
//                 to="/cart" 
//                 className="relative p-3 text-gray-700 hover:text-[#8B1538] transition-all duration-300 rounded-xl hover:bg-pink-50 group"
//               >
//                 <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
//                 {cartItemCount > 0 && (
//                   <span className="absolute -top-1 -right-1 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-bounce">
//                     {cartItemCount}
//                   </span>
//                 )}
//               </Link>
//             </div>
//           </div>
//         </div>
//       </header>

//       <div className="container mx-auto px-4 py-8">
//         {/* Banner with Carousel */}
//         <div className="mb-8">
//           <div className="relative overflow-hidden rounded-2xl shadow-lg">
//             <div className="w-full overflow-hidden h-64 sm:h-80 lg:h-96">
//               <img 
//                 src={banners[currentBannerIndex].image}
//                 alt={banners[currentBannerIndex].title} 
//                 className="w-full h-full object-cover block"
//               />
//             </div>

//             {/* Interactive Carousel Dots */}
//             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
//               {banners.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentBannerIndex(index)}
//                   className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                     index === currentBannerIndex 
//                       ? 'bg-white scale-125 shadow-lg' 
//                       : 'bg-white/50 hover:bg-white/75'
//                   }`}
//                 />
//               ))}
//             </div>

//             {/* Navigation Arrows */}
//             <button
//               onClick={() => setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length)}
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
//             >
//               <ChevronDown className="w-5 h-5 rotate-90" />
//             </button>
            
//             <button
//               onClick={() => setCurrentBannerIndex((prev) => (prev + 1) % banners.length)}
//               className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
//             >
//               <ChevronDown className="w-5 h-5 -rotate-90" />
//             </button>
//           </div>
//         </div>

//         {/* Categories Navigation Bar */}
//         <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-8">
//           <div className="px-6 py-4">
//             <div className="flex items-center">
//               {/* Left Navigation Arrow */}
//               <button 
//                 onClick={() => scrollCategoryContainer('left')}
//                 className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm mr-4"
//               >
//                 <ChevronDown className="w-4 h-4 rotate-90 text-gray-600" />
//               </button>

//               {/* Categories Container */}
//               <div className="flex-1 overflow-hidden">
//                 <div 
//                   className="flex items-center space-x-4" 
//                   id="categoryContainer" 
//                   style={{
//                     scrollBehavior: 'smooth', 
//                     overflowX: 'auto', 
//                     scrollbarWidth: 'none', 
//                     msOverflowStyle: 'none'
//                   }}
//                 >
//                   {/* All Products Button */}
//                   <button
//                     onClick={() => setSelectedCategory('')}
//                     className={`whitespace-nowrap px-6 py-3 rounded-lg font-medium transition-all ${
//                       selectedCategory === ''
//                         ? 'bg-[#8B1538] text-white shadow-lg'
//                         : 'bg-gray-50 text-gray-700 hover:bg-pink-50 hover:text-[#8B1538] border border-gray-200'
//                     }`}
//                   >
//                     All Products
//                   </button>

//                   {/* Category Buttons */}
//                   {sortedCategories.map((category: Category) => (
//                     <button
//                       key={category.id}
//                       onClick={() => setSelectedCategory(category.id)}
//                       className={`whitespace-nowrap px-6 py-3 rounded-lg font-medium transition-all ${
//                         selectedCategory === category.id
//                           ? 'bg-[#8B1538] text-white shadow-lg'
//                           : 'bg-gray-50 text-gray-700 hover:bg-pink-50 hover:text-[#8B1538] border border-gray-200'
//                       }`}
//                     >
//                       {category.name}
//                     </button>
//                   ))}
//                 </div>
//               </div>
              
//               {/* Right Navigation Arrow */}
//               <button 
//                 onClick={() => scrollCategoryContainer('right')}
//                 className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm ml-4"
//               >
//                 <ChevronDown className="w-4 h-4 -rotate-90 text-gray-600" />
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col xl:flex-row gap-8">
//           {/* Sidebar */}
//           <div className={`xl:w-64 ${showMobileFilters ? 'fixed inset-0 z-50 bg-white overflow-y-auto' : 'hidden xl:block'}`}>
//             <div className="space-y-6">
//               {/* Search Section */}
//               <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
//                 <div className="xl:hidden flex items-center justify-between mb-4">
//                   <h3 className="text-lg font-bold text-gray-900">Filters</h3>
//                   <button 
//                     onClick={() => setShowMobileFilters(false)}
//                     className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 </div>

//                 <div className="relative">
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search wellness products..."
//                     className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-1 focus:ring-pink-200 transition-all bg-white text-sm"
//                   />
//                   <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
//                 </div>
//               </div>

//               {/* Filters */}
//               <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
//                 <h3 className="text-lg font-bold text-gray-900 mb-4">Advanced Filters</h3>
                
//                 {/* Price Range */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold text-gray-700 mb-3">
//                     Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="range"
//                       min="0"
//                       max={maxPrice}
//                       value={priceRange[1]}
//                       onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
//                       className="w-full h-3 bg-pink-200 rounded-lg appearance-none cursor-pointer"
//                       style={{
//                         background: `linear-gradient(to right, #8B1538 0%, #8B1538 ${(priceRange[1] / maxPrice) * 100}%, #fce7f3 ${(priceRange[1] / maxPrice) * 100}%, #fce7f3 100%)`
//                       }}
//                     />
//                     <div className="flex justify-between text-xs text-gray-500 mt-2">
//                       <span>₹0</span>
//                       <span>₹{maxPrice}</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Brands */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold text-gray-700 mb-3">Brands</label>
//                   <div className="space-y-2 max-h-40 overflow-y-auto">
//                     {brands.map((brand: string) => (
//                       <label key={brand} className="flex items-center group cursor-pointer">
//                         <input
//                           type="checkbox"
//                           checked={selectedBrands.includes(brand)}
//                           onChange={() => handleBrandToggle(brand)}
//                           className="mr-3 text-[#8B1538] rounded focus:ring-pink-500"
//                         />
//                         <span className="text-sm group-hover:text-[#8B1538] transition-colors">{brand}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Forms */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold text-gray-700 mb-3">Product Forms</label>
//                   <div className="space-y-2 max-h-40 overflow-y-auto">
//                     {forms.map((form: string) => (
//                       <label key={form} className="flex items-center group cursor-pointer">
//                         <input
//                           type="checkbox"
//                           checked={selectedForms.includes(form)}
//                           onChange={() => handleFormToggle(form)}
//                           className="mr-3 text-[#8B1538] rounded focus:ring-pink-500"
//                         />
//                         <span className="text-sm group-hover:text-[#8B1538] transition-colors">{form}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Clear Filters */}
//                 {activeFiltersCount > 0 && (
//                   <button
//                     onClick={clearFilters}
//                     className="w-full py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all transform hover:scale-105 shadow-lg"
//                   >
//                     Clear All Filters ({activeFiltersCount})
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="flex-1">
//             {/* Top Bar */}
//             <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200">
//               <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
//                 <div className="flex-1">
//                   <div className="flex items-center space-x-4 text-sm">
//                     <span className="flex items-center space-x-1 text-gray-600">
//                       <Package className="w-4 h-4" />
//                       <span className="font-medium">{filteredProducts.length} of {mockProducts.length} products</span>
//                     </span>
//                     {!selectedCategory && !searchTerm && (
//                       <div className="flex items-center space-x-1 px-3 py-1 bg-pink-100 rounded-full border border-pink-200">
//                         <span className="text-[#8B1538] text-sm font-medium">Premium homeopathic & herbal remedies</span>
//                       </div>
//                     )}
//                     {searchTerm && (
//                       <span className="flex items-center space-x-1 text-gray-600">
//                         <Search className="w-4 h-4" />
//                         <span>for "{searchTerm}"</span>
//                       </span>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-3">
//                   {/* Mobile Filter Toggle */}
//                   <button
//                     onClick={() => setShowMobileFilters(true)}
//                     className="xl:hidden flex items-center space-x-2 px-4 py-2 bg-[#8B1538] text-white rounded-lg hover:bg-[#7A1230] transition-all shadow-sm"
//                   >
//                     <Filter className="w-4 h-4" />
//                     <span className="font-medium">Filters</span>
//                     {activeFiltersCount > 0 && (
//                       <span className="bg-white/20 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
//                         {activeFiltersCount}
//                       </span>
//                     )}
//                   </button>

//                   {/* View Toggle */}
//                   <div className="flex bg-gray-100 rounded-lg p-1">
//                     <button
//                       onClick={() => setViewMode('grid')}
//                       className={`p-2 rounded-md transition-all ${
//                         viewMode === 'grid' 
//                           ? 'bg-white text-[#8B1538] shadow-sm' 
//                           : 'text-gray-600 hover:text-gray-900'
//                       }`}
//                     >
//                       <Grid className="w-4 h-4" />
//                     </button>
//                     <button
//                       onClick={() => setViewMode('list')}
//                       className={`p-2 rounded-md transition-all ${
//                         viewMode === 'list' 
//                           ? 'bg-white text-[#8B1538] shadow-sm' 
//                           : 'text-gray-600 hover:text-gray-900'
//                       }`}
//                     >
//                       <List className="w-4 h-4" />
//                     </button>
//                   </div>

//                   {/* Sort Dropdown */}
//                   <select
//                     value={sortBy}
//                     onChange={(e) => setSortBy(e.target.value)}
//                     className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-1 focus:ring-pink-200 bg-white text-sm font-medium"
//                   >
//                     <option value="name">Default sorting</option>
//                     <option value="price-low">Price: Low to High</option>
//                     <option value="price-high">Price: High to Low</option>
//                     <option value="rating">Highest Rated</option>
//                     <option value="newest">Newest First</option>
//                     <option value="bestseller">Best Sellers</option>
//                     <option value="discount">Highest Discount</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Filter Chips */}
//               {activeFiltersCount > 0 && (
//                 <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-200">
//                   {searchTerm && (
//                     <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-pink-100 text-[#8B1538] border border-pink-200">
//                       <Search className="w-4 h-4 mr-2" />
//                       "{searchTerm}"
//                       <button
//                         onClick={() => setSearchTerm('')}
//                         className="ml-2 text-[#8B1538] hover:text-[#7A1230] hover:bg-pink-200 rounded-full p-1 transition-all"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   )}
//                   {selectedCategory && (
//                     <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                       <span className="mr-2">
//                         {categories.find(c => c.id === selectedCategory)?.name}
//                       </span>
//                       <button
//                         onClick={() => setSelectedCategory('')}
//                         className="ml-2 text-blue-600 hover:text-blue-800 hover:bg-blue-200 rounded-full p-1 transition-all"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   )}
//                   {selectedBrands.map((brand: string) => (
//                     <span key={brand} className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-purple-100 text-purple-800 border border-purple-200">
//                       {brand}
//                       <button
//                         onClick={() => handleBrandToggle(brand)}
//                         className="ml-2 text-purple-600 hover:text-purple-800 hover:bg-purple-200 rounded-full p-1 transition-all"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   ))}
//                   {selectedForms.map((form: string) => (
//                     <span key={form} className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-orange-100 text-orange-800 border border-orange-200">
//                       {form}
//                       <button
//                         onClick={() => handleFormToggle(form)}
//                         className="ml-2 text-orange-600 hover:text-orange-800 hover:bg-orange-200 rounded-full p-1 transition-all"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Products Grid/List */}
//             {filteredProducts.length === 0 ? (
//               <div className="text-center py-20">
//                 <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
//                   <Search className="w-16 h-16 text-gray-400" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">No products found</h3>
//                 <p className="text-gray-600 mb-8 max-w-md mx-auto">
//                   We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
//                 </p>
//                 <button
//                   onClick={clearFilters}
//                   className="px-8 py-4 bg-[#8B1538] text-white rounded-xl hover:bg-[#7A1230] transition-all font-medium shadow-lg transform hover:scale-105"
//                 >
//                   Clear All Filters
//                 </button>
//               </div>
//             ) : (
//               <div className={`${
//                 viewMode === 'grid' 
//                   ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4' 
//                   : 'space-y-4'
//               }`}>
//                 {filteredProducts.map((product: Product) => (
//                   <SchwabeProductCard
//                     key={product.id}
//                     product={product}
//                     className={viewMode === 'list' ? 'flex' : ''}
//                   />
//                 ))}
//               </div>
//             )}

//             {/* Load More Button */}
//             {filteredProducts.length > 0 && filteredProducts.length >= 20 && (
//               <div className="text-center mt-12">
//                 <button className="px-10 py-4 bg-[#8B1538] text-white rounded-xl hover:bg-[#7A1230] transition-all font-medium shadow-lg transform hover:scale-105">
//                   Load More Products
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Stats Footer */}
//       <div className="bg-white border-t border-gray-200 py-12 mt-16">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-8">
//             <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Premium Collection</h3>
//             <p className="text-gray-600">Trusted natural wellness solutions for better health</p>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             <div className="text-center group hover:scale-105 transition-transform">
//               <div className="w-16 h-16 bg-[#8B1538] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <Package className="w-8 h-8 text-white" />
//               </div>
//               <div className="text-3xl font-bold text-[#8B1538] mb-1">{mockProducts.length}+</div>
//               <div className="text-sm text-gray-600 font-medium">Premium Products</div>
//             </div>
//             <div className="text-center group hover:scale-105 transition-transform">
//               <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <Award className="w-8 h-8 text-white" />
//               </div>
//               <div className="text-3xl font-bold text-yellow-600 mb-1">{mockProducts.filter(p => p.isBestSeller).length}</div>
//               <div className="text-sm text-gray-600 font-medium">Best Sellers</div>
//             </div>
//             <div className="text-center group hover:scale-105 transition-transform">
//               <div className="w-16 h-16 bg-[#A01B4A] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <Grid className="w-8 h-8 text-white" />
//               </div>
//               <div className="text-3xl font-bold text-[#A01B4A] mb-1">{categories.length}</div>
//               <div className="text-sm text-gray-600 font-medium">Health Categories</div>
//             </div>
//             <div className="text-center group hover:scale-105 transition-transform">
//               <div className="w-16 h-16 bg-[#7A1230] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <Star className="w-8 h-8 text-white" />
//               </div>
//               <div className="text-3xl font-bold text-[#7A1230] mb-1">{brands.length}</div>
//               <div className="text-sm text-gray-600 font-medium">Trusted Brands</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Floating Action Button for Mobile */}
//       <div className="xl:hidden fixed bottom-6 right-6 z-40">
//         <button
//           onClick={() => setShowMobileFilters(!showMobileFilters)}
//           className="bg-[#8B1538] text-white p-4 rounded-full shadow-2xl hover:bg-[#7A1230] transition-all transform hover:scale-110"
//         >
//           <Filter className="w-6 h-6" />
//           {activeFiltersCount > 0 && (
//             <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-pulse">
//               {activeFiltersCount}
//             </span>
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductsPage;