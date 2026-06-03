import React, { useState, useEffect, useMemo } from 'react';
import { 
  Phone, Menu, X, Stethoscope, 
  ArrowRight, ShieldCheck, 
  Zap, Microscope, 
  Dna, Award, CheckCircle2, 
  ChevronRight, Sparkles, HeartPulse, Microscope as Scope,
  Info, ShieldAlert, FileText, Calendar, User, ExternalLink,
  Star, MessageSquare, CornerDownRight, Filter, Plus, Trash2,
  ThumbsUp, UserCircle
} from 'lucide-react';

// Optimized Progressive Image component with responsive image support
const ProgressiveImage = ({ src, alt, placeholderIcon: Icon, className, imgClassName = "" }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Generate responsive image URLs for Unsplash
  const generateResponsiveSrc = (url) => {
  if (url.includes('unsplash.com')) {
    const baseUrl = url.split('?')[0];
    return {
      default: `${baseUrl}?q=70&w=600&auto=format&fit=crop&fm=webp`,
      small: `${baseUrl}?q=70&w=300&auto=format&fit=crop&fm=webp`,
      medium: `${baseUrl}?q=70&w=600&auto=format&fit=crop&fm=webp`,
      large: `${baseUrl}?q=70&w=900&auto=format&fit=crop&fm=webp`,
    };
  }
  if (url.includes('pravatar.cc')) {
    // Reduce size further
    return {
      default: url.replace('150', '80'),
      small: url.replace('150', '50'),
      medium: url.replace('150', '80'),
      large: url.replace('150', '100'),
    };
  }
  return { default: url };
};

  const responsiveSrc = generateResponsiveSrc(src);
  const srcSet = responsiveSrc.small 
    ? `${responsiveSrc.small} 400w, ${responsiveSrc.medium} 800w, ${responsiveSrc.large} 1200w`
    : undefined;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* SVG Placeholder Layer (Visible until image loads) */}
      <div className={`absolute inset-0 flex items-center justify-center bg-slate-900/50 transition-opacity duration-700 ${isLoaded ? 'opacity-0' : 'opacity-100'}`}>
        <Icon size="60%" className="text-white/20" strokeWidth={1.5} />
      </div>

      {/* Stock Image Layer with responsive images */}
      <img
        src={responsiveSrc.default}
        srcSet={srcSet}
        sizes="(max-width: 640px) 400px, (max-width: 1024px) 800px, 1200px"
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-1000 ease-out ${imgClassName} ${
          isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-110 blur-sm'
        }`}
      />
    </div>
  );
};

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); 
  const [selectedCase, setSelectedCase] = useState(null);

  // Review System State
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: "Sneha Mukherjee",
      photo: "https://i.pravatar.cc/150?u=sneha",
      rating: 5,
      comment: "Absolutely phenomenal experience with Dr. Hoque. The maxillofacial surgery was handled with such precision. My recovery was much faster than expected!",
      date: "2024-02-15",
      isAdmin: false,
      likes: 12,
      replies: [
        {
          id: 101,
          author: "Dr. Amdadul Hoque",
          isAdmin: true,
          comment: "Thank you for your kind words, Sneha. It was a pleasure treating you. Wishing you a speedy final recovery!",
          date: "2024-02-16"
        }
      ]
    },
    {
      id: 2,
      author: "Rajiv Sharma",
      photo: null, // Test SVG fallback
      rating: 4,
      comment: "Great clinic and staff. The wait time was a bit longer than expected, but the orthodontic treatment by Dr. Bose is world-class.",
      date: "2024-01-20",
      isAdmin: false,
      likes: 5,
      replies: []
    }
  ]);

  const [filter, setFilter] = useState('all'); // all, positive (4-5), negative (1-2)
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', author: '' });
  const [isReplyingTo, setIsReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentYear = new Date().getFullYear();
  const clinicAge = currentYear - 2015;
  const experienceYears = 11; 

  const clinicData = {
    name: "Aira Dental",
    phone: "+918050798365",
    address: "Power House Para, Subhas Pally (Near Khosbagan), Bardhaman",
    logoImage: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?q=60&w=100&auto=format&fit=crop&fm=webp",
    doctors: [
      {
        name: "Dr. Amdadul Hoque",
        role: "Chief Maxillofacial Surgeon",
        qual: "BDS · Oral & Facial Reconstruction",
        quote: "Surgical precision is the baseline; facial harmony is the goal.",
        specialty: "Facial Trauma & Reconstructive Surgery",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=70&w=600&auto=format&fit=crop&fm=webp"
      },
      {
        name: "Dr. Mainak Bose",
        role: "Consultant Orthodontist",
        qual: "BDS · MDS (PGT) · Biomechanics Specialist",
        quote: "Orthodontics is the engineering of a healthy, functional bite.",
        specialty: "Advanced Biomechanics & Clear Aligners",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=70&w=600&auto=format&fit=crop&fm=webp"
      }
    ],
    services: [
      { 
        title: "Maxillofacial", 
        icon: HeartPulse, 
        desc: "Complex jaw reconstruction and trauma care with aesthetic focus.",
        case: { title: "Jaw Reconstruction", result: "Functional restoration after trauma with zero visible scarring.", duration: "6 Months" }
      },
      { 
        title: "Dental Implants", 
        icon: Zap, 
        desc: "Premium osseointegrated solutions for permanent tooth restoration.",
        case: { title: "Full Arch Rehabilitation", result: "Immediate load implants for a fully functional smile.", duration: "2 Months" }
      },
      { 
        title: "Orthodontics", 
        icon: Dna, 
        desc: "Precision alignment using state-of-the-art biomechanical planning.",
        case: { title: "Class II Malocclusion", result: "Non-extraction correction using advanced biomechanics.", duration: "18 Months" }
      },
      { 
        title: "Esthetics", 
        icon: Sparkles, 
        desc: "Micro-aesthetic veneers and digital smile design protocols.",
        case: { title: "Ceramic Veneers", result: "Ultra-thin porcelain restoration for natural translucency.", duration: "2 Weeks" }
      }
    ]
  };

  const theme = {
    bg: 'bg-[#050505]',
    text: 'text-white',
    secondary: 'text-white/80', // Improved from /60 for better contrast
    accent: '#C5A059',
    medAccent: '#38BDF8',
    card: 'bg-white/[0.03]',
    border: 'border-white/10',
    nav: 'bg-black/80'
  };

  // Review System Logic
  const filteredReviews = useMemo(() => {
    if (filter === 'positive') return reviews.filter(r => r.rating >= 3);
    if (filter === 'negative') return reviews.filter(r => r.rating <= 2);
    return reviews;
  }, [reviews, filter]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.author || !newReview.comment) return;
    const review = {
      ...newReview,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      replies: [],
      likes: 0,
      photo: null
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '', author: '' });
  };

  const handleAddReply = (reviewId) => {
    if (!replyText) return;
    const updatedReviews = reviews.map(r => {
      if (r.id === reviewId) {
        return {
          ...r,
          replies: [...r.replies, {
            id: Date.now(),
            author: "Aira Dental Admin", // Hardcoded for this demo
            isAdmin: true,
            comment: replyText,
            date: new Date().toISOString().split('T')[0]
          }]
        };
      }
      return r;
    });
    setReviews(updatedReviews);
    setReplyText("");
    setIsReplyingTo(null);
  };

  const handleCall = () => {
    window.location.href = `tel:${clinicData.phone}`;
  };

  const Modal = ({ id, title, children }) => {
    if (activeModal !== id) return null;
    return (
      <div className="fixed inset-0 z-[300] flex items-center justify-center p-6" role="dialog" aria-modal="true" aria-labelledby={`modal-title-${id}`}>
        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setActiveModal(null)}></div>
        <div className={`relative w-full max-w-2xl bg-[#0A0A0A] border ${theme.border} rounded-[32px] p-8 md:p-12 overflow-y-auto max-h-[90vh] shadow-2xl`}>
          <button 
            onClick={() => setActiveModal(null)} 
            className="absolute top-6 right-6 p-2 text-white/40 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
          <h2 id={`modal-title-${id}`} className="serif text-4xl mb-8 gold-gradient">{title}</h2>
          <div className="space-y-6 text-white/80 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`${theme.bg} ${theme.text} min-h-screen transition-colors duration-1000 font-sans selection:bg-[#C5A059] selection:text-white overflow-x-hidden`}>
      {/* Preconnect to critical origins - add this to your index.html */}
      <style>{`
        .serif { font-family: 'Cormorant Garamond', serif; }
        .sans { font-family: 'Plus Jakarta Sans', sans-serif; }
        .text-fluid-h1 { font-size: clamp(2.5rem, 9vw, 7rem); font-weight: 600; }
        .text-fluid-h2 { font-size: clamp(2rem, 5vw, 4rem); font-weight: 500; }
        .glass { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
        .medical-grid { 
          background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px); 
          background-size: 50px 50px; 
        }
        .gold-gradient {
          background: linear-gradient(135deg, #C5A059 0%, #E2C28A 50%, #C5A059 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hover-lift { transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
        .hover-lift:hover { transform: translateY(-10px); }
        .star-active { fill: #C5A059; color: #C5A059; }
        .star-inactive { fill: none; color: rgba(255,255,255,0.3); }
      `}</style>

      {/* Luxury Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${isScrolled ? 'py-3' : 'py-6'}`} role="navigation" aria-label="Main navigation">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className={`flex items-center justify-between px-8 py-4 rounded-2xl border transition-all glass ${theme.nav} ${theme.border} ${isScrolled ? 'shadow-2xl' : ''}`}>
            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="relative">
                <ProgressiveImage 
                  src={clinicData.logoImage}
                  alt="Aira Dental Logo"
                  placeholderIcon={ShieldCheck}
                  className="w-10 h-10 md:w-12 md:h-12 bg-[#C5A059] rounded-xl shadow-lg transition-transform group-hover:rotate-[10deg]"
                />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-[#38BDF8] rounded-full border-2 border-black"></div>
              </div>
              <div className="flex flex-col">
                <span className="serif text-xl md:text-2xl font-semibold leading-none tracking-tight">Aira Dental</span>
                <span className="text-[8px] md:text-[9px] tracking-[0.4em] uppercase font-bold opacity-70">Surgical Institute</span>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-10">
              {['Services', 'Technology', 'Faculty', 'Reviews'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/90 hover:text-[#C5A059] transition-colors relative group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C5A059] transition-all group-hover:w-full"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button 
  onClick={handleCall} 
  className="flex items-center gap-3 px-6 md:px-8 py-3 rounded-xl bg-[#8B6D31] text-white text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] hover:shadow-xl hover:shadow-[#8B6D31]/30 transition-all"
  aria-label="Call Aira Dental"
>
  <Phone size={14} /> Contact
</button>
              <button 
                onClick={() => setIsMenuOpen(true)} 
                className="lg:hidden p-2 text-white"
                aria-label="Open navigation menu"
                aria-expanded={isMenuOpen}
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Wrapper */}
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-40 md:pt-48 overflow-hidden medical-grid">
          <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-[#C5A059]/10 blur-[150px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-[#38BDF8]/5 blur-[120px] rounded-full"></div>

          <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
            <div className="max-w-5xl space-y-12">
              <div className="inline-flex items-center gap-4 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse"></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/90">Precision Guided Maxillofacial Care</span>
              </div>

              <h1 className="text-fluid-h1 leading-[1] tracking-tighter">
                Where <span className="serif italic font-normal gold-gradient">Surgery</span> <br /> 
                meets <span className="serif italic font-normal">Aesthetic</span> <br className="hidden md:block" />
                Intelligence.
              </h1>

              <p className={`${theme.secondary} text-xl md:text-2xl max-w-2xl leading-relaxed serif italic`}>
                Modern clinical expertise meets the comfort of luxury care. Specialized in complex oral reconstruction and precision aesthetics.
              </p>

              <div className="flex flex-wrap gap-6 pt-6">
                <button 
                  onClick={() => setActiveModal('booking')}
                  className="group relative px-12 py-6 overflow-hidden rounded-2xl bg-white text-black text-[12px] font-bold uppercase tracking-[0.2em] transition-all hover:pr-14"
                  aria-label="Start consultation booking"
                >
                  <span className="relative z-10">Start Consultation</span>
                  <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 transition-all group-hover:opacity-100" size={18} />
                </button>
                
                <div className="flex items-center gap-6 p-2 pr-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
                  <div className="flex -space-x-4" role="group" aria-label="Patient testimonials">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-black bg-slate-800 flex items-center justify-center overflow-hidden">
                        <ProgressiveImage 
                          src={`https://i.pravatar.cc/150?u=${i}`} 
                          alt={`Patient ${i}`}
                          placeholderIcon={CheckCircle2} 
                          className="w-full h-full"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-white">99.8%</span>
                    <span className="text-[9px] uppercase tracking-widest text-white/70">Success Rate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 md:py-48 px-6 relative">
          <div className="container mx-auto max-w-[1400px]">
            <div className="flex flex-col lg:flex-row justify-between items-baseline mb-24 gap-12">
              <div className="max-w-2xl">
                <h2 className="text-fluid-h2 mb-8 leading-tight tracking-tight">
                  Our Surgical <br /> <span className="serif italic gold-gradient">Competencies</span>
                </h2>
                <div className="w-24 h-1 bg-[#C5A059] mb-8"></div>
                <p className={`${theme.secondary} text-lg serif italic`}>
                  High-complexity procedures requiring advanced biomechanical knowledge and hospital-grade surgical environments.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {clinicData.services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <article key={i} className={`p-10 rounded-[32px] border ${theme.border} ${theme.card} hover-lift group relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-2 h-2 rounded-full bg-[#38BDF8]"></div>
                    </div>
                    
                    <div className="w-16 h-16 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mb-10 group-hover:bg-[#C5A059] group-hover:text-white transition-all duration-500">
                      <Icon size={28} strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-2xl font-semibold mb-4 tracking-tight">{service.title}</h3>
                    <p className={`${theme.secondary} text-sm leading-relaxed mb-10`}>{service.desc}</p>
                    
                    <button 
                      onClick={() => { setSelectedCase(service.case); setActiveModal('case-study'); }}
                      className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059] group-hover:gap-5 transition-all"
                      aria-label={`View case studies for ${service.title}`}
                    >
                      View Case Studies <ChevronRight size={14} />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className={`py-32 md:py-48 bg-white/5 relative overflow-hidden`}>
          <div className="absolute inset-0 medical-grid opacity-20"></div>
          <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12">
                <div className="space-y-6">
                  <span className="text-[#38BDF8] text-[11px] font-bold uppercase tracking-[0.5em] block">Protocol • Technology • Safety</span>
                  <h2 className="text-fluid-h2 leading-none">Diagnostic Mastery.</h2>
                  <p className={`${theme.secondary} text-lg leading-relaxed`}>
                    We invest in world-class diagnostic suites to eliminate surgical guesswork through computational biomechanical planning.
                  </p>
                </div>
                
                <div className="grid gap-4">
                  {[
                    { title: "Surgical Simulation", desc: "Digital mapping for complex facial reconstruction." },
                    { title: "Class-B Sterilization", desc: "Highest medical-grade hygiene protocols for all instrumentation." },
                    { title: "Low-Radiation Imaging", desc: "Ultra-high definition diagnostics with minimal exposure." }
                  ].map((item, i) => (
                    <div key={i} className={`p-6 rounded-2xl border ${theme.border} bg-black/20 backdrop-blur-md flex gap-6 items-center group cursor-default hover:border-[#C5A059]/50 transition-colors`}>
                      <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059] shrink-0 group-hover:bg-[#C5A059] group-hover:text-white transition-all">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm uppercase tracking-widest mb-1 text-white">{item.title}</h3>
                        <p className="text-xs text-white/70">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#C5A059] to-[#38BDF8] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
                <div className={`aspect-square rounded-[40px] border ${theme.border} ${theme.card} relative overflow-hidden glass flex flex-col items-center justify-center text-center p-12`}>
                  <Scope size={120} strokeWidth={0.5} className="text-[#C5A059] mb-8 animate-pulse" />
                  <h3 className="serif italic text-4xl mb-6 text-white">ISO 9001:2015</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/70 leading-loose">
                    Global standards of clinical <br /> and surgical excellence.
                  </p>
                  <div className="mt-12 pt-12 border-t border-white/5 w-full flex justify-around">
                    <div className="flex flex-col items-center">
                      <span className="text-2xl font-bold text-white">{experienceYears}+</span>
                      <span className="text-[8px] uppercase tracking-widest text-white/70">Years Exp</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-2xl font-bold text-white">{clinicAge}+</span>
                      <span className="text-[8px] uppercase tracking-widest text-white/70">Years Trusted</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Faculty Section */}
        <section id="faculty" className="py-24 md:py-48 px-6">
          <div className="container mx-auto max-w-[1400px]">
            <div className="mb-16 md:mb-32">
              <div className="space-y-6">
                <h2 className="text-fluid-h2 leading-none">The Faculty</h2>
                <p className="serif italic text-xl md:text-2xl text-[#C5A059]">Elite medical education meets surgical mastery.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              {clinicData.doctors.map((doc, idx) => (
                <article key={idx} className={`group p-8 md:p-12 lg:p-16 rounded-[48px] border ${theme.border} ${theme.card} transition-all duration-700 hover:bg-[#C5A059]/5 flex flex-col xl:flex-row gap-8 md:gap-12 items-start xl:items-center`}>
                  <div className="relative shrink-0 w-full xl:w-auto">
                    <ProgressiveImage 
                      src={doc.image}
                      alt={`Portrait of ${doc.name}`}
                      placeholderIcon={Stethoscope}
                      className="w-full xl:w-56 aspect-[3/4] xl:h-72 rounded-[32px] border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 md:w-20 md:h-20 bg-[#C5A059] rounded-2xl flex items-center justify-center text-white shadow-2xl z-10">
                      <Award size={28} />
                    </div>
                  </div>
                  
                  <div className="space-y-6 md:space-y-8 flex-1 w-full">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-semibold mb-3 tracking-tight text-white">{doc.name}</h3>
                      <p className="text-[#C5A059] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em] mb-4">{doc.role}</p>
                      <div className="flex flex-wrap gap-2">
                         {doc.qual.split('·').map((q, i) => (
                           <span key={i} className="px-3 py-1 rounded-full border border-white/10 text-[8px] md:text-[9px] uppercase tracking-widest bg-white/5 text-white/80 whitespace-nowrap">{q.trim()}</span>
                         ))}
                      </div>
                    </div>
                    
                    <div className="space-y-3 md:space-y-4">
                      <h4 className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">Specialization</h4>
                      <p className="text-xs md:text-sm font-medium tracking-wide text-white/90 leading-relaxed">{doc.specialty}</p>
                    </div>

                    <p className={`${theme.secondary} italic serif text-xl md:text-2xl leading-relaxed`}>"{doc.quote}"</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Review Section */}
        <section id="reviews" className="py-24 md:py-48 px-6 bg-white/[0.02]">
          <div className="container mx-auto max-w-[1200px]">
            <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
              <div className="space-y-6">
                <h2 className="text-fluid-h2 leading-none">Patient Opinions</h2>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-4xl font-bold text-[#C5A059]">{averageRating}</span>
                    <div className="flex" role="img" aria-label={`Average rating: ${averageRating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={16} className={star <= Math.round(averageRating) ? "star-active" : "star-inactive"} />
                      ))}
                    </div>
                  </div>
                  <div className="w-[1px] h-10 bg-white/10"></div>
                  <span className="text-sm text-white/70 uppercase tracking-widest font-bold">{reviews.length} Verified Reviews</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4" role="group" aria-label="Review filters">
                <button 
  onClick={() => setFilter('all')} 
  className={`px-6 py-2 rounded-full border text-[11px] font-bold uppercase tracking-widest transition-all ${
    filter === 'all' 
    ? 'bg-[#8B6D31] border-[#8B6D31] text-white' 
    : 'border-white/20 text-white hover:border-white/50'
  }`}
  aria-pressed={filter === 'all'}
>
  All
</button>

<button 
  onClick={() => setFilter('positive')} 
  className={`px-6 py-2 rounded-full border text-[11px] font-bold uppercase tracking-widest transition-all ${
    filter === 'positive' 
    ? 'bg-[#8B6D31] border-[#8B6D31] text-white' 
    : 'border-white/20 text-white hover:border-white/50'
  }`}
  aria-pressed={filter === 'positive'}
>
  Positive
</button>

<button 
  onClick={() => setFilter('negative')} 
  className={`px-6 py-2 rounded-full border text-[11px] font-bold uppercase tracking-widest transition-all ${
    filter === 'negative' 
    ? 'bg-[#8B6D31] border-[#8B6D31] text-white' 
    : 'border-white/20 text-white hover:border-white/50'
  }`}
  aria-pressed={filter === 'negative'}
>
  Critical
</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Review Form */}
              <div className="lg:col-span-1">
                <div className={`p-8 rounded-[32px] border ${theme.border} ${theme.card} sticky top-32`}>
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3"><Plus size={20} className="text-[#C5A059]" /> Leave a Review</h3>
                  <form onSubmit={handleAddReview} className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-white/70 font-bold block mb-2">Rating</label>
                      <div className="flex gap-2" role="group" aria-label="Rating selection">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button 
                            key={s} 
                            type="button" 
                            onClick={() => setNewReview({...newReview, rating: s})}
                            aria-label={`Rate ${s} stars`}
                            aria-pressed={s === newReview.rating}
                          >
                            <Star size={24} className={s <= newReview.rating ? "star-active" : "star-inactive"} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="review-author" className="text-[10px] uppercase tracking-widest text-white/70 font-bold block mb-2">Your Name</label>
                      <input 
                        id="review-author"
                        required
                        value={newReview.author}
                        onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C5A059] outline-none"
                        placeholder="Enter name"
                      />
                    </div>
                    <div>
                      <label htmlFor="review-comment" className="text-[10px] uppercase tracking-widest text-white/70 font-bold block mb-2">Opinion</label>
                      <textarea 
                        id="review-comment"
                        required
                        value={newReview.comment}
                        onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C5A059] outline-none min-h-[120px]"
                        placeholder="Share your experience..."
                      ></textarea>
                    </div>
                    <button 
  type="submit" 
  className="w-full py-4 bg-[#8B6D31] text-white rounded-xl font-bold uppercase tracking-[0.2em] text-[11px] hover:brightness-110 transition-all shadow-xl shadow-[#8B6D31]/20"
>
  Publish Review
</button>
                  </form>
                </div>
              </div>

              {/* Review List */}
              <div className="lg:col-span-2 space-y-8">
                {filteredReviews.length === 0 ? (
                  <div className="p-12 border border-white/5 border-dashed rounded-3xl text-center text-white/70">
                    <MessageSquare className="mx-auto mb-4" size={32} />
                    <p>No reviews found matching your filter.</p>
                  </div>
                ) : (
                  filteredReviews.map((review) => (
                    <article key={review.id} className={`p-8 rounded-[32px] border ${theme.border} bg-white/[0.01] space-y-6 transition-all`}>
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4 items-center">
                          <div className="w-12 h-12 rounded-full border border-white/10 overflow-hidden bg-slate-800 flex items-center justify-center">
                            {review.photo ? (
                               <img src={review.photo} alt="" className="w-full h-full object-cover" />
                            ) : (
                               <UserCircle size={28} className="opacity-30" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-bold text-white flex items-center gap-2">
                              {review.author}
                              {review.isAdmin && <span className="bg-[#C5A059]/10 text-[#C5A059] text-[8px] px-2 py-0.5 rounded tracking-[0.1em]">OWNER</span>}
                            </h3>
                            <div className="flex mt-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} size={12} className={star <= review.rating ? "star-active" : "star-inactive"} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <time className="text-[10px] uppercase text-white/50 font-bold" dateTime={review.date}>{review.date}</time>
                      </div>

                      <p className="text-white/80 leading-relaxed italic serif text-lg">"{review.comment}"</p>

                      <div className="flex items-center gap-6 pt-2">
                        <button 
                          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors"
                          aria-label={`Mark review as helpful. Currently ${review.likes} people found this helpful.`}
                        >
                          <ThumbsUp size={14} /> Helpful ({review.likes})
                        </button>
                        <button 
                          onClick={() => setIsReplyingTo(isReplyingTo === review.id ? null : review.id)}
                          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#38BDF8] hover:brightness-110 transition-all"
                          aria-label={isReplyingTo === review.id ? 'Cancel reply' : 'Reply to review'}
                          aria-expanded={isReplyingTo === review.id}
                        >
                          <MessageSquare size={14} /> {isReplyingTo === review.id ? 'Cancel' : 'Reply'}
                        </button>
                      </div>

                      {/* Replies */}
                      {review.replies.length > 0 && (
                        <div className="pl-6 md:pl-12 space-y-6 border-l border-white/5 pt-4">
                          {review.replies.map(reply => (
                            <div key={reply.id} className="space-y-2">
                              <div className="flex items-center gap-2 mb-1">
                                <CornerDownRight size={14} className="text-[#C5A059] opacity-50" />
                                <span className="font-bold text-xs text-white">{reply.author}</span>
                                {reply.isAdmin && <span className="bg-[#C5A059]/10 text-[#C5A059] text-[8px] px-2 py-0.5 rounded tracking-[0.1em]">OWNER</span>}
                                <time className="text-[9px] text-white/50 ml-auto" dateTime={reply.date}>{reply.date}</time>
                              </div>
                              <p className="text-sm text-white/80 pl-6 leading-relaxed bg-white/5 p-4 rounded-2xl">{reply.comment}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply Input */}
                      {isReplyingTo === review.id && (
                        <div className="pl-6 md:pl-12 pt-4 flex gap-4">
                          <label htmlFor={`reply-${review.id}`} className="sr-only">Write a reply to {review.author}'s review</label>
                          <textarea 
                            id={`reply-${review.id}`}
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C5A059] outline-none min-h-[60px]"
                            placeholder="Write a reply..."
                          ></textarea>
                          <button 
                            onClick={() => handleAddReply(review.id)}
                            className="px-6 bg-[#C5A059] text-white rounded-xl text-[10px] font-bold uppercase"
                            aria-label="Send reply"
                          >
                            Send
                          </button>
                        </div>
                      )}
                    </article>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <footer className="bg-black text-white/60 py-24 md:py-32 px-6 border-t border-white/5" role="contentinfo">
        <div className="container mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 mb-16 md:mb-32">
            <div className="space-y-12 md:space-y-16">
              <div className="space-y-4">
                <span className="serif text-3xl md:text-4xl italic text-white block">Aira Dental</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-[#C5A059]"> Surgical Center</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                <div className="space-y-4 cursor-pointer" onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinicData.address)}`, '_blank')}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">Clinical Facility</p>
                  <address className="text-base md:text-lg leading-relaxed text-white/80 hover:text-[#C5A059] transition-colors not-italic">
                    {clinicData.address}
                  </address>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">Direct Line</p>
                  <a 
                    href={`tel:${clinicData.phone}`}
                    className="text-2xl md:text-3xl font-light text-[#C5A059] hover:underline block"
                    aria-label={`Call ${clinicData.phone}`}
                  >
                    {clinicData.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="relative group rounded-3xl overflow-hidden h-[300px] md:h-[400px] border border-white/10">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.919520581256!2d87.8597139!3d23.2460155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f849537aeb4c07%3A0x9643d5b9a5affcf1!2sAIRA%20Multi-Speciality%20Dental%20Clinic-Best%20Dental%20Clinic%20in%20Burdwan%20or%20Bardhaman!5e0!3m2!1sen!2sin!4v1772402340144!5m2!1sen!2sin"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                title="Location map of Aira Dental clinic in Bardhaman" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[8px] md:border-[12px] border-black/50"></div>
            </div>
          </div>

          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
            <nav className="flex flex-wrap justify-center gap-6 md:gap-12 text-[9px] md:text-[10px] font-bold tracking-[0.4em] uppercase" aria-label="Footer navigation">
              <button onClick={() => setActiveModal('policy')} className="text-white/70 hover:text-white transition-colors">Privacy Policy</button>
              <button onClick={() => setActiveModal('terms')} className="text-white/70 hover:text-white transition-colors">Terms of Care</button>
              <button onClick={() => setActiveModal('emergency')} className="text-white/70 hover:text-white transition-colors">Emergency Protocols</button>
            </nav>
            <p className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] text-center text-white/70">© {currentYear} AIRA SURGICAL GROUP. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <Modal id="booking" title="Book Consultation">
        <div className="space-y-8">
          <div className="p-6 rounded-2xl bg-[#C5A059]/10 border border-[#C5A059]/20 flex gap-6">
            <Calendar className="text-[#C5A059] shrink-0" size={32} />
            <div>
              <p className="text-white font-bold mb-2">Telephone Booking Required</p>
              <p className="text-sm text-white/80">To ensure personalized attention and accurate triage, all consultations must be scheduled via our direct line.</p>
            </div>
          </div>
          <div className="grid gap-4">
            <button 
              onClick={handleCall} 
              className="w-full py-5 bg-[#C5A059] text-white rounded-xl font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-3"
              aria-label={`Call ${clinicData.phone} to book consultation`}
            >
              <Phone size={18} /> Call {clinicData.phone}
            </button>
            <p className="text-center text-[10px] uppercase tracking-widest text-white/70">Available Mon-Sat: 10:30 AM — 8:00 PM</p>
          </div>
        </div>
      </Modal>

      {/* Case Study Modal */}
      <Modal id="case-study" title={selectedCase?.title || "Case Study"}>
        <div className="space-y-8">
          <div className="aspect-video bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden">
            <Scope size={64} className="text-white/10" />
            <span className="absolute text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-white/50">Diagnostic Imagery Placeholder</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">Protocol</h3>
              <p className="text-white font-medium text-sm md:text-base">Standardized Aesthetic Recovery</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">Duration</h3>
              <p className="text-white font-medium text-sm md:text-base">{selectedCase?.duration}</p>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-widest text-white/70 font-bold">Clinical Outcome</h3>
            <p className="text-base md:text-lg serif italic leading-relaxed text-white/90">{selectedCase?.result}</p>
          </div>
          <p className="text-[10px] md:text-xs text-white/70 border-t border-white/5 pt-6 italic">
            *Patient privacy is maintained. All case studies shown are for educational purposes regarding potential clinical results.
          </p>
        </div>
      </Modal>

      <Modal id="policy" title="Privacy Policy">
        <p className="text-sm md:text-base text-white/90">Your medical and dental records are protected under strict patient-doctor confidentiality.</p>
      </Modal>
      <Modal id="terms" title="Terms of Care">
        <p className="text-sm md:text-base text-white/90">Aira Dental operates as a specialized surgical facility. Adherence to protocols is mandatory.</p>
      </Modal>
      <Modal id="emergency" title="Emergency Protocols">
        <p className="text-sm md:text-base font-bold text-red-400 mb-4">Immediate Triage required.</p>
        <p className="text-sm md:text-base text-white/90">Contact our surgical line immediately at <a href={`tel:${clinicData.phone}`} className="text-[#C5A059] hover:underline">{clinicData.phone}</a>.</p>
      </Modal>

      {/* Interactive Mobile Menu */}
      <div 
        className={`fixed inset-0 z-[200] bg-black transition-all duration-700 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className="p-8 md:p-10 flex flex-col h-full relative overflow-hidden">
           <div className="absolute top-[-10%] right-[-10%] w-1/2 h-1/2 bg-[#C5A059]/10 blur-[100px] rounded-full"></div>
           <div className="flex justify-between items-center mb-16 md:mb-24 relative z-10">
             <span className="serif text-3xl italic text-white">Aira</span>
             <button 
               onClick={() => setIsMenuOpen(false)} 
               className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-2xl border border-white/10 glass text-white"
               aria-label="Close navigation menu"
             >
               <X size={28} />
             </button>
           </div>
           <nav className="flex flex-col gap-8 md:gap-10 relative z-10" aria-label="Mobile navigation">
            {['Services', 'Technology', 'Faculty', 'Reviews'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMenuOpen(false)} 
                className="text-5xl md:text-6xl font-semibold hover:text-[#C5A059] transition-all tracking-tighter serif italic text-white"
              >
                {item}
              </a>
            ))}
           </nav>
           <div className="mt-auto pt-10 border-t border-white/10 relative z-10">
             <p className="text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.4em] mb-4">Direct Contact</p>
             <a 
               href={`tel:${clinicData.phone}`}
               className="text-2xl md:text-3xl font-light text-white"
               aria-label={`Call ${clinicData.phone}`}
             >
               {clinicData.phone}
             </a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;