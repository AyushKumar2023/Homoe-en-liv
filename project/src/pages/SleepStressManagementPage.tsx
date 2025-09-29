import React from 'react';

const SleepStressManagementPage: React.FC = () => {
  return (
    <div 
      className="min-h-screen bg-white text-grey" 
      style={{ fontFamily: 'Times New Roman, serif' }}
    >
      {/* Header Section */}
      <div 
        className="relative h-72 bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0)',
        }}
      >
        <div className="absolute inset-0  bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'white' }}
          >
            Homoeopathic Remedies for Better Sleep and Stress Management
          </h1>
          <p className="text-lg md:text-xl text-white">
            Gentle Homoeopathic solutions for insomnia, anxiety, and stress-related sleep disorders.
          </p>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Understanding Sleep and Stress Connection
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Sleep and stress are intimately connected in a complex cycle that affects 
          overall health and well-being. When stress levels are high, the body produces 
          cortisol and adrenaline, making it difficult to fall asleep or stay asleep 
          throughout the night. Poor sleep, in turn, increases stress levels and reduces 
          the body's ability to cope with daily challenges. This creates a vicious cycle 
          that can lead to chronic fatigue, anxiety, depression, and various physical 
          health problems if left unaddressed.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Homoeopathic Approach to Sleep Disorders
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathy addresses sleep problems by treating the underlying causes rather 
          than simply suppressing symptoms. Unlike conventional sleep medications that 
          may cause dependency or side effects, Homoeopathic remedies work gently with 
          the body's natural rhythms to restore healthy sleep patterns. The treatment 
          considers not only the sleep disturbance itself but also the person's mental 
          state, physical symptoms, and individual constitution to select the most 
          appropriate remedy for lasting relief.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Common Remedies for Sleep and Anxiety
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Several Homoeopathic remedies are particularly effective for sleep and stress 
          issues. Coffea Cruda helps when the mind is overactive and racing thoughts 
          prevent sleep. Arsenicum Album is useful for anxiety-related insomnia with 
          restlessness and fear. Nux Vomica addresses sleep problems caused by overwork, 
          stress, and stimulants. Ignatia supports those dealing with grief or emotional 
          shock that disrupts sleep. Kali Phosphoricum helps with mental exhaustion 
          and nervous fatigue that interferes with rest.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Effective stress management requires identifying and addressing the underlying 
          sources of tension in one's life. Homoeopathic treatment takes a holistic 
          approach, considering work pressures, relationship issues, financial concerns, 
          health problems, and other stressors that may be affecting sleep quality. 
          By treating the whole person rather than isolated symptoms, Homoeopathy can 
          help restore emotional balance and resilience, making it easier to cope with 
          life's challenges without sacrificing sleep quality.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Sleep Hygiene and Lifestyle Support
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          While Homoeopathic remedies provide valuable support, good sleep hygiene 
          practices are essential for optimal results. Maintaining consistent sleep 
          and wake times helps regulate the body's internal clock. Creating a calm, 
          dark, and cool sleeping environment promotes deeper rest. Avoiding caffeine, 
          heavy meals, and electronic screens before bedtime can significantly improve 
          sleep quality. Regular exercise during the day helps release physical tension 
          and promotes better sleep, though vigorous activity should be avoided close 
          to bedtime.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          While Homoeopathic remedies are generally safe, working with a qualified 
          practitioner ensures the most effective treatment approach. A professional 
          can assess the individual's complete symptom picture, identify the most 
          suitable remedies, and monitor progress over time. They can also recognize 
          when sleep or stress problems may indicate more serious underlying health 
          conditions that require additional medical attention. Regular follow-up 
          appointments allow for adjustments to treatment as symptoms improve and 
          sleep patterns normalize.
        </p>

        <p className="text-lg leading-relaxed">
          Homoeopathic treatment offers a gentle, natural approach to improving sleep 
          quality and managing stress without the risks associated with conventional 
          sleep medications. By addressing both the physical and emotional aspects 
          of sleep disorders, Homoeopathy can help restore healthy sleep patterns and 
          build resilience to stress. Combined with good sleep hygiene practices and 
          professional guidance, Homoeopathic remedies can provide lasting relief and 
          improved quality of life for those struggling with sleep and stress-related 
          issues.
        </p>
      </div>

     
    </div>
  );
};

export default SleepStressManagementPage;