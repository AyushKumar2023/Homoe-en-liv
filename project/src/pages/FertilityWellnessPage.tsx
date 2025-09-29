import React from 'react';

const FertilityWellnessPage: React.FC = () => {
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
        <div className="absolute inset-0 bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'white' }}
          >
            Boosting Fertility Naturally with Homeopathy
          </h1>
          <p className="text-lg md:text-xl text-white">
            Natural treatments to enhance reproductive health and support conception safely.
          </p>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Understanding Natural Fertility Enhancement
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Fertility challenges affect many couples worldwide, often causing emotional 
          stress and uncertainty. While conventional fertility treatments focus on 
          medical interventions, homeopathy offers a gentle, holistic approach that 
          addresses both physical and emotional aspects of reproductive health. By 
          supporting the body's natural healing mechanisms, homeopathic remedies can 
          help optimize fertility conditions for both partners.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          The Homeopathic Approach to Fertility
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homeopathy views fertility issues as manifestations of deeper imbalances 
          in the body's vital energy. Rather than targeting isolated symptoms, 
          homeopathic treatment considers the whole person - their physical constitution, 
          emotional state, lifestyle factors, and individual health history. This 
          comprehensive approach helps identify and address underlying causes that 
          may be affecting reproductive function, such as hormonal imbalances, 
          stress, or structural issues.
        </p>
        <p className="mb-6 text-lg leading-relaxed">
          Hormonal equilibrium plays a crucial role in fertility. Homeopathic remedies 
          work gently to support the endocrine system, helping regulate menstrual 
          cycles, improve ovulation, and enhance overall reproductive hormone function. 
          For men, homeopathy can address factors affecting sperm quality and motility. 
          This natural regulation occurs without the side effects often associated 
          with conventional hormonal treatments.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Emotional and Mental Well-being
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          The journey toward conception can be emotionally challenging, with stress 
          and anxiety potentially affecting fertility outcomes. Homeopathy recognizes 
          the mind-body connection and includes remedies that address emotional 
          imbalances such as grief, fear, frustration, or depression related to 
          fertility struggles. By promoting emotional stability and reducing stress 
          levels, homeopathic treatment creates a more favorable environment for 
          conception to occur naturally.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Complementing homeopathic treatment with healthy lifestyle choices can 
          significantly enhance fertility outcomes. A balanced diet rich in essential 
          nutrients, regular moderate exercise, adequate sleep, and stress management 
          techniques all contribute to reproductive health. Avoiding harmful substances 
          like excessive alcohol, smoking, and environmental toxins further supports 
          the body's natural fertility processes.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Professional Guidance and Monitoring
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Working with a qualified homeopathic practitioner experienced in fertility 
          treatment is essential for optimal results. Professional assessment can 
          identify specific constitutional remedies, monitor progress, and adjust 
          treatment protocols as needed. Homeopathic practitioners may also collaborate 
          with conventional fertility specialists when necessary, ensuring comprehensive 
          care that integrates the best of both approaches.
        </p>

        <p className="text-lg leading-relaxed">
          Homeopathy offers a safe, natural path to enhancing fertility by addressing 
          the root causes of reproductive challenges. Through individualized treatment 
          that considers physical, emotional, and lifestyle factors, couples can 
          improve their chances of conception while supporting overall health and 
          well-being. With patience, professional guidance, and a holistic approach, 
          natural fertility enhancement through homeopathy can be an effective 
          complement to the journey toward parenthood.
        </p>
      </div>

    </div>
  );
};

export default FertilityWellnessPage;