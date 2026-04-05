import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { 
  Rocket, Zap, Star, Globe, Telescope, Orbit, ChevronDown, 
  Layers, Map, Cpu, Database, Satellite, Brain, Video, Bell, 
  TrendingUp, Sparkles, ChevronRight, Activity, Globe2, 
  Component, Terminal, Search, Workflow, Radio, Github, Menu, X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

/* ─────────── PREMIUM COSMIC BACKGROUND ─────────── */
function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let raf: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars: any[] = [];
    for (let i = 0; i < 400; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * canvas.width,
        o: Math.random(),
        s: Math.random() * 1.5 + 0.5
      });
    }

    const draw = () => {
      ctx.fillStyle = "#010208";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      stars.forEach(s => {
        s.z -= 0.5;
        if (s.z <= 0) s.z = canvas.width;
        
        const x = (s.x - cx) * (canvas.width / s.z) + cx;
        const y = (s.y - cy) * (canvas.width / s.z) + cy;
        const size = s.s * (canvas.width / s.z);

        if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) return;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${1 - s.z / canvas.width})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none opacity-40" />;
}

export default function Landing() {
  const wrap = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useGSAP(() => {
    // 1. Entrance Cinematic
    const intro = gsap.timeline({ defaults: { ease: "power4.inOut" } });
    intro
      .to(".curtain-l", { xPercent: -100, duration: 1.6 })
      .to(".curtain-r", { xPercent: 100, duration: 1.6 }, "<")
      .from(".hero-content > *", { 
        y: 40, opacity: 0, 
        stagger: 0.15, 
        duration: 1.2, 
        ease: "power3.out" 
      }, "-=0.8");

    // 2. Conditional GSAP Logic for Responsiveness
    let mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Desktop Horizontal Scroll
      const track = document.querySelector(".feature-track") as HTMLElement;
      if (track) {
        const totalScroll = track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: -totalScroll,
          ease: "none",
          scrollTrigger: {
            trigger: ".horizontal-section",
            start: "top top",
            end: () => `+=${totalScroll}`,
            scrub: 1.5,
            pin: true,
            anticipatePin: 1
          }
        });
      }
    });

    mm.add("(max-width: 1023px)", () => {
      // Mobile Vertical Reveal
      gsap.utils.toArray<HTMLElement>(".mobile-feature-card").forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          opacity: 0,
          y: 40,
          duration: 0.8
        });
      });
    });

    // 3. Stats Reveal (Shared)
    gsap.from(".stat-card", {
      scrollTrigger: {
        trigger: ".stats-grid",
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      scale: 0.8,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "back.out(1.7)"
    });

    // 4. Smooth Wipes (Shared)
    gsap.utils.toArray<HTMLElement>(".reveal-wipe").forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 40,
        filter: "blur(10px)",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });
    });

    return () => mm.revert();
  }, { scope: wrap });

  const features = [
    { 
      id: "f1", 
      icon: Globe2, 
      title: "3D Space Exploration", 
      desc: "Navigate the cosmos with high-fidelity orbital controls. Explore planets, moons, and galaxies in real-time 3D.",
      color: "from-blue-600 to-cyan-400"
    },
    { 
      id: "f2", 
      icon: Brain, 
      title: "AI Adaptive Quizzes", 
      desc: "Brain-training systems that evolve with your progress. Adaptive difficulty ensures constant learning growth.",
      color: "from-purple-600 to-indigo-400"
    },
    { 
      id: "f3", 
      icon: Radio, 
      title: "NASA Data Nexus", 
      desc: "Direct integration with NASA's planetary data streams. Real telemetry, real science, real-time.",
      color: "from-orange-600 to-amber-400"
    },
    { 
      id: "f4", 
      icon: Video, 
      title: "Interstellar Live", 
      desc: "Join sessions with astronomy experts. Watch meteor showers and eclipses live from the portal.",
      color: "from-emerald-600 to-cyan-400"
    }
  ];

  return (
    <div ref={wrap} className="bg-[#010208] text-white selection:bg-primary/30 min-h-screen">
      <CosmicBackground />

      {/* CURTAINS */}
      <div className="curtain-l fixed top-0 left-0 w-1/2 h-full z-[9999] bg-[#02040a] pointer-events-none" />
      <div className="curtain-r fixed top-0 right-0 w-1/2 h-full z-[9999] bg-[#02040a] pointer-events-none" />

      {/* NAV HOOD */}
      <nav className="fixed top-0 left-0 w-full p-4 md:p-8 z-50 flex justify-between items-center bg-gradient-to-b from-black/90 to-transparent backdrop-blur-md md:backdrop-blur-none border-b border-white/5 md:border-none transition-all">
        <div className="flex items-center gap-2 md:gap-3 group cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Rocket className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl md:text-2xl tracking-tighter text-glow underline-offset-4 decoration-primary group-hover:underline">COSMOS</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-12 text-[10px] font-black tracking-[0.4em] uppercase text-white/40">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#tech" className="hover:text-primary transition-colors">Technology</a>
          <a href="#stats" className="hover:text-primary transition-colors">Telemetry</a>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <Button variant="cosmic" size="sm" className="md:size-lg rounded-full shadow-xl shadow-primary/10 md:shadow-primary/20 text-[10px] md:text-xs px-6 md:px-8" onClick={() => navigate("/")}>
            LAUNCH
          </Button>

          {/* Mobile Menu Trigger */}
          {/* <button className="lg:hidden p-2 text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button> */}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] pt-20 flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="hero-content relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-primary text-[8px] md:text-[10px] font-black tracking-[0.3em] md:tracking-[0.4em] uppercase mb-6 md:mb-10">
            <Sparkles className="w-3 h-3" /> Mission Status: Ready
          </div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[7vw] font-black tracking-tighter leading-[0.9] mb-8 md:mb-12">
            <span className="block text-white/20">LEARN THE</span>
            <span className="block text-glow bg-gradient-to-r from-primary via-cosmic-glow to-primary bg-clip-text text-transparent italic">UNIVERSE.</span>
          </h1>
          <p className="text-sm md:text-xl lg:text-2xl text-white/40 font-light leading-relaxed mb-10 md:mb-16 max-w-2xl mx-auto uppercase tracking-[0.15em]">
            The World's Most Immersive AI-Powered 3D Space Platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center max-w-md mx-auto sm:max-w-none">
            <Button size="xl" variant="cosmic" className="h-14 md:h-16 px-8 md:px-16 group w-full sm:w-auto" onClick={() => navigate("/")}>
              START JOURNEY <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="xl" variant="cosmic-outline" className="h-14 md:h-16 px-8 md:px-16 glass border-white/10 w-full sm:w-auto" onClick={() => navigate("/")}>
              SYSTEM OVERVIEW
            </Button>
          </div>
        </div>
        <div className="absolute bottom-8 md:bottom-12 animate-bounce-slow opacity-20">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* DATA STATS */}
      <section id="stats" className="py-20 md:py-40 px-6 bg-black/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-12">
            {[
              { label: "Celestial Bodies", v: "2,500+" },
              { label: "Telemetry Latency", v: "< 120ms" },
              { label: "Active Explorers", v: "50,000" },
              { label: "AI Models", v: "Adaptive" }
            ].map((s, i) => (
              <div key={i} className="stat-card p-8 md:p-12 glass rounded-2xl md:rounded-[2.5rem] border-white/5 text-center flex flex-col items-center">
                <div className="text-3xl md:text-6xl font-display font-black text-primary mb-3 md:mb-4">{s.v}</div>
                <div className="text-[8px] md:text-[10px] tracking-[0.4em] text-white/30 uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES TRACK (SCROLL TRIGGERED OR STACKED) */}
      <section id="features" className="horizontal-section relative bg-[#010208] overflow-hidden">
        
        {/* DESKTOP DESCRIPTIVE HEADER (FOR HPZ) */}
        <div className="lg:hidden py-24 px-6 text-center border-b border-white/5 reveal-wipe">
             <span className="text-primary font-display tracking-[0.6em] uppercase text-[10px] mb-6 block">Protocol Act II</span>
             <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic leading-none mb-4">CORE MODULES</h2>
             <p className="text-white/20 text-xs tracking-widest uppercase font-light">Advanced system architecture for deep cosmic discovery</p>
        </div>

        <div className="feature-track flex flex-col lg:flex-row h-auto lg:h-screen lg:items-center">
          {/* Cover Section (Desktop Only) */}
          <div className="hidden lg:flex flex-shrink-0 w-screen h-full flex flex-col items-center justify-center p-12 text-center">
             <span className="text-primary font-display tracking-[1em] uppercase text-xs mb-8">Protocol Act II</span>
             <h2 className="text-7xl md:text-[8vw] font-black tracking-tighter leading-none mb-4 italic">CORE MODULES</h2>
             <p className="text-white/20 text-xl tracking-widest uppercase font-light max-w-2xl">Scroll horizontally to journey through the system architecture</p>
          </div>

          {features.map((f, i) => (
            <div key={i} className="mobile-feature-card flex-shrink-0 w-full lg:w-screen h-auto lg:h-full flex items-center justify-center p-6 md:p-12 border-b border-white/5 lg:border-none">
               <div className="glass p-8 md:p-20 rounded-3xl md:rounded-[4rem] border-white/5 max-w-4xl w-full flex flex-col md:flex-row lg:flex-row gap-8 md:gap-16 items-center">
                  <div className={`w-20 h-20 md:w-56 md:h-56 rounded-2xl md:rounded-[3rem] bg-gradient-to-br ${f.color} flex items-center justify-center shadow-2xl shrink-0`}>
                    <f.icon className="w-10 h-10 md:w-24 md:h-24 text-white" />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl md:text-6xl font-black tracking-tight mb-4 md:mb-8 leading-tight md:leading-none uppercase">{f.title}</h3>
                    <p className="text-sm md:text-2xl text-white/40 leading-relaxed font-light">{f.desc}</p>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECH DEEP DIVE */}
      <section id="tech" className="py-20 md:py-60 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-20 items-center">
          <div className="reveal-wipe text-center lg:text-left">
            <Activity className="text-primary w-10 h-10 md:w-16 md:h-16 mb-8 mx-auto lg:mx-0 drop-shadow-[0_0_15px_rgba(37,99,235,0.4)]" />
            <h2 className="text-4xl md:text-8xl font-black tracking-tighter mb-8 md:mb-12 italic leading-none">THE TECH<br/>CORE.</h2>
            <p className="text-sm md:text-2xl text-white/30 font-light leading-relaxed mb-10 md:mb-16 uppercase tracking-widest max-w-xl mx-auto lg:mx-0">
              High-performance rendering and neural networking foundation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 text-left">
               <div className="p-6 md:p-8 glass rounded-2xl md:rounded-3xl border-white/5 flex items-center gap-4 group hover:border-primary/30 transition-all transition-duration-500">
                  <Cpu className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  <span className="text-[10px] md:text-sm font-black tracking-widest group-hover:text-primary transition-colors">REACT 18 + TS</span>
               </div>
               <div className="p-6 md:p-8 glass rounded-2xl md:rounded-3xl border-white/5 flex items-center gap-4 group hover:border-primary/30 transition-all transition-duration-500">
                  <Orbit className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  <span className="text-[10px] md:text-sm font-black tracking-widest group-hover:text-primary transition-colors">THREE.JS / DREI</span>
               </div>
               <div className="p-6 md:p-8 glass rounded-2xl md:rounded-3xl border-white/5 flex items-center gap-4 group hover:border-primary/30 transition-all transition-duration-500">
                  <Zap className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  <span className="text-[10px] md:text-sm font-black tracking-widest group-hover:text-primary transition-colors">GSAP + MOTIONS</span>
               </div>
               <div className="p-6 md:p-8 glass rounded-2xl md:rounded-3xl border-white/5 flex items-center gap-4 group hover:border-primary/30 transition-all transition-duration-500">
                  <Database className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  <span className="text-[10px] md:text-sm font-black tracking-widest group-hover:text-primary transition-colors">NASA DATA</span>
               </div>
            </div>
          </div>
          <div className="reveal-wipe relative w-full overflow-hidden">
              <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full opacity-30 md:opacity-100" />
              <div className="glass p-6 md:p-12 rounded-3xl md:rounded-[4rem] border-white/5 font-mono text-[10px] md:text-xs leading-loose text-white/30 relative z-10 overflow-x-auto">
                 <div className="flex gap-2 mb-8 md:mb-12">
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-red-500/40" />
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-yellow-500/40" />
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-green-500/40" />
                 </div>
                 <div className="space-y-4 whitespace-nowrap md:whitespace-normal">
                    <div><span className="text-primary">import</span> &#123; Cosmos &#125; <span className="text-primary">from</span> <span className="text-emerald-400">'@engine'</span>;</div>
                    <div><span className="text-primary">const</span> universe = <span className="text-primary">new</span> Cosmos(&#123;</div>
                    <div className="pl-4 md:pl-6">telemetry: <span className="text-emerald-400">'NASA_LIVE_SYNC'</span>,</div>
                    <div className="pl-4 md:pl-6">logic: <span className="text-emerald-400">'ADAPTIVE_AI'</span></div>
                    <div>&#125;);</div>
                    <div className="pt-6 md:pt-10 text-primary/40">// Protocol Ready...</div>
                    <div className="text-primary/60 font-bold border-l-2 border-primary/40 pl-4">universe.deploy_landing();</div>
                 </div>
              </div>
          </div>
        </div>
      </section>

      {/* MISSION READY CTA */}
      <section className="py-20 md:py-60 px-6 text-center border-t border-white/5">
        <div className="reveal-wipe">
          <h2 className="text-6xl md:text-[14vw] font-black tracking-tighter mb-4 italic opacity-10 uppercase pointer-events-none">MISSION</h2>
          <h3 className="text-4xl md:text-[9vw] font-black tracking-tighter mb-12 md:mb-20 text-glow leading-none -mt-12 md:-mt-32 uppercase">READY FOR<br class="hidden md:block" /> LAUNCH.</h3>
          <p className="text-sm md:text-2xl text-white/40 font-light mb-12 md:mb-20 max-w-xl mx-auto uppercase tracking-widest">Access the portal and begin your voyage through the neural depths of space.</p>
          <Button size="xl" variant="cosmic" className="h-16 md:h-28 px-12 md:px-32 text-xl md:text-4xl rounded-full shadow-2xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 group" onClick={() => navigate("/")}>
            <span className="flex items-center gap-4">INITIALIZE <Rocket className="md:w-8 md:h-8 group-hover:rotate-12 transition-transform" /></span>
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-white/5 bg-black px-6 md:px-12 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center md:flex-row justify-between gap-12 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group hover:border-primary/40 transition-all">
              <Rocket className="w-6 h-6 text-primary group-hover:rotate-45 transition-transform" />
            </div>
            <div>
               <span className="font-display font-black text-xl md:text-2xl tracking-tighter block mb-1">COSMOS MISSION</span>
               <span className="text-[8px] md:text-xs tracking-[0.4em] text-white/20 uppercase font-light">Education Protocol v4.0</span>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6 md:gap-10">
              <div className="flex gap-8 text-white/20">
                <Github className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
                <Activity className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
                <Satellite className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
              </div>
              <p className="text-[8px] md:text-[10px] tracking-[1em] text-white/5 uppercase">© 2026 Cosmic Explorer Project // All Rights Reserved</p>
          </div>
        </div>
        
        {/* Decorative corner glow */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      </footer>
    </div>
  );
}

function ArrowRight({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
        </svg>
    );
}

function MoveDown({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 13l5 5 5-5M12 6v12"/>
        </svg>
    );
}
