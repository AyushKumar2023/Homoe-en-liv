import React from 'react';

const MenstrualWellnessPage: React.FC = () => {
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
            Homoeopathic Support for Menstrual Wellness
          </h1>
          <p className="text-lg md:text-xl text-white">
            Gentle remedies to regulate cycles and reduce discomfort naturally.
          </p>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Understanding Menstrual Wellness
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Menstrual health is an essential part of overall well-being, yet many women
          experience challenges such as irregular cycles, heavy flow, cramps, bloating,
          or emotional changes. While conventional medicines may provide temporary
          relief, they often focus only on symptom management. Homoeopathy, on the
          other hand, aims to restore balance in the body by treating the root causes of
          these discomforts.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          The Role of Homoeopathy
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathic remedies are gentle, non-invasive, and highly individualized.
          Instead of a “one-size-fits-all” solution, treatment is tailored to each
          woman’s unique physical and emotional state. For example, certain remedies
          may be helpful for women who suffer from intense cramps relieved by warmth,
          while others may be suited for those with irregular cycles linked to stress
          or hormonal imbalance. This personalized approach makes Homoeopathy a trusted
          option for many seeking natural menstrual wellness.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Emotional and Physical Balance
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Emotional well-being is also an important part of menstrual health. Many
          women experience mood swings, anxiety, or fatigue during their cycle. Since
          Homoeopathy considers both the mind and body, it can bring relief not just to
          physical symptoms but also to emotional stress, helping women feel more
          balanced and supported throughout their cycle.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Lifestyle Support
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Alongside Homoeopathic care, small lifestyle changes can make a big
          difference. Staying active through yoga, walking, or light exercise improves
          circulation and eases cramps. Practicing meditation and deep breathing helps
          manage stress and maintain hormonal balance. Drinking enough water, eating a
          nourishing diet, and getting adequate rest are also simple yet effective
          steps toward improving menstrual health naturally.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Professional Guidance
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          It is always best to consult a qualified Homoeopathic practitioner for safe
          and personalized guidance. Each woman’s experience of menstruation is
          different, and professional care ensures that remedies are chosen
          thoughtfully, with long-term wellness in mind. Self-medicating without proper
          advice is not recommended, as the effectiveness of remedies depends on
          careful selection.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Conclusion
        </h2>
        <p className="text-lg leading-relaxed">
          By combining Homoeopathic remedies with mindful lifestyle practices, women can
          find natural relief from discomfort, greater emotional stability, and improved
          overall well-being. Homoeopathy does not just suppress symptoms; it works
          gently with the body to bring lasting balance and harmony to the menstrual
          cycle.
        </p>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-200" style={{ color: '#8B1538' }}>
        <p>© 2025 Menstrual Wellness Hub | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default MenstrualWellnessPage;
