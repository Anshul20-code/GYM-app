import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2">
          <a href="#" className="flex items-center gap-2 text-2xl font-bold text-white uppercase tracking-wider mb-4">
            <span className="text-cyan-500 text-3xl">P</span>owerFit
          </a>
          <p className="text-slate-400 max-w-sm mb-6">
            Transform your body and build your confidence with our expert trainers and modern gym facilities. Start your journey today.
          </p>
          <div className="flex gap-4">
            {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-cyan-500 hover:text-slate-950 transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
          <ul className="flex flex-col gap-3">
            {['Home', 'About Us', 'Classes', 'Pricing', 'Contact'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-slate-400 hover:text-cyan-400 transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white mb-6">Contact</h3>
          <ul className="flex flex-col gap-3 text-slate-400">
            <li>123 Fitness Street</li>
            <li>New York, NY 10001</li>
            <li>7878317163</li>
            <li>anshuljangid@9928 gmail.com</li>
          </ul>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
