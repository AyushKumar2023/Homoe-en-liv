import React from "react";

const StressAnxietyMenPage: React.FC = () => {
  

  return (
    <div
      className="w-full min-h-screen bg-white text-black"
      style={{ fontFamily: "Times New Roman, serif" }}
    >
      {/* Header */}
      <div
        className="relative h-80 bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0)",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Homoeopathic Remedies for Stress and Anxiety in Men
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
            Explore natural Homoeopathic solutions to help men manage stress, anxiety, and mental fatigue effectively.
          </p>
          
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-12 py-12">
        <p className="mb-6 text-lg leading-relaxed">
Men often face unique stressors from work, lifestyle, and personal responsibilities. Homoeopathy offers gentle remedies to help manage mental and emotional strain, support relaxation, and restore balance naturally. Common remedies include Aconitum for sudden panic or anxiety, Gelsemium for anticipatory anxiety and nervous tension, and Arsenicum Album for chronic worry and restlessness. Other effective options may include Ignatia for emotional sensitivity and grief, Calcarea Carbonica for fatigue and overwhelm, and Phosphorus for irritability and mental exhaustion. These remedies target both physical and mental symptoms, helping men cope effectively with stress, improve emotional resilience, and restore balance in daily life. When combined with lifestyle adjustments such as regular exercise, mindfulness practices, balanced nutrition, and proper sleep, Homoeopathic support can significantly enhance overall well-being..
        </p>

        <p className="mb-6 text-lg leading-relaxed">
         Common remedies include Aconitum for sudden panic or anxiety, Gelsemium for anticipatory anxiety and nervous tension, and Arsenicum Album for chronic worry and restlessness. Other effective options may include Ignatia for emotional sensitivity and grief, Calcarea Carbonica for fatigue and overwhelm, and Phosphorus for irritability and mental exhaustion. These remedies target both physical and mental symptoms, helping men cope effectively with stress, improve emotional resilience, and restore balance in daily life. When combined with lifestyle adjustments such as regular exercise, mindfulness, and proper sleep, Homoeopathic support can significantly enhance overall well-being.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Lifestyle changes, including regular exercise, mindfulness practices, balanced nutrition, and healthy sleep patterns, complement these remedies, enhancing overall well-being and resilience. Incorporating stress management techniques such as yoga, meditation, deep-breathing exercises, and maintaining social connections can further support mental and emotional health. Additionally, reducing exposure to digital screens, practicing time management, and engaging in hobbies or creative activities help cultivate a balanced lifestyle, promoting long-term physical and psychological wellness.
        </p>
      </div>
    </div>
  );
};

export default StressAnxietyMenPage;
