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
  { label: 'محصولات منتخب', href: '#showcase' },
  { label: 'چرا راکسل', href: '#why-us' },
  { label: 'مشتریان', href: '#clients' },
  { label: 'چاپ و بسته‌بندی', href: '#services' },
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
  { id: 'tablecloth', title: 'سفره یکبار مصرف', en: 'Disposable Tablecloth', filterKey: 'all', image: '/images/cat-tablecloth.jpg', imageClass: 'object-contain p-1.5 bg-white' },
  { id: 'handle-nylon', title: 'نایلون دسته دار', en: 'Handle Nylon Bag', filterKey: 'all', image: '/images/cat-handle-nylon.jpg', imageClass: 'object-contain p-1.5 bg-white' },
  { id: 'roll-trash-bag', title: 'کیسه زباله رولی', en: 'Roll Trash Bag', filterKey: 'all', image: '/images/cat-roll-trash-bag.jpg', imageClass: 'object-cover' },
  { id: 'bulk-trash-bag', title: 'کیسه زباله فله', en: 'Bulk Trash Bag', filterKey: 'black', image: '/images/cat-bulk-trash-bag.png', imageClass: 'object-contain p-2 bg-white' },
  { id: 'cellophane-pouch', title: 'سلفون پاکتی', en: 'Cellophane Pouch', filterKey: 'all', image: '/images/cat-cellophane-pouch.jpg', imageClass: 'object-cover' },
  { id: 'disposable-gloves', title: 'دستکش یکبار مصرف', en: 'Disposable Gloves', filterKey: 'all', image: '/images/cat-disposable-gloves.jpg', imageClass: 'object-cover object-left' },
  { id: 'bubble-wrap', title: 'نایلون حباب دار', en: 'Bubble Wrap', filterKey: 'all', image: '/images/cat-bubble-wrap.jpg', imageClass: 'object-cover' },
  { id: 'shrink', title: 'شیرینگ', en: 'Shrink Film', filterKey: 'all', image: '/images/cat-shrink.jpg', imageClass: 'object-contain p-1.5 bg-white' },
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
  { key: 'black', label: 'مشکی' },
  { key: 'warm', label: 'زرد و نارنجی' },
  { key: 'green', label: 'سبز' },
  { key: 'other', label: 'قرمز، آبی و سفید' },
];

export const PRODUCTS = [
  {
    id: 1,
    code: 'RX-101',
    categoryKey: 'warm',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی زرد راکسل',
    specs: 'پرفراژ منظم • مناسب تفکیک زباله و مصارف بهداشتی',
    image: '/images/prod-01.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 2,
    code: 'RX-102',
    categoryKey: 'green',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی سبز روشن راکسل',
    specs: 'دوخت مستحکم و ضد نشت • مناسب مصارف خانگی و اداری',
    image: '/images/prod-02.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 3,
    code: 'RX-103',
    categoryKey: 'other',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی قرمز دوخت ستاره‌ای راکسل',
    specs: 'سایز ۵۵×۷۰ • مقاوم در برابر پارگی و کشش',
    image: '/images/prod-03.jpg',
    imageClass: 'object-cover object-center',
  },
  {
    id: 4,
    code: 'RX-104',
    categoryKey: 'black',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی مشکی مات راکسل',
    specs: 'ضخیم و مقاوم • مناسب مصارف خانگی، فروشگاهی و تجاری',
    image: '/images/prod-04.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 5,
    code: 'RX-105',
    categoryKey: 'black',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی مشکی ضخیم راکسل',
    specs: 'تحمل وزن بالا • دوخت یکنواخت بدون نشتی',
    image: '/images/prod-05.png',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 6,
    code: 'RX-106',
    categoryKey: 'black',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی مشکی سایز بزرگ راکسل',
    specs: 'مناسب مصارف صنعتی، رستورانی و مجتمع‌های مسکونی',
    image: '/images/prod-06.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 7,
    code: 'RX-107',
    categoryKey: 'warm',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی نارنجی راکسل',
    specs: 'رنگ‌بندی شفاف و باکیفیت • مناسب تفکیک پسماند',
    image: '/images/prod-07.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 8,
    code: 'RX-108',
    categoryKey: 'green',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی سبز راکسل',
    specs: 'انعطاف‌پذیری بالا • تولید با مواد اولیه درجه یک',
    image: '/images/prod-08.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 9,
    code: 'RX-109',
    categoryKey: 'black',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی مشکی استاندارد راکسل',
    specs: 'پرفراژ دقیق برای جداسازی آسان • عرضه عمده و کارخانه',
    image: '/images/prod-09.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 10,
    code: 'RX-110',
    categoryKey: 'green',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی سبز چمنی راکسل',
    specs: 'مناسب محیط‌های اداری، خانگی و تفکیک زباله خشک',
    image: '/images/prod-10.jpg',
    imageClass: 'object-contain p-2 bg-white',
  },
  {
    id: 11,
    code: 'RX-111',
    categoryKey: 'other',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی سفید راکسل',
    specs: 'تمیز و بهداشتی • مناسب مطب‌ها، هتل‌ها و آشپزخانه',
    image: '/images/prod-11.jpg',
    imageClass: 'object-cover object-center',
  },
  {
    id: 12,
    code: 'RX-112',
    categoryKey: 'other',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی آبی راکسل',
    specs: 'مقاومت کششی بالا • مناسب تفکیک پسماند و مصارف روزمره',
    image: '/images/prod-12.jpg',
    imageClass: 'object-contain p-2 bg-white',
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
