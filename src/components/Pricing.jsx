const plans = [
  {
    name: 'Basic',
    price: '₹1499',
    period: '/mo',
    features: ['Access to gym equipment', 'Locker room access', 'Free initial assessment', 'Open gym standard hours'],
    highlighted: false,
  },
  {
    name: 'Standard',
    price: '₹2499',
    period: '/mo',
    features: ['All Basic features', 'Group fitness classes', '1 personal training session/mo', '24/7 access'],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '₹4999',
    period: '/mo',
    features: ['All Standard features', 'Unlimited personal training', 'Spa & sauna access', 'Nutrition & diet plan'],
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="section-padding bg-slate-950">
      <div className="text-center mb-16 relative">
         <span className="text-cyan-500 font-bold tracking-wider uppercase text-sm mb-2 block">Pricing</span>
        <h2 className="heading-primary">Choose Your <span className="text-cyan-500">Plan</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Flexible pricing designed to fit your goals. No hidden fees, cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`card p-8 flex flex-col h-full transform transition-all duration-300 ${plan.highlighted ? 'border-cyan-500 shadow-xl shadow-cyan-500/20 md:-translate-y-4 scale-105 bg-slate-900 relative z-10' : 'border-slate-800'}`}
          >
            {plan.highlighted && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-slate-950 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg shadow-cyan-500/40">
                Most Popular
              </div>
            )}
            <h3 className="text-2xl font-bold text-white mb-2 text-center md:text-left">{plan.name}</h3>
            <div className="mb-8 flex items-baseline gap-1 justify-center md:justify-start">
              <span className="text-5xl font-extrabold text-white">{plan.price}</span>
              <span className="text-slate-400 font-medium">{plan.period}</span>
            </div>
            
            <ul className="flex-grow flex flex-col gap-4 mb-8">
              {plan.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 rounded bg-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-500">
                     <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                       <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                     </svg>
                  </div>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className={`w-full py-4 rounded-full font-semibold transition-all duration-300 ${plan.highlighted ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40' : 'bg-slate-800 text-white hover:bg-slate-700 hover:text-cyan-400'}`}>
              Join Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
