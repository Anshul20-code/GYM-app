import { FaUserFriends, FaDumbbell, FaClock, FaHandsHelping } from 'react-icons/fa';

const features = [
  {
    title: 'Expert Trainers',
    description: 'Get guidance from certified professionals who care about your results.',
    icon: FaUserFriends,
  },
  {
    title: 'Modern Equipment',
    description: 'Access the latest, state-of-the-art fitness machines and free weights.',
    icon: FaDumbbell,
  },
  {
    title: 'Flexible Timing',
    description: 'Open late and early so you can work out whenever it fits your schedule.',
    icon: FaClock,
  },
  {
    title: 'Personal Guidance',
    description: 'Enjoy tailored diet and workout plans designed specifically for you.',
    icon: FaHandsHelping,
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="section-padding bg-slate-950 relative z-20">
      <div className="text-center mb-16">
        <h2 className="heading-primary">Why Choose <span className="text-cyan-500">Us</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          We are more than just a gym. We are a community dedicated to helping you achieve your ultimate fitness goals.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div key={idx} className="card p-8 group flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-500 mb-6 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors duration-300">
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseUs;
