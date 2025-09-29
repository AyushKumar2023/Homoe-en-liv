import React from "react";

const CardiovascularHealthMenPage: React.FC = () => {
  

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
        <div className="absolute inset-0  bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
             Cardiovascular Health with Homoeopathy for Men
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
            Learn how Homoeopathic treatments and lifestyle adjustments can naturally support heart and blood vessel health.
          </p>
          
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-12 py-12">
        <p className="mb-6 text-lg leading-relaxed">
          Cardiovascular health is a priority for men, especially with increasing stress, poor diet, and sedentary habits. Homoeopathy can aid heart and circulatory system function naturally, helping maintain vitality and overall wellness.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Remedies like Crataegus support heart function, Digitalis helps with cardiac weakness, and Arnica improves circulation and reduces strain. Additional remedies such as Lachesis may support healthy blood pressure regulation, while Natrum Muriaticum can assist with emotional stress that impacts heart health. Combined with regular exercise, a balanced diet, and stress management practices, these remedies enhance overall cardiovascular wellness.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Lifestyle adjustments play a crucial role alongside Homoeopathic remedies. Activities like walking, jogging, swimming, or yoga strengthen the heart and improve circulation. Mindfulness practices, meditation, and adequate sleep reduce stress and lower the risk of heart-related issues. Avoiding excessive alcohol, tobacco, and processed foods further supports cardiovascular health.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Emotional well-being also contributes to a healthy heart. Maintaining social connections, pursuing hobbies, and managing work-related pressures can reduce stress and enhance resilience. Homoeopathy works best when integrated into a holistic lifestyle approach that addresses both physical and emotional factors.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Regular monitoring of blood pressure, cholesterol, heart rate, and lifestyle habits ensures that Homoeopathic interventions are effective and that any potential risks are addressed promptly. Consulting with a qualified Homoeopath or healthcare professional can help personalize remedies and maximize benefits for long-term cardiovascular health.
        </p>
      </div>
    </div>
  );
};

export default CardiovascularHealthMenPage;
