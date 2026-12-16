import { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  Mail,
  Menu,
  X,
  Send,
  Instagram,
  MessageCircle,
  FileText,
  Sparkles,
} from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export function RoxelLogo({ compact = false }) {
  return (
    <a href="#hero" className="flex items-center gap-3 group shrink-0">
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#DCB239] to-[#91722F] p-0.5 shadow-md transition-transform duration-300 group-hover:scale-105">
        <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#051429]">
          <svg
            viewBox="0 0 36 36"
            className="h-7 w-7 text-[#DCB239]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 27V9H19.5C23.5 9 26.5 11.4 26.5 15C26.5 17.8 24.7 19.9 21.8 20.6L27.5 27H22.2L17.1 21H11.5V27H7Z"
              fill="currentColor"
            />
            <path
              d="M11.5 13V17.4H18.8C20.7 17.4 22 16.5 22 15.2C22 13.8 20.7 13 18.8 13H11.5Z"
              fill="#051429"
            />
            <circle cx="29" cy="10" r="2.5" fill="#DCB239" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-black tracking-tight text-[#DCB239] leading-none">
          {BRAND.name}
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] font-medium text-white/70 hidden sm:block">
            {BRAND.tagline}
          </span>
        )}
      </div>
    </a>
  );
}

export default function Header({ onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header className="relative z-50 w-full pt-2.5 px-3 sm:px-6">
      {/* Top Utility Bar (Desktop) */}
      <div className="mx-auto hidden max-w-[1300px] items-center justify-between rounded-xl bg-white px-5 py-2 text-xs text-[#4A4A4A] shadow-[0_2px_12px_rgba(5,20,41,0.08)] border border-slate-100 lg:flex mb-2.5">
        {/* Right: Language Badge */}
        <div className="flex items-center gap-2 font-semibold text-[#051429]">
          <span className="inline-flex h-4 w-6 overflow-hidden rounded-[3px] border border-slate-200 flex-col">
            <span className="h-1/3 w-full bg-[#239F40]" />
            <span className="h-1/3 w-full bg-white" />
            <span className="h-1/3 w-full bg-[#DA0000]" />
          </span>
          <span>فارسی</span>
        </div>

        {/* Center: Factory Address & Phones */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="flex items-center gap-1.5 hover:text-[#DCB239] transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-[#DCB239]" />
            <span>{BRAND.factoryShortAddress}</span>
          </a>
          <span className="h-3.5 w-px bg-slate-200" />
          <div className="flex items-center gap-3">
            {BRAND.phones.map((item) => (
              <a
                key={item.raw}
                href={`tel:${item.raw}`}
                className="flex items-center gap-1 font-bold text-[#051429] hover:text-[#DCB239] transition-colors"
                dir="ltr"
              >
                <span>{item.display}</span>
                <Phone className="h-3 w-3 text-[#DCB239]" />
              </a>
            ))}
          </div>
        </div>

        {/* Left: Social / Quick Contact Icons */}
        <div className="flex items-center gap-2.5 text-slate-500">
          <a
            href="#contact"
            aria-label="تلگرام"
            className="hover:text-[#24A1DE] transition-colors"
          >
            <Send className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            aria-label="واتساپ"
            className="hover:text-[#25D366] transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            aria-label="اینستاگرام"
            className="hover:text-pink-600 transition-colors"
          >
            <Instagram className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            aria-label="ایمیل"
            className="hover:text-[#DCB239] transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Main Floating Pill Navbar */}
      <div
        className={`mx-auto max-w-[1380px] rounded-full transition-all duration-300 ${
          scrolled
            ? 'fixed top-3 left-3 right-3 z-50 header-glass-sticky h-[66px] shadow-[0_10px_30px_rgba(5,20,41,0.28)] border border-white/10'
            : 'relative bg-[#051429] h-[74px] shadow-[0_8px_24px_rgba(5,20,41,0.22)]'
        }`}
      >
        <div className="flex h-full items-center justify-between px-4 sm:px-7">
          {/* Right: Logo */}
          <RoxelLogo compact={scrolled} />

          {/* Center: Single-Page Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-3 py-2 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[#DCB239]'
                      : 'text-white/90 hover:text-[#DCB239]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 right-3 left-3 h-0.5 rounded-full bg-[#DCB239]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Left: Outlined Action Buttons (Saniya Plast Signature) */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="#services"
              onClick={() => handleNavClick('#services')}
              className="inline-flex items-center gap-1.5 rounded-lg border-2 border-white/75 px-3.5 py-1.5 text-xs font-bold text-white transition-all hover:border-[#DCB239] hover:bg-[#DCB239] hover:text-[#051429]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>چاپ و بسته‌بندی</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote('استعلام قیمت و مشاوره فروش')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-[#DCB239] px-3.5 py-1.5 text-xs font-bold text-[#DCB239] transition-all hover:bg-[#DCB239] hover:text-[#051429]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>استعلام قیمت</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => onOpenQuote('استعلام قیمت فوری')}
              className="md:hidden rounded-lg border border-[#DCB239] px-2.5 py-1.5 text-[11px] font-bold text-[#DCB239]"
            >
              استعلام قیمت
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="منو"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#DCB239] hover:text-[#DCB239] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Spacer when sticky header is fixed */}
      {scrolled && <div className="h-[74px]" />}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-3 top-[88px] z-50 rounded-2xl bg-[#051429]/95 p-5 text-white shadow-2xl backdrop-blur-xl border border-white/15 xl:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="rounded-xl bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white/90 hover:bg-[#DCB239] hover:text-[#051429] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-white/80">
            {BRAND.phones.map((item) => (
              <a
                key={item.raw}
                href={`tel:${item.raw}`}
                className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 font-bold text-[#DCB239]"
              >
                <span>تماس مستقیم</span>
                <span dir="ltr">{item.display}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
