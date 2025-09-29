import React from "react";

const BuildingImmunityChildrenPage: React.FC = () => {
  const slug = "building-immunity-children-constitutional-homoeopathy";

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
        <div className="absolute inset-0 bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Building Immunity in Children Through Constitutional homoeopathy
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
            How constitutional treatment helps strengthen children's natural defenses and promotes healthy development.
          </p>
          <p className="text-sm text-gray-200 mt-2">Slug: {slug}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Understanding Constitutional homoeopathy
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Constitutional Homoeopathy focuses on the child’s overall constitution—physical, mental, and emotional patterns—rather than just treating isolated symptoms. By identifying the child’s unique traits and susceptibilities, remedies can be selected to enhance natural immunity and resilience.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Strengthening Natural Defenses
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Remedies are chosen to address underlying weaknesses in the immune system. Children who frequently fall sick, experience prolonged infections, or show delayed recovery may benefit from constitutional remedies that gently stimulate their body’s natural defense mechanisms.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Supporting Growth and Development
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          homoeopathy works alongside nutrition, sleep, and emotional care to support healthy growth. Constitutional treatment not only reduces illness frequency but also promotes energy, proper digestion, and better concentration in school-age children.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Individualized Approach
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Each child is unique, and remedies are tailored accordingly. By observing symptoms such as susceptibility to colds, emotional tendencies, sleep patterns, and physical build, homeopaths provide a personalized treatment plan that enhances immunity safely and naturally.
        </p>

        <p className="text-lg leading-relaxed">
          In conclusion, constitutional homoeopathy offers a holistic way to strengthen children's natural defenses, promoting long-term health, vitality, and resilience while nurturing overall wellbeing.
        </p>
      </div>
    </div>
  );
};

export default BuildingImmunityChildrenPage;
