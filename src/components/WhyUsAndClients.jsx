import {
  Award,
  Layers,
  Clock,
  ShieldCheck,
  MapPin,
  Phone,
  Building2,
  Factory,
  ArrowLeft,
} from 'lucide-react';
import { BRAND, WHY_US_STATS, CLIENTS } from '../data/siteData';

const STAT_ICONS = {
  award: Award,
  layers: Layers,
  clock: Clock,
};

export default function WhyUsAndClients({ onOpenQuote }) {
  return (
    <>
      {/* Section: Why Roxel Plast + Factory Showcase */}
      <section id="why-us" className="px-3 sm:px-6 py-10 md:py-14">
        <div className="mx-auto max-w-[1380px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Right Column: Deep Navy Card with 3 Overlapping White Stat Cards */}
            <div className="lg:col-span-7 relative flex flex-col justify-between rounded-[26px] bg-[#051429] p-7 sm:p-10 pb-10 lg:pb-36 text-white shadow-[0_14px_34px_rgba(5,20,41,0.22)]">
              {/* Subtle gold corner glow */}
              <div className="pointer-events-none absolute top-0 left-0 h-44 w-44 rounded-full bg-[#DCB239]/10 blur-3xl" />

              <div className="relative z-10">
                <div className="inline-flex flex-col">
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    چرا {BRAND.name}؟
                  </h2>
                  <span className="mt-2.5 h-1 w-24 rounded-full bg-[#DCB239]" />
                </div>

                <p className="mt-6 text-sm sm:text-[15px] leading-8 text-white/80 font-normal">
                  بیش از ۳ دهه تجربه تخصصی، کیفیت ممتاز تولید و چاپ، و تعهد بی‌قیدوشرط در تحویل به‌موقع بار، سه اصل اساسی ما در تولید بهترین محصولات پلی‌اتیلن و بسته‌بندی‌های انعطاف‌پذیر است.
                </p>

                <p className="mt-4 text-sm sm:text-[15px] leading-8 text-white/70 font-normal">
                  در کارخانه {BRAND.name} تمامی مراحل از گرانول‌سازی و اکستروژن فیلم تا چاپ فلکسو و هلیوگراور، لمینت و دوخت، تحت نظارت واحد کنترل کیفیت (QC) و مطابق استاندارد ISO 9001 انجام می‌شود تا محصول نهایی با بهترین قیمت مستقیم کارخانه به دست شما برسد.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('درخواست مشاوره تولید اختصاصی')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#DCB239] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#051429] transition-all hover:bg-[#e5c152]"
                  >
                    <span>دریافت مشاوره تخصصی</span>
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <a
                    href="#categories"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:border-[#DCB239] hover:text-[#DCB239]"
                  >
                    <span>مشاهده خطوط تولید</span>
                  </a>
                </div>
              </div>

              {/* 3 Overlapping White Stat Sub-cards */}
              <div className="relative z-20 mt-8 lg:mt-0 lg:absolute lg:-bottom-10 lg:inset-x-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {WHY_US_STATS.map((stat) => {
                  const Icon = STAT_ICONS[stat.icon] || Award;
                  return (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center justify-center rounded-[24px] bg-white px-4 py-5 text-center shadow-feature-bar border border-slate-100 transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCB239]/15 text-[#DCB239] mb-2.5">
                        <Icon className="h-6 w-6 stroke-[1.8]" />
                      </div>
                      <span className="text-xl sm:text-2xl font-black text-[#051429]">
                        {stat.value}
                      </span>
                      <span className="mt-1 text-xs font-semibold text-slate-500">
                        {stat.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Left Column: Factory Production Showcase / Video Card */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-[26px] bg-[#0A1D33] shadow-[0_14px_34px_rgba(5,20,41,0.18)] min-h-[340px] lg:min-h-[430px] group">
              <img
                src="/images/factory-line.jpg"
                alt="خط تولید کارخانه راکسل پلاست"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051429]/90 via-[#051429]/35 to-[#051429]/25" />

              {/* Top Badge */}
              <div className="absolute top-5 right-5 flex items-center gap-2 rounded-full bg-[#051429]/80 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md border border-white/15">
                <ShieldCheck className="h-4 w-4 text-[#DCB239]" />
                <span>استاندارد کیفی ISO 9001</span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-5 inset-x-5 rounded-2xl bg-[#051429]/70 p-4 backdrop-blur-md border border-white/15 text-white">
                <div className="text-sm font-extrabold text-[#DCB239]">
                  معرفی خطوط تولید و چاپ {BRAND.name}
                </div>
                <p className="mt-1 text-xs text-white/80 leading-relaxed">
                  آشنایی با دستگاه‌های اکسترودر چندلایه، چاپ فلکسو و هلیوگراور و واحد کنترل کیفیت
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Clients Logo Carousel */}
      <section id="clients" className="px-3 sm:px-6 pt-12 lg:pt-20 pb-12">
        <div className="mx-auto max-w-[1380px]">
          {/* Section Title with Hairline Dividers */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="h-px flex-1 max-w-[260px] bg-gradient-to-l from-slate-300 to-transparent" />
            <h2 className="text-xl sm:text-2xl font-black text-[#051429] text-center">
              برخی از مشتریان ما
            </h2>
            <span className="h-px flex-1 max-w-[260px] bg-gradient-to-r from-slate-300 to-transparent" />
          </div>

          {/* Elevated White Marquee Card */}
          <div className="overflow-hidden rounded-[20px] bg-white py-6 px-4 shadow-client-card border border-slate-100">
            <div className="animate-marquee-rtl flex items-center gap-5">
              {[...CLIENTS, ...CLIENTS].map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="flex shrink-0 items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-5 py-3.5 transition-all hover:border-[#DCB239]/60 hover:bg-[#DCB239]/5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#051429] text-xs font-black text-[#DCB239]">
                    {client.name.slice(0, 2)}
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-extrabold text-[#051429] whitespace-nowrap">
                      {client.name}
                    </div>
                    <div className="text-[11px] font-medium text-slate-400">
                      {client.tag}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Dual Full-Bleed Location & Pre/After-Sales Split */}
      <section className="w-full py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full overflow-hidden">
          {/* Right Half: Gold HQ / Pre-Sales Card */}
          <div className="relative min-h-[360px] flex items-center justify-center p-6 sm:p-10 lg:p-14 overflow-hidden">
            <img
              src="/images/office-hq.jpg"
              alt="دفتر مرکزی راکسل پلاست"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#DCB239]/88 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#DCB239]/80 via-[#C89F2B]/75 to-[#91722F]/85" />

            <div className="relative z-10 w-full max-w-lg rounded-2xl glass-location-card p-6 sm:p-8 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white/85 block">
                    مشاوره پیش از خرید و ثبت سفارش
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    دفتر مرکزی {BRAND.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm text-white/95 my-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 mt-1 text-[#051429]" />
                  <span>{BRAND.hqAddress}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`tel:${BRAND.hqPhoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-extrabold hover:underline"
                    dir="ltr"
                  >
                    <span>{BRAND.hqPhone}</span>
                    <Phone className="h-4 w-4 text-[#051429]" />
                  </a>
                  <span className="text-white/50">|</span>
                  <a
                    href={`tel:${BRAND.mobile1Raw}`}
                    className="inline-flex items-center gap-1.5 font-bold hover:underline"
                    dir="ltr"
                  >
                    <span>{BRAND.mobile1}</span>
                  </a>
                  <span className="text-white/50">|</span>
                  <a
                    href={`tel:${BRAND.mobile2Raw}`}
                    className="inline-flex items-center gap-1.5 font-bold hover:underline"
                    dir="ltr"
                  >
                    <span>{BRAND.mobile2}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote('مشاوره پیش از خرید و دریافت قیمت')}
                className="w-full sm:w-auto inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#051429] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#0A1D33] hover:-translate-y-0.5"
              >
                <span>دریافت قیمت و مشاوره رایگان</span>
                <ArrowLeft className="h-4 w-4 text-[#DCB239]" />
              </button>
            </div>
          </div>

          {/* Left Half: Deep Navy Factory / After-Sales Card */}
          <div className="relative min-h-[360px] flex items-center justify-center p-6 sm:p-10 lg:p-14 overflow-hidden">
            <img
              src="/images/factory-line.jpg"
              alt="کارخانه راکسل پلاست"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0A1D33]/88" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#051429]/95 via-[#0A1D33]/80 to-[#0A1D33]/75" />

            <div className="relative z-10 w-full max-w-lg rounded-2xl glass-location-card p-6 sm:p-8 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCB239]/20 text-[#DCB239]">
                  <Factory className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#DCB239] block">
                    پشتیبانی پس از فروش و پیگیری سفارش
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    کارخانه تولید و چاپ
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm text-white/90 my-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 mt-1 text-[#DCB239]" />
                  <span>{BRAND.factoryAddress}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`tel:${BRAND.hqPhoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-extrabold hover:text-[#DCB239] transition-colors"
                    dir="ltr"
                  >
                    <span>{BRAND.hqPhone}</span>
                    <Phone className="h-4 w-4 text-[#DCB239]" />
                  </a>
                  <span className="text-white/40">|</span>
                  <a
                    href={`tel:${BRAND.mobile1Raw}`}
                    className="inline-flex items-center gap-1.5 font-bold hover:text-[#DCB239] transition-colors"
                    dir="ltr"
                  >
                    <span>{BRAND.mobile1}</span>
                  </a>
                  <span className="text-white/40">|</span>
                  <a
                    href={`tel:${BRAND.mobile2Raw}`}
                    className="inline-flex items-center gap-1.5 font-bold hover:text-[#DCB239] transition-colors"
                    dir="ltr"
                  >
                    <span>{BRAND.mobile2}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote('پشتیبانی پس از فروش و پیگیری سفارش')}
                className="w-full sm:w-auto inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#DCB239] bg-transparent px-6 py-2.5 text-sm font-bold text-[#DCB239] transition-all hover:bg-[#DCB239] hover:text-[#051429]"
              >
                <span>ارتباط با واحد پشتیبانی و فروش</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
