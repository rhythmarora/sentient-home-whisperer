import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { brandLogos } from "@/data/brandLogos";

import meyerHero from "@/assets/heroes/meyer-sound-hero.jpg";
import constellationHero from "@/assets/heroes/constellation-hero.jpg";
import pmcHero from "@/assets/heroes/pmc-hero.jpg";
import mcintoshHero from "@/assets/heroes/mcintosh-hero.jpg";
import wharfedaleHero from "@/assets/heroes/wharfedale-hero.jpg";
import sonosHero from "@/assets/heroes/sonos-hero.jpg";
import crestronHero from "@/assets/heroes/crestron-hero.jpg";
import cinemaHero from "@/assets/cinema/purple-room-hero.jpg";

interface HeroSlide {
  title: string;
  subtitle: string;
  description: string;
  logoKey: string;
  link: string;
  external?: boolean;
  heroImage: string;
}

const slides: HeroSlide[] = [
  {
    title: "Meyer Sound",
    subtitle: "The Loudspeakers That Define an Era",
    description: "When the world's most ambitious creators demand absolute sonic truth, they choose Meyer Sound. Concert-hall precision, now crafted exclusively for private residences.",
    logoKey: "Meyer Sound",
    link: "/brands/meyer-sound",
    heroImage: meyerHero,
  },
  {
    title: "Constellation",
    subtitle: "Your Room, Reimagined in Real Time",
    description: "Active acoustics that transform any space into infinite sonic environments—from intimate chamber to soaring concert hall—with the touch of a button.",
    logoKey: "Constellation",
    link: "/constellation",
    heroImage: constellationHero,
  },
  {
    title: "PMC",
    subtitle: "The Monitors That Master Grammy Winners",
    description: "Apple Music Studios Los Angeles. Abbey Road. When the world's most demanding engineers need absolute truth in sound, they choose PMC. Now available for your private listening sanctuary.",
    logoKey: "PMC",
    link: "/brands/pmc",
    heroImage: pmcHero,
  },
  {
    title: "Crestron Home",
    subtitle: "The Operating System for Luxury Living",
    description: "One touch. Every system. Crestron Home unifies lighting, climate, AV, and security into a single elegant interface — the gold standard in home automation.",
    logoKey: "Crestron",
    link: "/brands/crestron-home",
    heroImage: crestronHero,
  },
  {
    title: "McIntosh",
    subtitle: "Legendary American Amplification",
    description: "Handcrafted in Binghamton, New York since 1949. The iconic blue meters and autoformers that define high-end audio.",
    logoKey: "McIntosh",
    link: "https://www.mcintoshlabs.com",
    external: true,
    heroImage: mcintoshHero,
  },
  {
    title: "Wharfedale",
    subtitle: "85 Years of British Heritage",
    description: "From the Yorkshire Dales to the world — timeless loudspeaker engineering that brings music to life.",
    logoKey: "Wharfedale",
    link: "https://www.wharfedale.co.uk",
    external: true,
    heroImage: wharfedaleHero,
  },
  {
    title: "Sonos",
    subtitle: "Music in Every Room",
    description: "The simplest, most elegant way to fill your entire home with brilliant sound. Wireless. Effortless. Beautiful.",
    logoKey: "Sonos",
    link: "https://www.sonos.com",
    external: true,
    heroImage: sonosHero,
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];
  const logo = brandLogos[slide.logoKey];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  const Wrapper = slide.external ? "a" : Link;
  const linkProps = slide.external
    ? { href: slide.link, target: "_blank", rel: "noopener noreferrer" }
    : { to: slide.link };

  return (
    <section className="relative pt-28 pb-16 md:pt-32 md:pb-24 md:min-h-[75svh] flex items-center justify-center overflow-hidden bg-void">
      <img src={cinemaHero} alt="" className="absolute inset-0 h-full w-full object-cover md:hidden" />
      {/* Background image with crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 hidden md:block"
        >
          <img
            src={slide.heroImage}
            alt=""
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-void/40" />
      <div className="absolute inset-0 bg-void/30" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col items-center text-center md:hidden">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-platinum mb-5">Qubix · Bangalore</p>
          <h1 className="font-display text-4xl font-medium leading-[1.1] mb-5">Home cinema.<br />Extraordinary sound.<br />Designed for your home.</h1>
          <p className="font-body text-base text-platinum max-w-sm leading-relaxed mb-8">Discover home theatre and high-end audio at our 12-zone Experience Center on Museum Road, Bangalore.</p>
          <div className="flex flex-col items-center gap-4">
            <Link to="/experience-center" className="inline-flex items-center px-8 py-3.5 font-body font-medium text-sm tracking-wider bg-white text-void rounded-full">Visit the Experience Center</Link>
            <Link to="/home-theatre" className="font-body text-sm text-platinum underline underline-offset-4">Explore The Purple Room Cinema</Link>
          </div>
        </div>
        <div className="hidden md:block">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col items-center text-center"
          >
            {/* Brand logo */}
            {logo && (
              <img
                src={logo}
                alt={slide.title}
                className="h-10 md:h-14 object-contain brightness-0 invert opacity-70 mb-8"
              />
            )}

            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.05] mb-4">
              {slide.subtitle}
            </h2>

            <p className="font-body text-base md:text-lg text-platinum/70 max-w-2xl mx-auto mb-10 leading-relaxed">
              {slide.description}
            </p>

            <Wrapper
              {...(linkProps as any)}
              className="inline-flex items-center px-8 py-3.5 font-body font-medium text-sm tracking-wider bg-white text-void rounded-full hover:bg-platinum transition-colors"
            >
              Explore {slide.title}
            </Wrapper>
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 text-silver" />
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 text-silver" />
        </button>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-white" : "w-1.5 bg-white/30"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
