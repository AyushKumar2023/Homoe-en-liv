import React from "react";

const MiasmsHomeopathyPage: React.FC = () => {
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
            Miasms in Homoeopathy: Understanding Chronic Disease Patterns
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
            Learn about Hahnemann's theory of miasms and how they influence chronic
            disease treatment in Homoeopathy.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          What Are Miasms?
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          The concept of miasms was introduced by Samuel Hahnemann, the founder
          of Homoeopathy. Miasms represent underlying chronic disease patterns that
          predispose individuals to recurring illnesses. They are considered
          inherited or acquired tendencies that affect a person's susceptibility
          to certain health issues over time.
        </p>

       
        <p className="mb-6 text-lg leading-relaxed">
          Hahnemann identified three primary miasms: <strong>Psora, Syphilis,</strong>
          and <strong>Sycotic</strong>. Each miasm represents a distinct pattern of
          chronic disease and manifests in physical, mental, and emotional
          symptoms. Understanding which miasm affects a patient helps the
          Homoeopath select remedies that target the root cause rather than just
          treating surface symptoms.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          Psora is considered the most common miasm and is associated with
          deficiencies, hypersensitivity, and recurring acute conditions. Patients
          with a psoric tendency may show signs such as eczema, allergies, anxiety,
          or digestive disorders. Remedies targeting psora aim to restore balance
          and improve overall resilience.
        </p>

        
        <p className="mb-6 text-lg leading-relaxed">
          The syphilitic miasm is linked with destructive tendencies, chronic
          degeneration, and deep-seated illnesses. Symptoms may include ulcers,
          inflammation, or degenerative conditions. Remedies are chosen to
          counteract these destructive patterns and stimulate the body's innate
          healing.
        </p>

      
        <p className="mb-6 text-lg leading-relaxed">
          The sycotic miasm involves overgrowth, obstruction, or excessive
          accumulation in the body. Conditions like warts, cysts, or chronic
          congestion often indicate a sycotic pattern. Homoeopathic remedies
          addressing this miasm work to regulate growth and restore proper
          function.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Role in Chronic Disease Treatment
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Miasms help Homoeopaths understand why certain diseases recur or why
          some individuals have chronic health vulnerabilities. By identifying
          the underlying miasm, treatment can be more holistic and preventive,
          aiming to remove the predisposition for chronic ailments rather than
          merely alleviating temporary symptoms.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Mind-Body Connection
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Just as in constitutional Homoeopathy, emotional and psychological
          patterns play a crucial role in miasmatic diagnosis. Understanding a
          patient’s temperament, fears, and behavioral tendencies provides
          essential clues to selecting the correct remedy and ensuring lasting
          improvement.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Integrating Miasms with Modern Homoeopathy
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          While miasmatic theory may seem complex, it serves as a framework for
          deeper understanding of chronic diseases in Homoeopathy. Modern Homoeopaths
          integrate miasms with constitutional and symptom-based prescribing to
          provide a comprehensive approach to healing, supporting both immediate
          relief and long-term wellness.
        </p>

        <p className="text-lg leading-relaxed">
          In summary, miasms in Homoeopathy provide a profound lens through which
          chronic disease patterns can be understood and treated. By addressing
          the root predispositions, Homoeopathy seeks to restore balance, improve
          vitality, and prevent recurring illnesses, offering patients a path to
          enduring health.
        </p>
      </div>
    </div>
  );
};

export default MiasmsHomeopathyPage;
