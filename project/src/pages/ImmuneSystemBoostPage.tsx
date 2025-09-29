import React from 'react';

const ImmuneSystemBoostPage: React.FC = () => {
  return (
    <div 
      className="min-h-screen bg-white text-black" 
      style={{ fontFamily: 'Times New Roman, serif' }}
    >
      {/* Header Section */}
      <div 
        className="relative h-72 bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0)',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'white' }}
          >
            10 Natural Ways to Boost Your Immune System with Homoeopathy
          </h1>
          <p className="text-lg md:text-xl text-white">
            Powerful Homoeopathic remedies and lifestyle changes to strengthen your natural immunity.
          </p>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Understanding Natural Immunity
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          A strong immune system is your body's first line of defense against illness 
          and disease. While conventional medicine often focuses on treating symptoms 
          after they appear, Homoeopathy takes a preventive approach by strengthening 
          the body's natural defenses. This holistic method works by stimulating the 
          immune system's inherent ability to protect and heal itself, creating 
          long-lasting resilience rather than temporary fixes.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Constitutional Homoeopathic Support
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Constitutional Homoeopathic treatment addresses the individual's overall 
          health pattern rather than isolated symptoms. By selecting remedies that 
          match a person's unique physical, mental, and emotional characteristics, 
          Homoeopathy can strengthen the vital force that governs immune function. 
          This personalized approach helps correct underlying weaknesses that make 
          some individuals more susceptible to infections and illnesses than others.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Specific Immune-Supporting Remedies
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Several Homoeopathic remedies are known for their immune-enhancing properties. 
          Echinacea supports the body's natural resistance to infections, while 
          Oscillococcinum may help prevent seasonal illnesses. Arsenicum album can 
          strengthen overall vitality, and Thuja is often used to address vaccine-related 
          concerns. However, the most effective remedy varies from person to person, 
          making professional consultation essential for optimal results.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Proper nutrition forms the foundation of immune health. A diet rich in 
          fresh fruits, vegetables, whole grains, and lean proteins provides essential 
          vitamins and minerals that support immune function. Vitamin C from citrus 
          fruits, zinc from nuts and seeds, and antioxidants from colorful vegetables 
          all play crucial roles. Avoiding processed foods, excessive sugar, and 
          inflammatory substances helps maintain optimal immune system performance.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Lifestyle Factors for Immune Strength
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Regular physical activity, adequate sleep, and effective stress management 
          are vital components of immune health. Exercise stimulates circulation and 
          lymphatic drainage, helping the body eliminate toxins and distribute immune 
          cells effectively. Quality sleep allows the body to repair and regenerate, 
          while chronic stress can suppress immune function. Practices like meditation, 
          deep breathing, and spending time in nature can significantly reduce stress 
          levels and support overall well-being.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Environmental and Seasonal Support
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Environmental factors greatly influence immune health. Fresh air, sunlight 
          for vitamin D synthesis, and clean living spaces all contribute to stronger 
          immunity. During seasonal transitions, the body may need additional support 
          to adapt to changing weather patterns and increased exposure to pathogens. 
          Homoeopathic remedies can be particularly helpful during these vulnerable 
          periods, providing gentle support as the body adjusts to new environmental 
          conditions.
        </p>

    
        <p className="text-lg leading-relaxed">
          Building strong natural immunity through Homoeopathy involves a comprehensive 
          approach that addresses individual constitution, lifestyle factors, and 
          environmental influences. By combining appropriate Homoeopathic remedies with 
          healthy nutrition, regular exercise, adequate rest, and stress management, 
          individuals can develop robust immune systems capable of maintaining optimal 
          health. Professional Homoeopathic guidance ensures that remedies are selected 
          appropriately for each person's unique needs and circumstances.
        </p>
      </div>

     
    </div>
  );
};

export default ImmuneSystemBoostPage;