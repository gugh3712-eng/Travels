import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Car, ShieldCheck, ChevronRight, 
  ArrowRight, Quote, Menu, X, Instagram, Facebook, Star, Flame, Anchor, Camera
} from 'lucide-react';

/**
 * SAKSHAM TRAVELS - PREMIUM VARANASI CONCIERGE
 * * Features:
 * - Luxury Aesthetic (Midnight & Ivory)
 * - Specific Fleet (Dzire, Ertiga, Innova Crysta)
 * - Direct WhatsApp Integration
 * - Aesthetic Varanasi Imagery
 * - Fully Responsive (Mobile-First)
 */

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Business Credentials
  const business = {
    name: "Saksham Travels",
    phone: "72660 10969",
    altPhone: "94517 97977",
    email: "sakshamtravels139@gmail.com",
    address: "Phase-1, Ashok Vihar, Varanasi, UP 221007",
    whatsappBase: "917266010969" // Formatting for WhatsApp API
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // WhatsApp Link Generator
  const openWhatsApp = (message) => {
    const encodedMsg = encodeURIComponent(message || "Hello Saksham Travels, I would like to inquire about a premium ride in Varanasi.");
    window.open(`https://wa.me/${business.whatsappBase}?text=${encodedMsg}`, '_blank');
  };

  const galleryImages = [
    { url: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800", title: "Evening Ganga Aarti" },
    { url: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=800", title: "The Blue Ghats" },
    { url: "https://images.unsplash.com/photo-1590050752117-23a9d7fc20c7?auto=format&fit=crop&q=80&w=800", title: "Morning Prayer" },
    { url: "https://images.unsplash.com/photo-1628114251213-9a3b6f001718?auto=format&fit=crop&q=80&w=800", title: "Sarnath Stupa" },
    { url: "https://images.unsplash.com/photo-1629814402685-61877864805e?auto=format&fit=crop&q=80&w=800", title: "Eternal Ghats" },
    { url: "https://images.unsplash.com/photo-1622619745821-27757962454b?auto=format&fit=crop&q=80&w=800", title: "Golden Temple Glow" }
  ];

  const fleet = [
    {
      name: "Luxury Sedan",
      model: "Maruti Swift Dzire",
      seats: 4,
      image: "https://images.unsplash.com/photo-1662496739822-26d0e657c919?auto=format&fit=crop&q=80&w=800",
      price: "Starts ₹2,000"
    },
    {
      name: "Executive SUV",
      model: "Maruti Ertiga",
      seats: 6,
      image: "https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&q=80&w=800",
      price: "Starts ₹3,000"
    },
    {
      name: "Premium Gold",
      model: "Toyota Innova Crysta",
      seats: 7,
      image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800",
      price: "Starts ₹4,500"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-[#D4AF37] selection:text-white overflow-x-hidden">
      {/* Dynamic Font Styling */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        .font-display { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        @keyframes reveal-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-reveal-up { animation: reveal-up 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm border-b border-gray-100' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col group cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <span className={`text-2xl font-display font-bold tracking-tight transition-colors duration-500 ${scrolled ? 'text-black' : 'text-white'}`}>
              SAKSHAM <span className="text-[#D4AF37]">TRAVELS</span>
            </span>
            <span className={`text-[10px] tracking-[0.4em] uppercase transition-colors duration-500 ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
              Varanasi • Excellence
            </span>
          </div>

          <div className="hidden lg:flex space-x-12 text-[11px] font-medium uppercase tracking-[0.2em]">
            {['Ghats', 'Fleet', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`hover:text-[#D4AF37] transition-colors relative group ${scrolled ? 'text-black' : 'text-white'}`}>
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => openWhatsApp()}
              className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${scrolled ? 'bg-black text-white hover:bg-[#D4AF37]' : 'bg-white text-black hover:bg-[#D4AF37] hover:text-white'}`}
            >
              Reserve Now
            </button>
          </div>

          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className={scrolled ? 'text-black' : 'text-white'} /> : <Menu className={scrolled ? 'text-black' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Sidebar */}
        <div className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 lg:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8"><X size={32}/></button>
          {['Ghats', 'Fleet', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-3xl font-display text-black">{item}</a>
          ))}
          <button onClick={() => openWhatsApp()} className="bg-black text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest">WhatsApp Inquiry</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1590050752117-23a9d7fc20c7?auto=format&fit=crop&q=80&w=2000" 
            alt="Varanasi Dawn" 
            className="w-full h-full object-cover opacity-80 scale-105 animate-[zoom_30s_infinite_alternate]"
          />
        </div>
        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-4xl mx-auto md:mx-0 text-center md:text-left">
            <h1 className="text-6xl md:text-[100px] font-display leading-[1] mb-10 animate-reveal-up">
              Arrival In <br />
              <span className="italic text-[#D4AF37]">Paradise.</span>
            </h1>
            <p className="text-lg md:text-xl font-light text-white/70 max-w-xl mb-14 leading-relaxed animate-reveal-up delay-100">
              Traverse the sacred streets of Kashi in unmatched comfort. Saksham Travels defines the premium standard for spiritual and executive travel.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start animate-reveal-up delay-200">
              <button onClick={() => openWhatsApp()} className="bg-[#D4AF37] hover:bg-white hover:text-black text-white px-12 py-5 text-[10px] font-bold uppercase tracking-[0.3em] transition-all">
                Book via WhatsApp
              </button>
              <a href="#fleet" className="border border-white/20 hover:border-white text-white px-12 py-5 text-[10px] font-bold uppercase tracking-[0.3em] transition-all">
                Explore Fleet
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Aesthetics Gallery */}
      <section id="ghats" className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.4em] mb-6 block">Kashi Vignettes</span>
            <h2 className="text-5xl font-display text-black">A City Beyond Time</h2>
            <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-8"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="group relative h-[450px] overflow-hidden rounded-sm cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700">
                <img src={img.url} alt={img.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10 text-white">
                    <h3 className="text-2xl font-display">{img.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-40 bg-[#121212] text-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <Quote className="text-[#D4AF37]/20 mx-auto mb-10" size={80} strokeWidth={0.5} />
          <h2 className="text-3xl md:text-5xl font-display italic leading-tight max-w-4xl mx-auto mb-12">
            "Varanasi is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together."
          </h2>
          <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.6em]">Mark Twain</span>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="fleet" className="py-32 bg-[#FAF9F6]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Our Fleet</span>
            <h2 className="text-5xl font-display text-black">Refined Mobility</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {fleet.map((car, idx) => (
              <div key={idx} className="group bg-white border border-gray-100 hover:border-[#D4AF37]/30 transition-all duration-500 overflow-hidden shadow-[0_10px_40px_-20px_rgba(0,0,0,0.1)]">
                <div className="h-72 overflow-hidden relative">
                  <img src={car.image} alt={car.model} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                </div>
                <div className="p-12 text-left">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-bold">{car.name}</span>
                    <span className="text-gray-300 text-[9px] uppercase tracking-widest">{car.seats} Seater</span>
                  </div>
                  <h3 className="text-3xl font-display mb-8 text-black">{car.model}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs tracking-widest uppercase">{car.price}</span>
                    <button 
                      onClick={() => openWhatsApp(`Hello Saksham Travels, I would like to book a ${car.model} for my trip.`)}
                      className="text-black border-b border-black/10 pb-1 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
                    >
                      Book This Ride
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div>
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.4em] mb-6 block">Direct Assistance</span>
              <h2 className="text-6xl font-display mb-12 text-black leading-tight tracking-tighter">Your Journey <br/>Starts Here.</h2>
              <div className="space-y-12">
                <div className="group cursor-pointer">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-300 mb-4 group-hover:text-[#D4AF37] transition-colors">Direct Lines</h4>
                    <div className="flex flex-col space-y-2 font-display text-3xl">
                        <a href={`tel:91${business.phone.replace(/\s/g, '')}`} className="hover:text-[#D4AF37] transition-colors">+91 {business.phone}</a>
                        <a href={`tel:91${business.altPhone.replace(/\s/g, '')}`} className="hover:text-[#D4AF37] transition-colors">+91 {business.altPhone}</a>
                    </div>
                </div>
                <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-300 mb-4">Concierge Email</h4>
                    <p className="text-2xl font-display">{business.email}</p>
                </div>
                <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-300 mb-4">Main Office</h4>
                    <p className="text-xl font-display leading-relaxed text-gray-700">{business.address}</p>
                </div>
              </div>
            </div>

            <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 border-l border-t border-[#D4AF37]/30 z-0 hidden md:block"></div>
                <div className="bg-[#FAF9F6] p-12 md:p-16 rounded-sm shadow-sm relative z-10">
                    <h3 className="text-2xl font-display font-bold mb-10">Quick Inquiry</h3>
                    <form className="space-y-10" onSubmit={e => e.preventDefault()}>
                        <div className="space-y-2">
                            <label className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold">Your Identity</label>
                            <input type="text" id="fm-name" className="w-full bg-transparent border-b border-gray-200 py-4 focus:border-[#D4AF37] outline-none transition-all font-display text-xl" placeholder="Full Name" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold">Service Category</label>
                            <select id="fm-service" className="w-full bg-transparent border-b border-gray-200 py-4 focus:border-[#D4AF37] outline-none transition-all font-display text-xl bg-[#FAF9F6]">
                                <option>Ghat & Aarti Tour</option>
                                <option>Airport Concierge</option>
                                <option>Sarnath Sacred Circle</option>
                                <option>Ayodhya / Outstation</option>
                            </select>
                        </div>
                        <button 
                          onClick={() => {
                            const n = document.getElementById('fm-name').value;
                            const s = document.getElementById('fm-service').value;
                            openWhatsApp(`Hello, my name is ${n}. I am interested in your ${s} service. Please let me know the details.`);
                          }}
                          className="w-full bg-black text-white py-6 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-[#D4AF37] transition-all duration-500 shadow-xl"
                        >
                            Request via WhatsApp
                        </button>
                    </form>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-24 text-center">
        <div className="container mx-auto px-6">
          <span className="text-4xl font-display font-bold tracking-tighter block mb-6 uppercase">SAKSHAM <span className="text-[#D4AF37]">TRAVELS</span></span>
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-white/40 text-[10px] uppercase tracking-[0.5em] mb-12">Luxury Redefined • Varanasi</p>
          <div className="flex justify-center space-x-12 text-white/50 mb-16">
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Instagram size={22} strokeWidth={1.5} /></a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Facebook size={22} strokeWidth={1.5} /></a>
          </div>
          <p className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-medium">
            &copy; {new Date().getFullYear()} Saksham Travels. Established 2018. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Floating Action Button (Mobile) */}
      <button 
        onClick={() => openWhatsApp()}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-[0_15px_50px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform md:hidden"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </button>
    </div>
  );
};

export default App;

      
