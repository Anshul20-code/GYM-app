import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-slate-900 border-t border-slate-800/50">
      <div className="text-center mb-16">
        <span className="text-cyan-500 font-bold tracking-wider uppercase text-sm mb-2 block">Reach Out</span>
        <h2 className="heading-primary">Contact <span className="text-cyan-500">Us</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Have questions? We are here to help. Get in touch with us and start your fitness journey today.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <div className="flex flex-col gap-6">
          <div className="card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-500 flex-shrink-0 group-hover:bg-cyan-500 transition-colors">
              <FaMapMarkerAlt size={24} />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1 mt-2 sm:mt-0">Gym Location</h3>
              <p className="text-slate-400">123 Fitness Street, New York, NY 10001</p>
            </div>
          </div>
          
          <div className="card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-500 flex-shrink-0 group-hover:bg-cyan-500 transition-colors">
              <FaPhoneAlt size={22} />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1 mt-2 sm:mt-0">Phone Number</h3>
              <p className="text-slate-400">7878317163</p>
            </div>
          </div>

          <div className="card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-500 flex-shrink-0 group-hover:bg-cyan-500 transition-colors">
              <FaEnvelope size={22} />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1 mt-2 sm:mt-0">Email Address</h3>
              <p className="text-slate-400">anshuljangid@9928gmail.com </p>
            </div>
          </div>

          <div className="card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-500 flex-shrink-0 group-hover:bg-cyan-500 transition-colors">
              <FaClock size={24} />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1 mt-2 sm:mt-0">Working Hours</h3>
              <p className="text-slate-400">Mon - Fri: 5:00 AM - 11:00 PM</p>
              <p className="text-slate-400">Sat - Sun: 7:00 AM - 9:00 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card p-8 lg:p-10 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-white mb-8">Send Us A Message</h3>
          <form className="flex flex-col gap-6 ">
            <div>
              <input 
                type="text" 
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors placeholder-slate-500"
                placeholder="Your Full Name"
              />
            </div>
            <div>
              <input 
                type="email" 
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors placeholder-slate-500"
                placeholder="Email Address"
              />
            </div>
            <div>
              <textarea 
                rows="5" 
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none placeholder-slate-500"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button type="button" className="btn-primary mt-2 flex items-center justify-center gap-2">
              Send Message
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
