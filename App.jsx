import React, { useState, useEffect } from 'react';
import { Youtube, Music, Twitter, ExternalLink, Menu, X, Play, ChevronDown, Mic2, Guitar, Radio, PenTool } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Design', href: '#design' },
    { name: 'Music', href: '#music' },
    { name: 'Contact', href: '#contact' }
  ];

  const musicArchive = [
    { 
      id: '1', 
      type: 'Original',
      title: 'Black Dove Prophecy', 
      url: 'https://www.youtube.com/watch?v=_rbr8rf_FqM', 
      thumbnail: 'https://images.unsplash.com/photo-1514525253361-b83a859b1df8?auto=format&fit=crop&w=800&q=80',
      description: 'Atmospheric Black Metal original performance.'
    },
    { 
      id: '2', 
      type: 'Composition',
      title: 'Solitude of the Night', 
      url: 'https://www.youtube.com/watch?v=l1EGgjENZ0U', 
      thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
      description: 'Atmospheric composition exploring nocturnal textures.'
    },
    { 
      id: '3', 
      type: 'Composition',
      title: 'Industrial Resonance', 
      url: 'https://www.youtube.com/watch?v=FSsKS6wkagM', 
      thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
      description: 'Deep dive into industrial soundscapes and rhythm.'
    },
    { 
      id: '4', 
      type: 'Cover',
      title: 'Dark Ambient Reinterpretation', 
      url: 'https://www.youtube.com/watch?v=aNcATpjX1ak', 
      thumbnail: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=800&q=80',
      description: 'Guitar cover exploring layered melodic structures.'
    },
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-400 font-sans selection:bg-zinc-700 selection:text-white antialiased overflow-x-hidden">
      
      <style>{`
        @keyframes signal {
          0%, 100% { height: 4px; opacity: 0.2; }
          50% { height: 24px; opacity: 0.6; }
        }
        .signal-bar {
          animation: signal 2s infinite ease-in-out;
        }
        @keyframes subtle-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
        .animate-subtle-bounce {
          animation: subtle-bounce 2.5s infinite ease-in-out;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-black/95 py-4 border-b border-zinc-900' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-center items-center relative">
          <div className="hidden md:flex space-x-12">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 hover:text-white transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button className="md:hidden text-white absolute right-6" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="fixed inset-0 w-full h-screen bg-black flex flex-col items-center justify-center space-y-8 z-[60]">
             <button className="absolute top-8 right-6 text-white" onClick={() => setIsMenuOpen(false)}>
              <X size={24} />
            </button>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-lg uppercase tracking-[0.5em] text-white hover:text-zinc-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
        <div className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        
        <div className="relative z-20 text-center px-6">
          <div className="mb-10 text-xs md:text-sm font-light tracking-wide text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            <p>Composer and performing musician.</p>
            <p className="mt-1">Product designer with 8 years of industrial experience.</p>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-light text-white tracking-tighter mb-12 lowercase">
            nocturnal <span className="font-bold opacity-80">melodic</span>
          </h1>
          
          <div className="flex items-center justify-center space-x-2 h-12 mb-12">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-[2px] bg-white signal-bar" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>

          <p className="max-w-md mx-auto text-xs leading-loose tracking-[0.2em] text-zinc-500 uppercase">
            Interface Design / Dark Ambient / Sound Structures
          </p>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group">
          <div className="animate-subtle-bounce">
            <ChevronDown size={28} className="text-zinc-400 group-hover:text-white transition-colors" strokeWidth={1.5} />
          </div>
        </div>
      </header>

      {/* Design Section */}
      <section id="design" className="py-40 px-6 relative bg-black border-t border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <span className="text-[10px] font-bold text-zinc-700 uppercase tracking-[0.5em] block mb-6">01. Design Focus</span>
              <h2 className="text-3xl md:text-5xl text-zinc-100 font-light mb-8 tracking-tight uppercase">Diminished Nights</h2>
              <p className="text-sm leading-relaxed text-zinc-500 mb-10 tracking-wide font-light">
                An 80s-inspired polyphonic synthesizer designed and coded using Gemini. 
                Focusing on granular atmospheric touch and harmonic warmth, the interface features a specialized recording function.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12 border-t border-zinc-900 pt-8">
                <div>
                  <h4 className="text-[9px] uppercase tracking-widest text-zinc-700 mb-2">Core tech</h4>
                  <p className="text-xs text-zinc-400">Web Audio API / React</p>
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-widest text-zinc-700 mb-2">Architect</h4>
                  <p className="text-xs text-zinc-400">Personal Project</p>
                </div>
              </div>
              <a 
                href="https://gemini.google.com/share/7633e2b34b7f" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-4 text-white border border-zinc-800 px-8 py-4 hover:bg-white hover:text-black transition-all duration-500 group"
              >
                <span className="text-[10px] uppercase tracking-[0.3em]">Launch Interface</span>
                <ExternalLink size={14} />
              </a>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative aspect-[4/3] bg-zinc-900 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80" 
                  className="w-full h-full object-cover grayscale opacity-40 hover:opacity-100 transition-opacity duration-700"
                  alt="Diminished Nights Synth Interface"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance & Archive Section */}
      <section id="music" className="py-32 bg-zinc-950 px-6 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
            <div>
              <h2 className="text-[10px] uppercase tracking-[0.6em] text-zinc-700 mb-4">Performance & Archive</h2>
              <p className="text-4xl text-white font-extralight tracking-tight">Composition <span className="text-zinc-800">&</span> Sound Design</p>
            </div>
            <div className="flex gap-6">
               <a 
                href="https://www.youtube.com/@Nocturnalmelodic" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors group"
              >
                <span>Full Gallery</span>
                <Youtube size={16} className="group-hover:text-red-800 transition-colors" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {musicArchive.map((track) => (
              <a 
                key={track.id} 
                href={track.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative bg-black border border-zinc-900 overflow-hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-5 h-full">
                  <div className="sm:col-span-2 relative aspect-video sm:aspect-auto overflow-hidden">
                    <img 
                      src={track.thumbnail} 
                      className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-105 group-hover:opacity-70 transition-all duration-700" 
                      alt={track.title}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <Play className="text-white" fill="white" size={32} />
                    </div>
                  </div>
                  <div className="sm:col-span-3 p-8 flex flex-col justify-center border-l border-zinc-900 bg-zinc-950/50">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[8px] px-2 py-1 border border-zinc-800 text-zinc-500 uppercase tracking-widest">
                        {track.type}
                      </span>
                      {track.type === 'Composition' && <PenTool size={12} className="text-zinc-600" />}
                      {track.type === 'Original' && <Radio size={12} className="text-zinc-600" />}
                      {track.type === 'Cover' && <Guitar size={12} className="text-zinc-600" />}
                    </div>
                    <h3 className="text-xl font-light text-zinc-100 mb-2 group-hover:text-white transition-colors">{track.title}</h3>
                    <p className="text-xs text-zinc-500 font-light leading-relaxed">{track.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-32 px-6 bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-700">Digital Presence</h3>
              <div className="flex space-x-12 text-zinc-500">
                <a href="https://www.youtube.com/@Nocturnalmelodic" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all flex flex-col items-center gap-3">
                  <Youtube size={20} />
                  <span className="text-[8px] uppercase tracking-widest">YouTube</span>
                </a>
                <a href="https://www.tiktok.com/@alsnotdead" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all flex flex-col items-center gap-3">
                  <Music size={20} />
                  <span className="text-[8px] uppercase tracking-widest">TikTok</span>
                </a>
                <a href="https://x.com/illust_al" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all flex flex-col items-center gap-3">
                  <Twitter size={20} />
                  <span className="text-[8px] uppercase tracking-widest">X / Twitter</span>
                </a>
              </div>
            </div>
            <div className="space-y-6 md:text-right flex flex-col md:items-end justify-end h-full">
               <p className="text-[10px] text-zinc-700 uppercase tracking-[0.4em]">
                Made by @nocturnalmelodic, 2025
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
