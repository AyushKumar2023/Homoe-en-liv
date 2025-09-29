import React from 'react';

const PregnancyCareePage: React.FC = () => {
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
        <div className="absolute inset-0  bg-opacity-40"></div>
        <div className="relative z-10 px-6">
          <h1 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'white' }}
          >
            Homoeopathy During Pregnancy: Safe and Natural Care
          </h1>
          <p className="text-lg md:text-xl text-white">
            Gentle Homoeopathic approaches to ease pregnancy symptoms and support healthy development.
          </p>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Understanding Pregnancy Care with Homoeopathy
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Pregnancy brings joy and anticipation, but it can also present various 
          physical and emotional challenges. Morning sickness, fatigue, mood changes, 
          backache, and other discomforts are common experiences that many expectant 
          mothers face. While conventional medications may have restrictions during 
          pregnancy, Homoeopathy offers gentle, natural remedies that are considered 
          safe when used under proper guidance. These remedies work with the body's 
          natural healing processes without causing harmful side effects to mother or baby.
        </p>

        <p className="mb-6 text-lg leading-relaxed">
          One of the primary advantages of Homoeopathic treatment during pregnancy 
          is its safety profile. Homoeopathic remedies are highly diluted natural 
          substances that stimulate the body's own healing responses without 
          introducing toxic materials. When prescribed by qualified practitioners, 
          these remedies can provide relief from pregnancy-related symptoms while 
          maintaining the delicate balance needed for healthy fetal development. 
          This makes Homoeopathy an attractive option for mothers seeking natural 
          alternatives to conventional medications.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Common Pregnancy Discomforts Addressed
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathy can address numerous pregnancy-related symptoms including 
          morning sickness, heartburn, constipation, hemorrhoids, varicose veins, 
          swelling, and sleep disturbances. Each remedy is selected based on the 
          specific symptoms, their timing, what makes them better or worse, and 
          the individual woman's constitution. For example, morning sickness that 
          improves with eating might call for a different remedy than nausea that 
          worsens with the smell of food. This individualized approach ensures 
          more targeted and effective treatment.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Emotional and Mental Well-being
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Pregnancy involves significant hormonal changes that can affect emotional 
          stability and mental well-being. Many women experience mood swings, 
          anxiety about childbirth, fears about parenting, or feelings of being 
          overwhelmed. Homoeopathic remedies can provide gentle support for these 
          emotional states, helping to restore balance and promote a sense of calm 
          and confidence. This emotional support is particularly valuable as it 
          contributes to overall maternal health and can positively impact the 
          developing baby.
        </p>

      
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathy can also play a supportive role in preparing for labor and 
          delivery. Certain remedies may help tone the uterine muscles, reduce 
          labor pains, and support the natural birthing process. Some practitioners 
          recommend specific remedies during the final weeks of pregnancy to help 
          prepare the body for labor. Additionally, Homoeopathic remedies can be 
          valuable during labor itself, helping to manage pain, reduce anxiety, 
          and support the body's natural birthing mechanisms.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Professional Guidance is Essential
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          While Homoeopathy is generally considered safe during pregnancy, it is 
          crucial to work with qualified Homoeopathic practitioners who have 
          experience treating pregnant women. Self-medication during pregnancy 
          is never recommended, as even natural remedies require proper selection 
          and dosing. A qualified practitioner will take a detailed case history, 
          consider all symptoms and circumstances, and prescribe appropriate 
          remedies while monitoring progress throughout the pregnancy. They may 
          also coordinate care with obstetricians and midwives to ensure comprehensive 
          prenatal care.
        </p>

        <p className="text-lg leading-relaxed">
          Homoeopathy offers expectant mothers a gentle, natural approach to managing 
          pregnancy discomforts while supporting overall health and well-being. 
          Through individualized treatment that considers both physical symptoms 
          and emotional states, Homoeopathic care can enhance the pregnancy experience 
          and contribute to positive outcomes for both mother and baby. With proper 
          professional guidance and integration with conventional prenatal care, 
          Homoeopathy can be a valuable complement to a healthy pregnancy journey.
        </p>
      </div>

    </div>
  );
};

export default PregnancyCareePage;