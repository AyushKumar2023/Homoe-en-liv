import React from "react";

const MaleEnergyVitalityPage: React.FC = () => {
  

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
            Homoeopathic Approaches to Boost Male Energy and Vitality
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
            Discover gentle Homoeopathic remedies designed to enhance energy levels, stamina, and overall well-being in men.
          </p>
         
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-12 py-12">
        <p className="mb-6 text-lg leading-relaxed">
          Low energy, fatigue, and decreased vitality are common concerns among men due to stress, aging, and lifestyle factors. Homoeopathy offers remedies that support natural energy levels, stamina, and overall wellness.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Remedies like Ginseng (Homoeopathic preparation), Phosphoricum Acidum, and Caladium Seguinum help improve endurance, reduce fatigue, and support mental clarity. Other options such as Selenium, Zincum Metallicum, and Lycopodium Clavatum may assist with hormonal balance, metabolic function, and sustained energy throughout the day. These treatments work in harmony with a balanced diet, regular exercise, and adequate rest.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Incorporating Homoeopathic approaches with regular cardiovascular and strength training routines can maximize vitality and maintain long-term energy levels naturally. Activities like running, swimming, yoga, or resistance training not only boost physical strength but also support mental focus and emotional resilience.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Lifestyle habits play a key role in sustaining energy. Prioritizing quality sleep, managing stress through meditation or mindfulness, staying hydrated, and avoiding excessive alcohol or processed foods can significantly enhance the effectiveness of Homoeopathic remedies. Engaging in hobbies, maintaining social connections, and balancing work-life demands also contribute to overall male vitality.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          For best results, consulting a qualified Homoeopath or healthcare professional can help tailor remedies to individual needs, ensuring optimal support for physical, mental, and emotional energy.
        </p>
      </div>
    </div>
  );
};

export default MaleEnergyVitalityPage;
