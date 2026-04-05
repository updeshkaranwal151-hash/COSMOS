import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function CosmicLanding() {
  const containerRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const movingContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Initial Intro Animation
    gsap.set([title1Ref.current, title2Ref.current, subtitleRef.current, buttonRef.current], {
      opacity: 0,
      y: 50,
      filter: "blur(10px)"
    });

    tl.to(title1Ref.current, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.5,
      delay: 0.5
    })
    .to(title2Ref.current, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.5,
    }, "-=1.2")
    .to(subtitleRef.current, {
      opacity: 0.8,
      y: 0,
      filter: "blur(0px)",
      duration: 1,
    }, "-=0.8")
    .to(buttonRef.current, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1,
    }, "-=0.5")
    .to(scrollIndicatorRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
    }, "-=0.5");

    // PULSING & FLOATING (Idle)
    gsap.to(buttonRef.current, {
      scale: 1.05,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(movingContainerRef.current, {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // SCROLL ANIMATION (The "ScrollTrigger" part)
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      opacity: 0,
      y: -100,
      filter: "blur(20px)",
      ease: "none"
    });

  }, { scope: containerRef });

  const handleScroll = () => {
    const explorer = document.getElementById('explorer');
    if (explorer) {
        explorer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={containerRef} className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#020817] pt-20">
      {/* Cinematic Starfield Background Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cosmic-glow/10 rounded-full blur-[140px] opacity-20 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full stars-bg opacity-40 pointer-events-none" />
      </div>

      <div ref={movingContainerRef} className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        <div className="flex flex-col mb-8 select-none">
          <h1 
            ref={title1Ref}
            className="text-7xl md:text-[10rem] font-display font-black tracking-tighter leading-none text-glow-subtle bg-gradient-to-b from-white via-white/80 to-transparent bg-clip-text text-transparent uppercase"
          >
            COSMIC
          </h1>
          <h1 
            ref={title2Ref}
            className="text-7xl md:text-[10rem] font-display font-black tracking-tighter leading-none -mt-4 md:-mt-8 text-glow bg-gradient-to-r from-primary via-cosmic-glow to-primary bg-clip-text text-transparent uppercase"
          >
            EXPLORER
          </h1>
        </div>

        <p 
          ref={subtitleRef}
          className="text-lg md:text-2xl text-muted-foreground font-light tracking-widest uppercase mb-12 max-w-2xl"
        >
          Charting the final frontier in <span className="text-white font-medium">real-time</span>.
        </p>

        <div ref={buttonRef} className="flex flex-col sm:flex-row items-center gap-6">
          <Button 
            className="group px-10 h-16 text-lg font-bold rounded-full bg-primary hover:bg-primary/90 text-white shadow-[0_0_50px_rgba(37,99,235,0.4)] transition-all hover:scale-105 active:scale-95"
            onClick={handleScroll}
          >
            <Rocket className="mr-3 h-5 w-5 group-hover:translate-y-[-4px] transition-transform" />
            START JOURNEY
          </Button>
          <div className="flex items-center gap-2 text-muted-foreground/60">
            <span className="w-12 h-[1px] bg-white/20" />
            <span className="text-xs tracking-widest uppercase italic">The universe awaits</span>
            <span className="w-12 h-[1px] bg-white/20" />
          </div>
        </div>
      </div>

      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-12 flex flex-col items-center gap-2 opacity-0 cursor-pointer group"
        onClick={handleScroll}
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground/40 font-bold group-hover:text-primary transition-colors">EXPLORE MISSION</span>
        <ChevronDown className="w-6 h-6 text-muted-foreground/40 group-hover:text-primary animate-bounce transition-colors" />
      </div>

      {/* Decorative radial overlay */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#020817] to-transparent z-10" />
    </section>
  );
}
