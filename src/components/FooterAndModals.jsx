import { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  Mail,
  Send,
  Instagram,
  MessageCircle,
  Globe,
  Factory,
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowUp,
  X,
  Check,
  Building2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { BRAND, NAV_LINKS, PRODUCT_CATEGORIES, TRUST_BADGES } from '../data/siteData';
import { RoxelLogo } from './Header';

const BADGE_ICONS = {
  factory: Factory,
  shield: ShieldCheck,
  award: Award,
  check: CheckCircle2,
};

export function Footer({ onOpenQuote, onSelectCategory }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpToCategory = (filterKey) => {
    onSelectCategory(filterKey);
    const el = document.getElementById('showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="contact" className="relative mt-16">
      {/* Overlapping Gold-to-Navy Sales CTA Card */}
      <div className="relative z-20 mx-auto max-w-[1260px] px-3 sm:px-6 -mb-24">
        <div className="relative overflow-hidden rounded-[24px] cta-gold-navy p-7 sm:p-10 lg:p-12 text-white shadow-cta-card border border-white/15">
          {/* Decorative Golden Globe Graphic on the Left */}
          <div className="pointer-events-none absolute -left-16 -bottom-16 opacity-15 hidden md:block">
            <Globe className="h-72 w-72 text-[#DCB239] stroke-[0.75]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#DCB239]/20 border border-[#DCB239]/40 px-3.5 py-1 text-xs font-extrabold text-[#DCB239] mb-3">
                پاسخ‌گویی سریع کارشناسان فروش
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                مشاوره فروش و استعلام قیمت
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-7 max-w-xl">
                {BRAND.name}، مقصدِ مطمئنِ تولید و چاپ محصولات پلاستیکی و بسته‌بندی. برای دریافت قیمت روز مواد اولیه و مشاوره اختصاصی با ما در تماس باشید.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm text-white/85">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#DCB239] shrink-0" />
                  <span>دفتر مرکزی: تهرانپارس، مجتمع کهربا</span>
                </div>
                <div className="flex items-center gap-2">
                  <Factory className="h-4 w-4 text-[#DCB239] shrink-0" />
                  <span>کارخانه: باقرشهر، مجتمع صنعتی فاخر</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote('درخواست مشاوره فروش و استعلام قیمت')}
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-black text-[#051429] shadow-xl transition-all hover:bg-[#DCB239] hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                <span>ثبت درخواست استعلام قیمت</span>
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
                {BRAND.phones.map((item) => (
                  <a
                    key={item.raw}
                    href={`tel:${item.raw}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-extrabold text-white backdrop-blur-sm transition-all hover:border-[#DCB239] hover:text-[#DCB239]"
                    dir="ltr"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#DCB239]" />
                    <span>{item.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dark Navy Footer Body */}
      <div className="relative overflow-hidden bg-[#051429] pt-36 pb-10 text-white">
        {/* Subtle Decorative Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(#DCB239 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6">
          {/* 3-Column Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            {/* Column 1: Brand Info */}
            <div className="lg:col-span-5">
              <RoxelLogo />
              <p className="mt-5 text-sm leading-8 text-white/75">
                {BRAND.introParagraph}
              </p>

              <div className="mt-5 space-y-2.5 text-xs sm:text-sm text-white/80">
                <div className="flex flex-wrap items-center gap-3">
                  {BRAND.phones.map((item) => (
                    <a
                      key={item.raw}
                      href={`tel:${item.raw}`}
                      className="inline-flex items-center gap-1.5 font-bold text-[#DCB239] hover:text-white transition-colors"
                      dir="ltr"
                    >
                      <span>{item.display}</span>
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#DCB239] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#DCB239]" />
                  <span dir="ltr">{BRAND.email}</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#DCB239] shrink-0 mt-1" />
                  <span>{BRAND.hqAddress}</span>
                </div>
              </div>

              {/* Circular Outlined Social Icons */}
              <div className="mt-6 flex items-center gap-2.5">
                {[
                  { label: 'اینستاگرام', Icon: Instagram, href: '#contact' },
                  { label: 'تلگرام', Icon: Send, href: '#contact' },
                  { label: 'واتساپ', Icon: MessageCircle, href: '#contact' },
                  { label: 'ایمیل', Icon: Mail, href: `mailto:${BRAND.email}` },
                  { label: 'تماس', Icon: Phone, href: `tel:${BRAND.hqPhoneRaw}` },
                ].map(({ label, Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all hover:border-[#DCB239] hover:bg-[#DCB239] hover:text-[#051429]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Product Categories */}
            <div className="lg:col-span-4">
              <h3 className="text-base font-black text-[#DCB239] mb-4">
                دسته‌بندی تولیدات
              </h3>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-white/75">
                {PRODUCT_CATEGORIES.slice(0, 8).map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => jumpToCategory(cat.filterKey)}
                      className="cursor-pointer hover:text-[#DCB239] transition-colors"
                    >
                      {cat.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick Section Links */}
            <div className="lg:col-span-3">
              <h3 className="text-base font-black text-[#DCB239] mb-4">
                دسترسی سریع
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#DCB239] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Trust Badges Frosted Strip */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TRUST_BADGES.map((badge) => {
                const Icon = BADGE_ICONS[badge.icon] || ShieldCheck;
                return (
                  <div key={badge.title} className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCB239]/15 text-[#DCB239] border border-[#DCB239]/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-white">
                        {badge.title}
                      </div>
                      <div className="mt-0.5 text-xs text-white/60">
                        {badge.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 sm:pl-14 text-xs text-white/65">
            <span>
              © {BRAND.copyrightYear} {BRAND.name} ({BRAND.englishName})
            </span>
            <span className="hidden sm:block h-px flex-1 mx-6 bg-white/10" />
            <span>تمامی حقوق محفوظ است.</span>
          </div>
        </div>
      </div>

      {/* Floating Go-to-Top Button (Bottom-Left matching Saniya Plast) */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="بازگشت به بالا"
          className="fixed bottom-5 left-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#DCB239] bg-[#051429]/90 text-[#DCB239] shadow-xl backdrop-blur-sm transition-all hover:bg-[#DCB239] hover:text-[#051429]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </footer>
  );
}

export function QuoteModal({ subject, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!subject) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#051429]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-5 left-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-[#051429] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
              <Check className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-black text-[#051429]">
              درخواست شما با موفقیت ثبت شد
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-7">
              کارشناسان فروش {BRAND.name} در کمتر از ۲ ساعت کاری با شماره{' '}
              <span className="font-bold text-[#051429]" dir="ltr">
                {phone}
              </span>{' '}
              تماس خواهند گرفت.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 cursor-pointer rounded-xl bg-[#051429] px-7 py-2.5 text-sm font-bold text-[#DCB239]"
            >
              بازگشت به صفحه
            </button>
          </div>
        ) : (
          <>
            <span className="inline-block rounded-full bg-[#DCB239]/15 px-3 py-1 text-xs font-extrabold text-[#91722F]">
              استعلام مستقیم از کارخانه
            </span>
            <h3 className="mt-2 text-xl font-black text-[#051429]">
              درخواست مشاوره و قیمت
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              موضوع انتخاب‌شده: <strong className="text-[#051429]">{subject}</strong>
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#051429] mb-1.5">
                  نام و نام خانوادگی / نام شرکت
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً: علی محمدی - صنایع غذایی ..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#051429] focus:border-[#DCB239] focus:outline-none focus:ring-2 focus:ring-[#DCB239]/25"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#051429] mb-1.5">
                  شماره تماس (همراه یا ثابت)
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="شماره تماس خود را وارد کنید"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-left text-[#051429] focus:border-[#DCB239] focus:outline-none focus:ring-2 focus:ring-[#DCB239]/25"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#051429] mb-1.5">
                  توضیحات سفارش (ابعاد، تیراژ یا نوع چاپ)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مشخصات تقریبی سفارش خود را وارد کنید..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#051429] focus:border-[#DCB239] focus:outline-none focus:ring-2 focus:ring-[#DCB239]/25"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-[#051429] py-3 text-sm font-extrabold text-[#DCB239] shadow-lg transition-all hover:bg-[#0A1D33]"
              >
                ارسال درخواست استعلام قیمت
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function ArticleModal({ article, onClose, onOpenQuote }) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#051429]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051429]/90 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="absolute top-4 left-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#051429]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 right-6 left-6 text-white">
            <span className="rounded-full bg-[#DCB239] px-3 py-0.5 text-[11px] font-extrabold text-[#051429]">
              {article.tag}
            </span>
            <h3 className="mt-2 text-lg sm:text-xl font-black leading-8">
              {article.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-4 text-sm leading-8 text-[#4A4A4A]">
          <p>{article.excerpt}</p>
          <p>
            انتخاب صحیح جنس فیلم پلیمری، ضخامت مناسب (میکرون) و روش چاپ متناسب با تیراژ تولید، تأثیر مستقیمی بر کاهش هزینه‌های بسته‌بندی و افزایش جذابیت محصول شما در قفسه فروشگاه دارد. در {BRAND.name} پیش از شروع تولید انبوه، کارشناسان فنی ما مشخصات دقیق فیلم، نوع دوخت و مقاومت کششی را با توجه به محصول شما پیشنهاد می‌دهند.
          </p>
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-slate-400">
              نیاز به مشاوره تخصصی در این زمینه دارید؟
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuote(`مشاوره درباره: ${article.title}`);
              }}
              className="cursor-pointer rounded-xl bg-[#051429] px-5 py-2.5 text-xs font-extrabold text-[#DCB239]"
            >
              گفتگو با کارشناس فنی
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductGalleryModal({ product, onClose, onOpenQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides =
    product?.gallery?.length > 0
      ? product.gallery
      : product
        ? [{ code: null, src: product.image }]
        : [];

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, slides.length, onClose]);

  if (!product || slides.length === 0) return null;

  const current = slides[activeIndex];
  const hasMultiple = slides.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#051429]/75 p-3 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold text-slate-400">
              {product.categoryLabel}
            </span>
            <h3 className="mt-0.5 text-base sm:text-lg font-black text-[#051429] leading-7">
              {product.title}
            </h3>
            {current.code && (
              <p className="mt-1 text-xs font-bold text-[#91722F]">
                کد محصول:{' '}
                <span className="font-black text-[#051429]" dir="ltr">
                  {current.code}
                </span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-[#051429] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative bg-slate-50">
          <div className="flex aspect-[4/3] sm:aspect-[16/11] items-center justify-center p-4 sm:p-6">
            <img
              src={current.src}
              alt={
                current.code
                  ? `${product.title} — کد ${current.code}`
                  : product.title
              }
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="اسلاید قبلی"
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#051429] shadow-md transition-all hover:bg-[#051429] hover:text-[#DCB239]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="اسلاید بعدی"
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#051429] shadow-md transition-all hover:bg-[#051429] hover:text-[#DCB239]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-100 px-4 py-3 no-scrollbar">
            {slides.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={`${slide.code || 'img'}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                    active
                      ? 'border-[#DCB239] shadow-md'
                      : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={slide.code || product.title}
                    className="h-full w-full object-cover"
                  />
                  {slide.code && (
                    <span className="absolute inset-x-0 bottom-0 bg-[#051429]/75 py-0.5 text-center text-[9px] font-bold text-white">
                      {slide.code}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
          <p className="text-center sm:text-right text-xs text-slate-500">
            {hasMultiple
              ? `${activeIndex + 1} از ${slides.length} تصویر`
              : 'تصویر محصول'}
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote(product.title);
            }}
            className="cursor-pointer rounded-xl bg-[#051429] px-5 py-2.5 text-xs font-extrabold text-[#DCB239] transition-colors hover:bg-[#0A1D33]"
          >
            استعلام قیمت این محصول
          </button>
        </div>
      </div>
    </div>
  );
}
