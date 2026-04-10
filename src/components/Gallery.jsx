import React from 'react';

const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
    alt: 'Gym Interior and barbells',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    alt: 'People training hard',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
    alt: 'Core workout',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800',
    alt: 'Kettlebells in a row',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800',
    alt: 'Dumbbells rack',
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800',
    alt: 'Heavy weights lifting',
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding bg-slate-900 border-t border-slate-800">
      <div className="text-center mb-16 relative">
         <span className="text-cyan-500 font-bold tracking-wider uppercase text-sm mb-2 block">Our Facility</span>
        <h2 className="heading-primary">Training <span className="text-cyan-500">Gallery</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Take a look at our state-of-the-art facility equipped with the latest machines and free weights to help you achieve your goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {galleryImages.map((image) => (
          <div 
            key={image.id} 
            className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-slate-800 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 shadow-lg"
          >
            <img 
              src={image.url} 
              alt={image.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <span className="text-white font-semibold p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {image.alt}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
