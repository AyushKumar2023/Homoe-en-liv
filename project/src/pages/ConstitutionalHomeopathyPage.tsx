import React from "react";

const ConstitutionalHomoepathyPage: React.FC = () => {
  return (
    <div
      className="w-full min-h-screen bg-white text-black"
      style={{ fontFamily: "Times New Roman, serif" }}
    >
      {/* Header Section */}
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
            Understanding Constitutional Homoeopathy
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
            Exploring how constitutional remedies address the root cause of
            imbalance and promote long-term wellness.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          What is Constitutional Homoeopathy?
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Constitutional Homoeopathy goes beyond treating individual symptoms. It
          considers the person as a whole—physical health, emotional patterns,
          mental state, and hereditary influences. A constitutional remedy is
          carefully chosen to match the patient’s overall constitution rather
          than isolated complaints, making it deeply curative in nature.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Individualized Healing
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          No two individuals experience illness in the same way. While one
          person may express anxiety as digestive issues, another may experience
          insomnia or headaches. Constitutional prescribing ensures that the
          unique pattern of symptoms and personality traits is matched to a
          remedy, making treatment precise and highly personalized.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Addressing the Root Cause
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Rather than suppressing symptoms, constitutional remedies aim to
          stimulate the body’s innate healing ability. By addressing the root
          cause of imbalance—whether genetic predisposition, emotional stress,
          or lifestyle factors—Homoeopathy restores long-term balance and
          resilience.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Mind-Body Connection
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathy strongly emphasizes the connection between mind and body.
          A patient’s emotional tendencies—such as fear, grief, or irritability—are
          considered essential clues in selecting a constitutional remedy. This
          holistic approach ensures that healing occurs on both physical and
          emotional levels, resulting in overall wellbeing.
        </p>

        
        <p className="mb-6 text-lg leading-relaxed">
          Constitutional Homoeopathy often brings gradual but lasting results.
          Patients may notice not only relief from their immediate complaints
          but also improved energy, better sleep, emotional stability, and
          stronger immunity. This makes it an invaluable approach for chronic
          conditions and preventive healthcare.
        </p>

        
        <p className="mb-6 text-lg leading-relaxed">
          While Homoeopathy offers a holistic healing perspective, it can
          complement modern medical treatments. Patients with chronic or
          complex conditions often benefit from a combined approach, where
          Homoeopathy works alongside conventional medicine to enhance overall
          health and wellbeing.
        </p>

        
        <p className="mb-6 text-lg leading-relaxed">
          A constitutional Homoeopathy consultation involves detailed questioning
          about physical symptoms, emotional tendencies, lifestyle habits, and
          medical history. This thorough evaluation ensures that the remedy
          selected resonates with the patient’s constitution, maximizing its
          effectiveness.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Beyond prescribing remedies, Homoeopaths often provide guidance on diet,
          exercise, and stress management tailored to the patient’s constitution.
          This integrated approach supports healing on all levels and promotes
          sustainable health habits.
        </p>

        
        <p className="mb-6 text-lg leading-relaxed">
          By addressing underlying susceptibilities before they manifest as
          full-blown illness, constitutional Homoeopathy encourages preventive
          healthcare. Patients become more attuned to their bodies, recognize
          early warning signs, and adopt practices that maintain balance and
          vitality.
        </p>

        <p className="text-lg leading-relaxed">
          In essence, constitutional Homoeopathy provides a roadmap to true
          holistic healing. By recognizing the individuality of each patient and
          working with the body’s natural intelligence, it helps achieve balance
          that extends far beyond symptom relief, supporting overall harmony and
          long-term health.
        </p>
      </div>
    </div>
  );
};

export default ConstitutionalHomoepathyPage;
