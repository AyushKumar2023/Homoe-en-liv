import React from "react";

const ADHDHomeopathyPage: React.FC = () => {


  return (
    <div
      className="w-full min-h-screen bg-white text-black"
      style={{ fontFamily: "Times New Roman, serif" }}
    >
      {/* Header Section */}
      <div
        className="relative h-80 bg-cover bg-black  bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0)",
        }}
      >
        <div className="absolute inset-0  bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Homeopathic Approach to ADHD and Learning Difficulties
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto">
            Understanding how homeopathy can support children with attention and learning challenges naturally.
          </p>
         
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Understanding ADHD in Children
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Attention Deficit Hyperactivity Disorder (ADHD) and learning difficulties can affect a child’s ability to focus, study, and interact socially. Homeopathy considers the child’s emotional, behavioral, and physical traits to select remedies that support cognitive development and emotional balance.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Homeopathic Support for Focus and Concentration
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Remedies are individualized based on the child’s specific symptoms. For example, children with impulsivity, hyperactivity, or poor attention may benefit from remedies that gently enhance mental clarity, reduce restlessness, and improve learning ability, without side effects common in conventional medications.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Emotional and Behavioral Balance
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homeopathy addresses emotional triggers such as anxiety, irritability, or frustration, which can interfere with learning. By providing remedies suited to each child’s temperament, emotional regulation is improved, allowing better focus and interaction in daily activities.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: "#8B1538" }}>
          Holistic Approach
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          The homeopathic approach works alongside supportive strategies like structured routines, healthy diet, and proper sleep. This combined approach enhances the child’s overall development and strengthens natural coping mechanisms.
        </p>

        <p className="text-lg leading-relaxed">
          In conclusion, homeopathy offers a gentle and individualized method to support children with ADHD and learning difficulties, improving focus, emotional stability, and academic performance in a safe, holistic way.
        </p>
      </div>
    </div>
  );
};

export default ADHDHomeopathyPage;
