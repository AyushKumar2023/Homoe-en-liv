import React from 'react';

const homoeopathicPotentizationPage: React.FC = () => {
  // const HomoeopathicPotentizationPage: React.FC = () => {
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
            The Science Behind Homoeopathic Potentization
          </h1>
          <p className="text-lg md:text-xl text-white">
            Understanding how Homoeopathic remedies are prepared and why dilution 
            increases potency in Homoeopathic medicine.
          </p>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          What is Potentization?
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Potentization is the unique process in Homoeopathy through which remedies 
          are prepared. Unlike conventional medicine, where higher doses mean stronger 
          effects, Homoeopathy follows the principle that carefully diluted and 
          energized substances can stimulate the body’s natural healing ability. 
          This method transforms raw substances into gentle yet powerful remedies 
          that work at a deeper, energetic level.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          The Process of Dilution and Succussion
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Potentization involves two key steps: dilution and 
        succussion. In dilution, a small amount of the original 
          substance is mixed with alcohol or water and then systematically reduced 
          in concentration. After each dilution, the mixture is vigorously shaken 
          or struck against a surface—this is called succussion. Homoeopaths believe 
          this process imprints the energetic pattern of the substance into the 
          solution, even after the physical molecules are no longer detectable.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Why Dilution Increases Potency
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          At first glance, dilution seems to weaken a substance. However, in 
          Homoeopathy, the opposite occurs. Through repeated dilution and succussion, 
          the remedy becomes more refined and its healing properties more focused. 
          Instead of working chemically, potentized remedies are thought to act on 
          the body’s vital energy, stimulating balance and self-healing. This explains 
          why remedies at higher potencies (like 200C or 1M) are considered stronger 
          in action than lower potencies (like 6C).
        </p>

        
        <p className="mb-6 text-lg leading-relaxed">
          The science behind potentization is still a subject of debate. While 
          traditional science questions how remedies work without measurable 
          molecules, modern research explores concepts like nanostructures in 
          water, quantum physics, and bioenergetics to explain the phenomenon. 
          Studies suggest that the potentization process may leave behind 
          “information” or energetic imprints that interact with the body’s 
          healing mechanisms.
        </p>

        
        <p className="mb-6 text-lg leading-relaxed">
          Potentized remedies are used worldwide to treat a wide range of conditions, 
          from acute illnesses like colds and fevers to chronic issues like allergies, 
          arthritis, and stress-related disorders. Because the remedies are diluted 
          and non-toxic, they are considered safe for all ages, including children 
          and pregnant women, when prescribed appropriately.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          A Gentle Yet Powerful Approach
        </h2>
        <p className="text-lg leading-relaxed">
          Homoeopathic potentization shows that strength does not always come from 
          intensity, but from refinement. By working with the body’s vital force 
          rather than against it, Homoeopathy offers a gentle, holistic way to 
          restore health. The science and philosophy of potentization reflect the 
          deeper wisdom that true healing often begins at the energetic level, 
          long before it becomes visible in the physical body.
        </p>
      </div>
    </div>
  );
};

export default homoeopathicPotentizationPage;


