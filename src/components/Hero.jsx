const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="flex flex-col gap-6 md:gap-8 z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            Transform Your <span className="text-cyan-500">Body</span>,<br className="hidden md:block"/> Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Confidence</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed">
            Join the most premium fitness experience. State-of-the-art equipment, expert trainers, and a community dedicated to helping you reach your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button className="btn-primary">Join Now</button>
            <button className="btn-secondary">View Plans</button>
          </div>
          
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-slate-800/50">
            <div>
               <p className="text-3xl font-bold text-white">500+</p>
               <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mt-1">Happy Members</p>
            </div>
            <div className="w-px h-12 bg-slate-800"></div>
            <div>
               <p className="text-3xl font-bold text-white">50+</p>
               <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mt-1">Expert Trainers</p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative z-10 mt-10 lg:mt-0">
          {/* Decorative background blur */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-cyan-500/20 rounded-full blur-[100px] -z-10"></div>
          
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10 border border-slate-800 group">
            <img 
              src="/hero.png" 
              alt="Modern gym interior with premium equipment" 
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
            {/* Optional overlay gradient for deeper dark aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
