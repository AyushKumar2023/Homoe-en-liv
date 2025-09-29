import React from 'react';

const HealthyHabitsPage: React.FC = () => {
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
            Building Healthy Habits: The Homoeopathic Way to Wellness
          </h1>
          <p className="text-lg md:text-xl text-white">
            How Homoeopathic principles guide sustainable healthy habits for long-term wellbeing.
          </p>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div className="w-full px-12 py-12">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Understanding Holistic Habit Formation
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Building lasting healthy habits requires more than willpower and temporary 
          motivation. Homoeopathic principles teach us that true wellness comes from 
          addressing the whole person - mind, body, and spirit - rather than focusing 
          on isolated behaviors. This comprehensive approach recognizes that sustainable 
          habit changes must align with an individual's constitution, lifestyle, and 
          personal circumstances. When habits are built on this foundation, they become 
          natural extensions of who we are rather than forced obligations that eventually 
          fade away.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          The Principle of Individualization
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Just as Homoeopathic remedies are selected based on individual constitution 
          and symptoms, healthy habits must be tailored to each person's unique needs 
          and preferences. What works for one person may not work for another due to 
          differences in energy levels, work schedules, family responsibilities, or 
          personal interests. The key is to identify habits that resonate with your 
          natural rhythms and tendencies. This might mean choosing morning walks for 
          early risers or evening yoga for those who prefer later activity times.
        </p>

      
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathy uses the concept of minimum dose - using the smallest amount 
          necessary to stimulate healing. This principle applies perfectly to habit 
          formation. Rather than attempting dramatic lifestyle overhauls that often 
          lead to failure and discouragement, start with small, manageable changes 
          that can be sustained over time. Adding just five minutes of daily movement, 
          drinking one extra glass of water, or taking three deep breaths before meals 
          may seem insignificant, but these small actions create momentum for larger 
          transformations.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Addressing Mental and Emotional Patterns
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathy recognizes that physical symptoms often have mental and emotional 
          components. Similarly, unhealthy habits frequently stem from underlying 
          emotional patterns such as stress, anxiety, boredom, or low self-worth. 
          Building sustainable healthy habits requires addressing these root causes 
          rather than simply focusing on behavior modification. This might involve 
          developing stress management techniques, building self-compassion, or 
          finding healthy ways to process difficult emotions that previously triggered 
          unhealthy behaviors.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Creating Supportive Environments
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Environmental factors play a crucial role in habit formation and maintenance. 
          Just as Homoeopathic healing considers external influences on health, building 
          healthy habits requires creating environments that support desired behaviors. 
          This includes organizing physical spaces to make healthy choices easier, 
          surrounding yourself with supportive people who share similar values, and 
          minimizing exposure to triggers that lead to unhealthy behaviors. Small 
          environmental changes can have profound impacts on long-term habit success.
        </p>

        <h2 className="text-2xl font-bold mb-4" style={{ color: '#8B1538' }}>
          Patience and Consistency Over Perfection
        </h2>
        <p className="mb-6 text-lg leading-relaxed">
          Homoeopathic healing emphasizes patience and consistency rather than quick 
          fixes or dramatic interventions. The same approach works best for habit 
          formation. Progress may be gradual and sometimes include setbacks, but 
          consistency over time creates lasting change. Rather than striving for 
          perfection, focus on showing up regularly and making the best choices 
          available in each moment. This gentle, persistent approach builds confidence 
          and creates sustainable patterns that can weather life's inevitable challenges 
          and changes.
        </p>

       
        <p className="text-lg leading-relaxed">
          Building healthy habits through Homoeopathic principles creates a foundation 
          for lasting wellness that goes beyond temporary behavior changes. By honoring 
          individual constitution, starting with small steps, addressing emotional 
          patterns, creating supportive environments, and practicing patience with 
          the process, we can develop habits that truly serve our long-term health 
          and happiness. This holistic approach to habit formation creates changes 
          that feel natural, sustainable, and deeply aligned with who we are becoming 
          on our wellness journey.
        </p>
      </div>

    </div>
  );
};

export default HealthyHabitsPage;