// تمام محتوای متنی، شماره تماس‌ها، محصولات و دسته‌بندی‌های سایت «راکسل پلاست»
// در این فایل متمرکز شده است تا به سادگی قابل ویرایش باشد.

export const BRAND = {
  name: 'راکسل پلاست',
  englishName: 'ROXEL PLAST',
  tagline: 'تولیدکننده انواع محصولات پلی‌اتیلن و بسته‌بندی انعطاف‌پذیر',
  copyrightYear: '۱۴۰۵',
  email: 'info@roxelplast.com',
  hqPhone: '۰۲۱-۹۱۰۱۵۴۰۴',
  hqPhoneRaw: '+982191015404',
  mobile1: '۰۹۱۸-۴۹۲-۴۱۹۶',
  mobile1Raw: '+989184924196',
  mobile2: '۰۹۰۵-۶۴۹-۱۱۷۰',
  mobile2Raw: '+989056491170',
  phones: [
    { display: '۰۲۱-۹۱۰۱۵۴۰۴', raw: '+982191015404' },
    { display: '۰۹۱۸-۴۹۲-۴۱۹۶', raw: '+989184924196' },
    { display: '۰۹۰۵-۶۴۹-۱۱۷۰', raw: '+989056491170' },
  ],
  hqAddress: 'تهران، تهرانپارس، مجتمع اداری سیلور، طبقه ۴، واحد ۴۰۵',
  factoryAddress: 'تهران، باقرشهر، مجتمع صنعتی فرخی، خیابان کیش، پلاک ۹',
  factoryShortAddress: 'کارخانه: مجتمع صنعتی فرخی، خیابان کیش، پلاک ۹',
  introParagraph:
    'گروه صنعتی راکسل پلاست با تکیه بر ماشین‌آلات روز اروپا و سه دهه تجربه تخصصی در تولید و چاپ انواع لفاف‌ها و فیلم‌های پلی‌اتیلن، همراه مطمئن صنایع غذایی، دارویی، بهداشتی و فروشگاهی کشور در ارائه بسته‌بندی‌های باکیفیت و اقتصادی است.',
};

export const NAV_LINKS = [
  { label: 'خانه', href: '#hero' },
  { label: 'تولیدات', href: '#categories' },
  { label: 'چرا راکسل', href: '#why-us' },
  { label: 'مشتریان', href: '#clients' },
  { label: 'چاپ و بسته‌بندی', href: '#services' },
  { label: 'محصولات منتخب', href: '#showcase' },
  { label: 'مجله تخصصی', href: '#magazine' },
  { label: 'ارتباط با ما', href: '#contact' },
];

export const HERO_SLIDES = [
  {
    id: 'bags',
    badge: 'تولید مستقیم از کارخانه راکسل پلاست',
    titleLine1: 'تولید تخصصی انواع',
    titleHighlight: 'کیسه دسته دار و فروشگاهی',
    subtitle:
      'تولید انواع کیسه‌های دسته رکابی، دسته موزی (تقویت و ساده) و دسته بنددار (زنبیلی) با چاپ تمام‌رنگی و کیفیت ممتاز',
    ctaText: 'مشاهده دسته‌بندی محصولات',
    ctaHref: '#categories',
    secondaryCtaText: 'استعلام قیمت فوری',
    image: '/images/hero-bags.jpg',
    visualTheme: 'bags',
  },
  {
    id: 'stretch',
    badge: 'ظرفیت تولید ۶۰ تن در ماه',
    titleLine1: 'تولید و عرضه انواع',
    titleHighlight: 'استرچ و شیرینگ صنعتی',
    subtitle:
      'تولید رول‌های استرچ پالت‌بند، استرچ غذایی و فیلم‌های شیرینگ حرارتی PVC و POF با کشسانی و شفافیت بی‌نظیر',
    ctaText: 'بررسی محصولات صنعتی',
    ctaHref: '#showcase',
    secondaryCtaText: 'مشاوره رایگان فروش',
    image: '/images/factory-line.jpg',
    visualTheme: 'stretch',
  },
  {
    id: 'pouch',
    badge: 'چاپ فلکسو و هلیو تا ۸ رنگ',
    titleLine1: 'طراحی و تولید انواع',
    titleHighlight: 'پاکت و لفاف بسته‌بندی',
    subtitle:
      'انواع پاکت ایستاده زیپ‌دار، پاکت پنجره‌دار، سلفون و لفاف‌های چندلایه مخصوص قهوه، خشکبار، حبوبات و صنایع غذایی',
    ctaText: 'خدمات چاپ و بسته‌بندی',
    ctaHref: '#services',
    secondaryCtaText: 'درخواست نمونه کار',
    image: '/images/service-packaging.jpg',
    visualTheme: 'pouch',
  },
];

export const VALUE_PROPS = [
  {
    id: 'manufacturer',
    title: 'تولید کننده مستقیم',
    subtitle: 'خرید بی‌واسطه از خط تولید کارخانه',
    icon: 'factory',
  },
  {
    id: 'delivery',
    title: 'تعهد در تحویل بار',
    subtitle: 'پایبند به زمان‌بندی و موعد تعیین شده',
    icon: 'truck',
  },
  {
    id: 'pricing',
    title: 'قیمت رقابتی',
    subtitle: 'بالاترین کیفیت مواد اولیه با قیمت اقتصادی',
    icon: 'coins',
  },
  {
    id: 'tour',
    title: 'بازدید از خط تولید',
    subtitle: 'امکان بازدید حضوری مشتریان از کارخانه',
    icon: 'eye',
  },
];

export const WHY_US_STATS = [
  { value: '۳۰ سال', label: 'تجربه و سابقه تولید', icon: 'award' },
  { value: '۶۰ تن', label: 'ظرفیت تولید ماهانه', icon: 'layers' },
  { value: '۲۵ روز', label: 'حداکثر زمان تحویل بار', icon: 'clock' },
];

export const CLIENTS = [
  { name: 'لبنیات دامداران', tag: 'صنایع لبنی' },
  { name: 'صنایع غذایی بیژن', tag: 'مواد غذایی' },
  { name: 'بستنی دومینو', tag: 'صنایع لبنی' },
  { name: 'لبنیات هراز', tag: 'صنایع لبنی' },
  { name: 'گروه غذایی میهن', tag: 'صنایع غذایی' },
  { name: 'پگاه ایران', tag: 'صنایع لبنی' },
  { name: 'چای و قهوه نمنو', tag: 'نوشیدنی' },
  { name: 'خشکبار طلایی پارس', tag: 'خشکبار' },
  { name: 'شیرینی و شکلات زرین', tag: 'قنادی' },
  { name: 'بهداشتی و شوینده آوا', tag: 'بهداشتی' },
  { name: 'صنایع دارویی رازی', tag: 'دارویی' },
  { name: 'حبوبات سبزینه', tag: 'مواد غذایی' },
];

export const PRODUCT_CATEGORIES = [
  { id: 'nylon', title: 'نایلون', en: 'LDPE Nylon', filterKey: 'nylon', image: '/images/product-nylon.jpg' },
  { id: 'nylex', title: 'نایلکس', en: 'HDPE Nylex', filterKey: 'nylon', image: '/images/hero-bags.jpg' },
  { id: 'cellophane', title: 'سلفون', en: 'OPP / CPP', filterKey: 'food', image: '/images/service-packaging.jpg' },
  { id: 'shrink', title: 'شیرینگ', en: 'Shrink Film', filterKey: 'shrink', image: '/images/factory-line.jpg' },
  { id: 'food-pack', title: 'بسته‌بندی مواد غذایی', en: 'Food Packaging', filterKey: 'food', image: '/images/service-packaging.jpg' },
  { id: 'roll-film', title: 'لفاف بسته‌بندی', en: 'Flexible Roll', filterKey: 'food', image: '/images/service-printing.jpg' },
  { id: 'pouch', title: 'پاکت بسته‌بندی', en: 'Stand-Up Pouch', filterKey: 'pouch', image: '/images/product-pouch.jpg' },
  { id: 'stretch', title: 'استرچ', en: 'Stretch Film', filterKey: 'shrink', image: '/images/factory-line.jpg' },
  { id: 'zip-keep', title: 'زیپ کیپ', en: 'Zip-Lock Bag', filterKey: 'pouch', image: '/images/product-pouch.jpg' },
  { id: 'handle-bag', title: 'پلاستیک دسته دار', en: 'Shopping Bag', filterKey: 'nylon', image: '/images/hero-bags.jpg' },
  { id: 'composite', title: 'کیسه کامپوزیت', en: 'Composite Bag', filterKey: 'nylon', image: '/images/product-nylon.jpg' },
  { id: 'trash-bag', title: 'کیسه زباله', en: 'Trash Bag', filterKey: 'nylon', image: '/images/product-nylon.jpg' },
];

export const PRINTING_SERVICES = [
  'چاپ سلفون (OPP و CPP)',
  'چاپ شیرینگ حرارتی',
  'چاپ نایلون و نایلکس',
  'چاپ کیسه فروشگاهی و بوتیکی',
  'چاپ لیبل و برچسب رولی',
  'چاپ گونی و کیسه کامپوزیت',
  'چاپ پاکت بسته‌بندی زیپ‌دار',
  'چاپ لفاف صنایع مواد غذایی',
];

export const PACKAGING_SERVICES = [
  'بسته‌بندی پودر و ادویه‌جات',
  'بسته‌بندی لبنیات و بستنی',
  'بسته‌بندی تنقلات و چیپس',
  'بسته‌بندی پوشاک و منسوجات',
  'بسته‌بندی حبوبات و برنج',
  'بسته‌بندی خشکبار و آجیل',
  'بسته‌بندی مواد غذایی منجمد',
  'بسته‌بندی قهوه و نسکافه',
];

export const PRODUCT_SHOWCASE_TABS = [
  { key: 'all', label: 'همه محصولات' },
  { key: 'nylon', label: 'انواع نایلون و کیسه' },
  { key: 'shrink', label: 'شیرینگ و استرچ' },
  { key: 'pouch', label: 'پاکت بسته‌بندی' },
  { key: 'food', label: 'بسته‌بندی مواد غذایی' },
];

export const PRODUCTS = [
  {
    id: 1,
    categoryKey: 'nylon',
    categoryLabel: 'انواع نایلون',
    title: 'رول نایلون شفاف عریض صنعتی (LDPE)',
    specs: 'ضخامت ۳۰ تا ۳۰۰ میکرون • عرض تا ۴ متر',
    image: '/images/product-nylon.jpg',
  },
  {
    id: 2,
    categoryKey: 'nylon',
    categoryLabel: 'کیسه فروشگاهی',
    title: 'کیسه دسته موزی و تقویت با چاپ اختصاصی',
    specs: 'چاپ فلکسو تا ۶ رنگ • مواد درجه یک پتروشیمی',
    image: '/images/hero-bags.jpg',
  },
  {
    id: 3,
    categoryKey: 'shrink',
    categoryLabel: 'شیرینگ حرارتی',
    title: 'فیلم شیرینگ پلی‌اتیلن و POF شفاف',
    specs: 'مقاومت کششی بالا • مناسب بطری و کارتن',
    image: '/images/factory-line.jpg',
  },
  {
    id: 4,
    categoryKey: 'shrink',
    categoryLabel: 'استرچ صنعتی',
    title: 'استرچ پالت‌بند ۵ لایه ماشینی و دستی',
    specs: 'کشسانی ۳۰۰ درصد • چسبندگی یک‌طرفه عالی',
    image: '/images/factory-line.jpg',
  },
  {
    id: 5,
    categoryKey: 'pouch',
    categoryLabel: 'پاکت بسته‌بندی',
    title: 'پاکت ایستاده زیپ‌دار متالایز و مات',
    specs: 'مناسب قهوه، دمنوش و خشکبار • سوپاپ‌دار',
    image: '/images/product-pouch.jpg',
  },
  {
    id: 6,
    categoryKey: 'pouch',
    categoryLabel: 'پاکت بسته‌بندی',
    title: 'پاکت کرافت پنجره‌دار با زیپ آسان‌بازشو',
    specs: 'لمینت داخلی فودگرید • چاپ تا ۸ رنگ هلیو',
    image: '/images/product-pouch.jpg',
  },
  {
    id: 7,
    categoryKey: 'food',
    categoryLabel: 'بسته‌بندی مواد غذایی',
    title: 'لفاف چندلایه بسته‌بندی حبوبات و ادویه',
    specs: 'سد نفوذپذیری رطوبت و اکسیژن • دوخت مستحکم',
    image: '/images/service-packaging.jpg',
  },
  {
    id: 8,
    categoryKey: 'food',
    categoryLabel: 'سلفون غذایی',
    title: 'سلفون OPP و صدفی چاپ‌دار مواد غذایی',
    specs: 'درخشندگی بالا • مناسب نان، شیرینی و تنقلات',
    image: '/images/service-printing.jpg',
  },
];

export const MAGAZINE_POSTS = [
  {
    id: 1,
    tag: 'راهنمای فنی',
    readTime: '۴ دقیقه مطالعه',
    title: 'تفاوت شیرینگ PVC و شیرینگ پلی‌الفین (POF) در بسته‌بندی چیست؟',
    excerpt:
      'بررسی کامل شفافیت، انعطاف‌پذیری در سرما، استانداردهای بهداشتی مواد غذایی و هزینه تمام‌شده برای انتخاب بهترین فیلم شیرینگ.',
    image: '/images/factory-line.jpg',
  },
  {
    id: 2,
    tag: 'انتخاب محصول',
    readTime: '۳ دقیقه مطالعه',
    title: 'کیسه رکابی، دسته موزی، دسته بنددار یا دسته تقویت؟ کدام مناسب برند شماست؟',
    excerpt:
      'مقایسه تحمل وزن، جلوه تبلیغاتی چاپ و صرفه اقتصادی انواع کیسه‌های فروشگاهی برای بوتیک‌ها، فروشگاه‌های زنجیره‌ای و نمایشگاه‌ها.',
    image: '/images/hero-bags.jpg',
  },
  {
    id: 3,
    tag: 'چاپ و طراحی',
    readTime: '۵ دقیقه مطالعه',
    title: 'چاپ فلکسو یا هلیوگراور؟ راهنمای انتخاب روش چاپ برای بسته‌بندی انعطاف‌پذیر',
    excerpt:
      'آشنایی با تیراژ بهینه، کیفیت تفکیک رنگ، هزینه ساخت کلیشه و سیلندر در دو روش پرکاربرد چاپ روی سلفون و نایلون.',
    image: '/images/service-printing.jpg',
  },
];

export const TRUST_BADGES = [
  {
    title: 'کارخانه تولید و چاپ',
    subtitle: 'تولید و عرضه مستقیم بدون واسطه',
    icon: 'factory',
  },
  {
    title: 'گواهینامه ISO 9001',
    subtitle: 'تضمین سیستم مدیریت کیفیت بین‌المللی',
    icon: 'shield',
  },
  {
    title: 'عضو اتاق اصناف ایران',
    subtitle: 'شماره عضویت رسمی: ۱۴۲۰۳۲',
    icon: 'award',
  },
  {
    title: 'ضمانت سلامت و تحویل',
    subtitle: 'کنترل کیفی مرحله‌به‌مرحله پیش از ارسال',
    icon: 'check',
  },
];
