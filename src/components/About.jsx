const About = () => {
  return (
    <section id="about" className="section-padding bg-slate-900 border-t border-slate-800/50">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-4 bg-cyan-500/10 rounded-3xl blur-xl -z-10"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            <img 
              src="/about.png" 
              alt="Premium gym environment" 
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-6 order-1 lg:order-2">
          <div>
            <span className="text-cyan-500 font-bold tracking-wider uppercase text-sm mb-2 block">About Us</span>
            <h2 className="heading-secondary">More Than Just A <span className="text-cyan-500">Gym</span></h2>
          </div>
          <p className="text-slate-400 text-lg leading-relaxed">
            At PowerFit, we offer a clean, premium environment designed to motivate and inspire. Our state-of-the-art facility provides everything you need to crush your fitness goals.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed mb-4">
            Backed by a team of professional trainers, we focus on delivering personalized guidance, modern equipment, and a supportive community to help you realize your full potential.
          </p>
          
          <ul className="flex flex-col gap-3 mb-4">
            {['Clean, modern environment', 'Certified professional trainers', 'Result-driven fitness goals'].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-500">
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
          
          <div>
            <button className="btn-primary">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
