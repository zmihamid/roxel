import {
  CheckCircle2,
  ArrowLeft,
  BookOpen,
  Clock,
  Sparkles,
  FileText,
  Eye,
} from 'lucide-react';
import {
  BRAND,
  PRODUCT_CATEGORIES,
  PRINTING_SERVICES,
  PACKAGING_SERVICES,
  PRODUCT_SHOWCASE_TABS,
  PRODUCTS,
  MAGAZINE_POSTS,
} from '../data/siteData';

export function ProductCategories({ onSelectCategory }) {
  const handleCategoryCardClick = (filterKey) => {
    onSelectCategory(filterKey);
    const el = document.getElementById('showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="categories" className="px-3 sm:px-6 py-12 md:py-14">
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold text-[#DCB239] tracking-wide">
              سبد کامل محصولات پلیمری
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black text-[#051429]">
              تولیدات {BRAND.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => handleCategoryCardClick('all')}
            className="inline-flex cursor-pointer items-center gap-2 self-start sm:self-auto rounded-full border-2 border-[#051429]/15 px-5 py-2 text-xs font-extrabold text-[#051429] transition-all hover:border-[#DCB239] hover:bg-[#051429] hover:text-[#DCB239]"
          >
            <span>مشاهده همه محصولات</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryCardClick(cat.filterKey)}
              className="group flex cursor-pointer flex-col items-center text-center focus:outline-none"
            >
              {/* Gold Circular Backdrop with Floating Product Photo */}
              <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center">
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[#DCB239] via-[#D6B14C] to-[#B68E28] shadow-[0_10px_25px_rgba(220,178,57,0.35)] transition-transform duration-300 group-hover:scale-105" />
                <div className="relative z-10 h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-4 border-white bg-white shadow-md transition-transform duration-300 group-hover:-translate-y-1.5">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className={`h-full w-full ${cat.imageClass || 'object-cover'}`}
                  />
                </div>
              </div>

              {/* White Pill Label Button */}
              <span className="-mt-3 relative z-20 inline-flex items-center justify-center rounded-full border border-[#051429]/15 bg-white px-5 py-2 text-xs sm:text-sm font-extrabold text-[#051429] shadow-[0_4px_14px_rgba(5,20,41,0.1)] transition-all duration-300 group-hover:border-[#DCB239] group-hover:bg-[#051429] group-hover:text-[#DCB239]">
                {cat.title}
              </span>
              <span className="mt-1.5 text-[11px] font-medium text-slate-400">
                {cat.en}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductShowcase({
  activeCategory,
  onSelectCategory,
  onOpenQuote,
  onOpenGallery,
}) {
  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryKey === activeCategory);

  return (
    <section id="showcase" className="px-3 sm:px-6 py-12 md:py-14">
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <div>
            <span className="text-xs font-extrabold text-[#DCB239]">
              کاتالوگ آنلاین بدون واسطه
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black text-[#051429]">
              محصولات منتخب {BRAND.name}
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {PRODUCT_SHOWCASE_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onSelectCategory(tab.key)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
                    active
                      ? 'bg-[#051429] text-[#DCB239] shadow-md'
                      : 'bg-slate-100 text-[#4A4A4A] hover:bg-[#DCB239]/20 hover:text-[#051429]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(5,20,41,0.12)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white border-b border-slate-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${product.imageClass || 'object-cover'}`}
                />
                {/* Subtle Brand Watermark Badge (matching Saniya Plast product cards) */}
                <span className="absolute bottom-2.5 right-2.5 rounded-md bg-[#051429]/75 px-2 py-0.5 text-[10px] font-bold text-[#DCB239] backdrop-blur-sm">
                  {BRAND.name}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <span className="text-[11px] font-semibold text-slate-400">
                  {product.categoryLabel}
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-[#D6B14C] leading-6 group-hover:text-[#051429] transition-colors">
                  {product.title}
                </h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed flex-1">
                  {product.specs}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenQuote(product.title)}
                  className="mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#051429]/15 bg-slate-50 py-2.5 text-xs font-extrabold text-[#051429] transition-all hover:border-[#051429] hover:bg-[#051429] hover:text-[#DCB239]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>استعلام قیمت و سفارش</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenGallery(product)}
                  className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#051429]/15 bg-slate-50 py-2.5 text-xs font-extrabold text-[#051429] transition-all hover:border-[#051429] hover:bg-[#051429] hover:text-[#DCB239]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>مشاهده محصول و کد</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CatalogAndServices({
  onOpenQuote,
  onOpenArticle,
}) {
  return (
    <>

      {/* Section: Printing & Flexible Packaging Capabilities (2-Column Banners + Lists) */}
      <section
        id="services"
        className="px-3 sm:px-6 py-14 bg-slate-50/80 border-y border-slate-100"
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCB239]/15 px-3.5 py-1 text-xs font-extrabold text-[#91722F]">
              <Sparkles className="h-3.5 w-3.5" />
              خدمات تخصصی چاپ و تولید
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-black text-[#051429]">
              طراحی، چاپ و تولید بسته‌بندی‌های انعطاف‌پذیر
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Column 1: Printing Services */}
            <div className="rounded-[24px] bg-white p-5 sm:p-6 shadow-[0_8px_28px_rgba(5,20,41,0.07)] border border-slate-100">
              <div className="relative h-52 sm:h-60 overflow-hidden rounded-2xl shadow-md">
                <img
                  src="/images/service-printing.jpg"
                  alt="طراحی و چاپ انواع بسته‌بندی"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051429]/90 via-[#051429]/35 to-transparent" />
                <div className="absolute bottom-4 right-5 left-5 text-white">
                  <span className="text-[11px] font-bold text-[#DCB239]">
                    چاپ فلکسو و هلیوگراور با تفکیک رنگ دقیق
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-black">
                    طراحی و چاپ انواع بسته‌بندی‌های انعطاف‌پذیر
                  </h3>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PRINTING_SERVICES.map((srv) => (
                  <button
                    key={srv}
                    type="button"
                    onClick={() => onOpenQuote(srv)}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-right text-xs sm:text-[13px] font-bold text-[#051429] transition-all hover:border-[#DCB239] hover:bg-[#DCB239]/10"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DCB239]" />
                      <span>{srv}</span>
                    </span>
                    <ArrowLeft className="h-3.5 w-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Packaging Manufacturing */}
            <div className="rounded-[24px] bg-white p-5 sm:p-6 shadow-[0_8px_28px_rgba(5,20,41,0.07)] border border-slate-100">
              <div className="relative h-52 sm:h-60 overflow-hidden rounded-2xl shadow-md">
                <img
                  src="/images/service-packaging.jpg"
                  alt="تولید انواع بسته‌بندی‌های انعطاف‌پذیر"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051429]/90 via-[#051429]/35 to-transparent" />
                <div className="absolute bottom-4 right-5 left-5 text-white">
                  <span className="text-[11px] font-bold text-[#DCB239]">
                    سفارشی‌سازی ابعاد، ضخامت و ساختار لمینت
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-black">
                    تولید انواع بسته‌بندی برای صنایع مختلف
                  </h3>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PACKAGING_SERVICES.map((srv) => (
                  <button
                    key={srv}
                    type="button"
                    onClick={() => onOpenQuote(srv)}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-right text-xs sm:text-[13px] font-bold text-[#051429] transition-all hover:border-[#DCB239] hover:bg-[#DCB239]/10"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DCB239]" />
                      <span>{srv}</span>
                    </span>
                    <ArrowLeft className="h-3.5 w-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Magazine / Specialized Guides */}
      <section id="magazine" className="px-3 sm:px-6 pt-14 pb-20">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex items-center justify-center gap-4 mb-10">
            <span className="h-px flex-1 max-w-[260px] bg-gradient-to-l from-slate-300 to-transparent" />
            <h2 className="text-xl sm:text-2xl font-black text-[#051429] text-center">
              مجله تخصصی {BRAND.name}
            </h2>
            <span className="h-px flex-1 max-w-[260px] bg-gradient-to-r from-slate-300 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MAGAZINE_POSTS.map((post) => (
              <article
                key={post.id}
                onClick={() => onOpenArticle(post)}
                className="group relative cursor-pointer overflow-hidden rounded-[22px] bg-[#051429] shadow-[0_10px_28px_rgba(5,20,41,0.14)] min-h-[340px] flex flex-col justify-end"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051429]/95 via-[#051429]/40 to-[#051429]/15" />

                {/* Top Meta Pill */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                  <span className="rounded-full bg-[#DCB239] px-3 py-1 text-[11px] font-extrabold text-[#051429]">
                    {post.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#051429]/70 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                    <Clock className="h-3 w-3 text-[#DCB239]" />
                    {post.readTime}
                  </span>
                </div>

                {/* Frosted Dark Glass Title Bar (matching Saniya Plast .bluretonm) */}
                <div className="relative z-10 m-3.5 rounded-2xl bg-[#051429]/65 p-5 text-white backdrop-blur-md border border-white/15 transition-all duration-300 group-hover:bg-[#051429]/80">
                  <h3 className="text-sm sm:text-base font-extrabold leading-7 text-white group-hover:text-[#DCB239] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-white/75 leading-6">
                    {post.excerpt}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#DCB239]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>مطالعه سریع مقاله</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
