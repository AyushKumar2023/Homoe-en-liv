import React, { useState } from 'react';
import { Search, Calendar, ArrowRight } from 'lucide-react';

const BlogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    'All Articles',
    'Health Tips',
    'Homoeopathy Explained',
    'Pediatric Care',
    'Women\'s Health',
    'Men\'s Health'
  ];

  // Mock blog posts data with Homoeopathic themes and slugs
  const blogPosts = [
    // Featured post
    {
      id: 1,
      slug: "constitutional-Homoeopathy-holistic-approach",
      title: "Understanding Constitutional Homoeopathy: A Holistic Approach to Health",
      excerpt: "Discover how constitutional Homoeopathy works by treating the person as a whole, addressing the root cause of illness rather than just symptoms.",
      category: "Homoeopathy Explained",
      date: "Dec 15, 2024",
      image: "/Images/homoeopathy-img-2.png"
    },
    // Health Tips articles
    {
      id: 2,
      slug: "natural-ways-boost-immune-system",
      title: "10 Natural Ways to Boost Your Immune System with Homoeopathy",
      excerpt: "Learn about powerful Homoeopathic remedies and lifestyle changes that can strengthen your natural immunity.",
      category: "Health Tips",
      date: "Dec 12, 2024",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw1AZZ7I13ziUvEXawphgbalWSDsLNf3BJLQ&s"
    },
    {
      id: 3,
      slug: "Homoeopathic-remedies-sleep-stress",
      title: "Homoeopathic Remedies for Better Sleep and Stress Management",
      excerpt: "Discover gentle Homoeopathic solutions for insomnia, anxiety, and stress-related sleep disorders.",
      category: "Health Tips",
      date: "Dec 10, 2024",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"
    },
    {
      id: 4,
      slug: "building-healthy-habits-Homoeopathic-way",
      title: "Building Healthy Habits: The Homoeopathic Way to Wellness",
      excerpt: "How Homoeopathic principles can guide you in creating sustainable healthy habits for long-term wellbeing.",
      category: "Health Tips",
      date: "Dec 8, 2024",
      image: "https://wfmnyc.com/wp-content/uploads/2024/12/healthy-habits-scaled.jpeg"
    },
    // Homoeopathy Explained articles
    {
      id: 5,
      slug: "science-behind-Homoeopathic-potentization",
      title: "The Science Behind Homoeopathic Potentization",
      excerpt: "Understanding how Homoeopathic remedies are prepared and why dilution increases potency in Homoeopathic medicine.",
      category: "Homoeopathy Explained",
      date: "Dec 5, 2024",
      image: "/Images/homo.png"
    },
    {
      id: 6,
      slug: "miasms-Homoeopathy-chronic-disease-patterns",
      title: "Miasms in Homoeopathy: Understanding Chronic Disease Patterns",
      excerpt: "Learn about Hahnemann's theory of miasms and how they influence chronic disease treatment in Homoeopathy.",
      category: "Homoeopathy Explained",
      date: "Dec 3, 2024",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi4d27jgR9i56CeijusZHb6hke3jFkcciwhlo5JxS234UrcS_LU2Ro4giBp-LWfyzVnYs&usqp=CAU"
    },
   
    // Pediatric Care articles
    {
      id: 8,
      slug: "safe-Homoeopathic-remedies-childhood-ailments",
      title: "Safe Homoeopathic Remedies for Common Childhood Ailments",
      excerpt: "Gentle and effective Homoeopathic treatments for colic, teething, colds, and other common pediatric conditions.",
      category: "Pediatric Care",
      date: "Nov 30, 2024",
      image: "https://i.cbc.ca/1.2990305.1426084684!/cpImage/httpImage/image.jpg_gen/derivatives/16x9_1180/unproven-remedies-Homoeopathy.jpg?im=Resize%3D780"
    },
    {
      id: 9,
      slug: "building-immunity-children-constitutional-Homoeopathy",
      title: "Building Immunity in Children Through Constitutional Homoeopathy",
      excerpt: "How constitutional treatment helps strengthen children's natural defenses and promotes healthy development.",
      category: "Pediatric Care",
      date: "Nov 28, 2024",
      image: "https://www.schwabeindia.com/wp-content/uploads/2022/04/403-2.jpg"
    },
    {
      id: 10,
      slug: "Homoeopathic-approach-adhd-learning-difficulties",
      title: "Homoeopathic Approach to ADHD and Learning Difficulties",
      excerpt: "Understanding how Homoeopathy can support children with attention and learning challenges naturally.",
      category: "Pediatric Care",
      date: "Nov 25, 2024",
      image: "https://srisriayurvedahospital.org/wp-content/uploads/2024/11/Blog-Cover-1-1024x577.jpg"
    },
    // Women's Health articles
    {
      id: 11,
      slug: "menstrual-wellness",
      title: "Homoeopathic Support for Menstrual Wellness",
      excerpt: "Gentle Homoeopathic remedies to help regulate cycles and reduce menstrual discomfort naturally.",
      category: "Women's Health",
      date: "Nov 22, 2024",
      image: "https://www.health.com/thmb/OyiwxOBuG0Hu-DzdxoQA6GGcqMM=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Health-GettyImages-1149197894-3b31fa0990dc41399b870f84303284aa.jpg"
    },
    {
      id: 12,
      slug: "boosting-fertility-naturally-Homoeopathy",
      title: "Boosting Fertility Naturally with Homoeopathy",
      excerpt: "Learn how Homoeopathic treatments can enhance reproductive health and support conception safely.",
      category: "Women's Health",
      date: "Nov 20, 2024",
      image: "https://thenaturalparentmagazine.com/wp-content/uploads/2020/10/Pregnancy-65.jpg"
    },
    {
      id: 13,
      slug: "Homoeopathy-during-pregnancy-safe-natural-care",
      title: "Homoeopathy During Pregnancy: Safe and Natural Care",
      excerpt: "Explore Homoeopathic approaches to ease common pregnancy symptoms and support healthy childbirth preparation.",
      category: "Women's Health",
      date: "Nov 18, 2024",
      image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"
    },
    // Men's Health articles
    {
      id: 14,
      slug: "Homoeopathic-remedies-stress-anxiety-men",
      title: "Homoeopathic Remedies for Stress and Anxiety in Men",
      excerpt: "Explore natural Homoeopathic solutions to help men manage stress, anxiety, and mental fatigue effectively.",
      category: "Men's Health",
      date: "Nov 18, 2024",
      image: "https://plus.unsplash.com/premium_photo-1661775601929-8c775187bea6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 15,
      slug: "supporting-cardiovascular-health-Homoeopathy-men",
      title: "Supporting Cardiovascular Health with Homoeopathy for Men",
      excerpt: "Learn how Homoeopathic treatments and lifestyle adjustments can naturally support heart and blood vessel health.",
      category: "Men's Health",
      date: "Nov 16, 2024",
      image: "https://plus.unsplash.com/premium_photo-1666264200751-8a013663a89b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 16,
      slug: "Homoeopathic-approaches-boost-male-energy-vitality",
      title: "Homoeopathic Approaches to Boost Male Energy and Vitality",
      excerpt: "Discover gentle Homoeopathic remedies designed to enhance energy levels, stamina, and overall well-being in men.",
      category: "Men's Health",
      date: "Nov 14, 2024",
      image: "https://www.modernheartandvascular.com/wp-content/uploads/2022/10/men-running-feat.webp"
    }
  ];

  // Filter posts based on search and category
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'All Articles' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Show featured post only when All Articles is selected and no search term
  const featuredPost = (selectedCategory === '' || selectedCategory === 'All Articles') && searchTerm === '' ? filteredPosts[0] : null;
  
  // For "All Articles" or no category selected, show all posts except featured (if featured is shown)
  // For specific categories, show first 3 posts
  const otherPosts = (selectedCategory === '' || selectedCategory === 'All Articles') 
    ? (featuredPost ? filteredPosts.slice(1) : filteredPosts)  // Show all remaining posts
    : filteredPosts.slice(0, 3);  // Show first 3 for specific categories

  const handleReadMore = (post: any) => {
    // Navigate to the blog detail page using the slug
    window.location.href = `/blog/${post.slug}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Matching Contact/Consultation Page Size */}
      <section 
        className="relative h-[220px] md:h-[300px] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-opacity-40"></div>
        <div className="relative z-10 text-white px-4 drop-shadow-lg">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Health & Wellness Blog</h1>
          <p className="text-sm md:text-base">
            Discover tips, remedies, and insights for a healthier life
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Search and Categories */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-6 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-pink-200"
              />
              <Search className="absolute left-4 top-4 w-6 h-6 text-gray-400" />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category || (selectedCategory === '' && category === 'All Articles')
                    ? 'bg-[#8B1538] text-white'
                    : 'bg-white text-gray-600 hover:bg-pink-50 hover:text-[#8B1538]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Article - ONLY show when All Articles is selected and no search */}
        {featuredPost && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h2>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-48 lg:h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-[#8B1538] text-white rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                    <span className="bg-pink-100 text-[#8B1538] px-3 py-1 rounded-full">
                      {featuredPost.category}
                    </span>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div></div>
                    <button
                      onClick={() => handleReadMore(featuredPost)}
                      className="inline-flex items-center space-x-2 bg-[#8B1538] text-white px-6 py-3 rounded-lg hover:bg-[#7A1230] transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            {selectedCategory === '' || selectedCategory === 'All Articles' ? 'Recent Articles' : `${selectedCategory} Articles`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.length > 0 ? otherPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-pink-100 text-[#8B1538] px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#8B1538] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div></div>
                    <button
                      onClick={() => handleReadMore(post)}
                      className="text-[#8B1538] hover:text-[#7A1230] font-medium flex items-center space-x-1"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            )) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 text-lg">No articles found for the selected category.</p>
              </div>
            )}
          </div>
        </div>

        {/* Newsletter Subscription */}
        <section className="mt-16 bg-gradient-to-r from-[#8B1538] to-[#A01B4A] rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Stay Updated with Health Tips</h2>
          <p className="text-pink-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest health tips, natural remedies, 
            and wellness insights delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-l-xl border-0 focus:outline-none text-gray-900"
            />
            <button className="bg-[#7A1230] hover:bg-[#6B0F28] px-8 py-4 rounded-r-xl font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BlogPage;