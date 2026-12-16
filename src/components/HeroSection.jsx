import { useState, useEffect } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Factory,
  Truck,
  Coins,
  Eye,
  ArrowLeft,
  PhoneCall,
} from 'lucide-react';
import { HERO_SLIDES, VALUE_PROPS } from '../data/siteData';

const ICON_MAP = {
  factory: Factory,
  truck: Truck,
  coins: Coins,
  eye: Eye,
};

export default function HeroSection({ onOpenQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="hero" className="relative px-3 sm:px-6 pt-4 pb-10">
      <div className="mx-auto max-w-[1380px]">
        {/* Main Rounded Hero Slider */}
        <div className="relative overflow-hidden rounded-[22px] md:rounded-[30px] shadow-hero bg-[#F8F8F8] min-h-[430px] md:min-h-[500px] lg:min-h-[540px]">
          {/* Background Slide Image */}
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.titleHighlight}
                className="h-full w-full object-cover object-left"
              />
              {/* RTL White/Warm Gradient Mask so right-side Persian text is razor-sharp */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(270deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.92) 42%, rgba(255,255,255,0.45) 68%, rgba(5,20,41,0.12) 100%)',
                }}
              />
            </div>
          ))}

          {/* Slide Content (Right-aligned RTL) */}
          <div className="relative z-10 flex min-h-[430px] md:min-h-[500px] lg:min-h-[540px] items-center px-6 sm:px-12 lg:px-16 pb-20 md:pb-24 pt-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#051429]/8 border border-[#DCB239]/40 px-4 py-1.5 text-xs font-bold text-[#051429] mb-5">
                <span className="h-2 w-2 rounded-full bg-[#DCB239]" />
                {current.badge}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.3] text-[#051429]">
                <span className="block">{current.titleLine1}</span>
                <span className="mt-1 block text-[#D6B14C] drop-shadow-[0_1px_1px_rgba(5,20,41,0.08)]">
                  {current.titleHighlight}
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-8 text-[#4A4A4A] font-medium max-w-lg">
                {current.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={current.ctaHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#051429] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#0A1D33] hover:-translate-y-0.5"
                >
                  <span>{current.ctaText}</span>
                  <ArrowLeft className="h-4 w-4 text-[#DCB239]" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenQuote(current.titleHighlight)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#DCB239] bg-white/85 px-5 py-2.5 text-sm font-bold text-[#051429] backdrop-blur-sm transition-all hover:bg-[#DCB239] hover:text-[#051429]"
                >
                  <PhoneCall className="h-4 w-4 text-[#91722F]" />
                  <span>{current.secondaryCtaText}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Slider Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="اسلاید قبلی"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#051429] shadow-md backdrop-blur-sm transition-all hover:bg-[#051429] hover:text-[#DCB239]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="اسلاید بعدی"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#051429] shadow-md backdrop-blur-sm transition-all hover:bg-[#051429] hover:text-[#DCB239]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Slide Dots */}
          <div className="absolute bottom-16 md:bottom-20 left-8 z-20 flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`اسلاید ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#DCB239]'
                    : 'w-2.5 bg-[#051429]/25 hover:bg-[#051429]/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Overlapping 4-Column Value Proposition Bar */}
        <div className="relative z-20 mx-auto -mt-12 md:-mt-16 max-w-[1260px] px-2 sm:px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-slate-100 rounded-2xl bg-white p-4 sm:p-5 shadow-feature-bar border border-slate-100">
            {VALUE_PROPS.map((item) => {
              const Icon = ICON_MAP[item.icon] || Factory;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 px-4 py-3 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCB239]/12 text-[#DCB239] border border-[#DCB239]/30">
                    <Icon className="h-6 w-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#051429]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
