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
  hqAddress: 'تهران، تهرانپارس، مجتمع اداری کهربا، طبقه ۴، واحد ۴۰۵',
  factoryAddress: 'تهران، باقرشهر، مجتمع صنعتی فاخر، خیابان کیش، پلاک ۹',
  factoryShortAddress: 'کارخانه: مجتمع صنعتی فاخر، خیابان کیش، پلاک ۹',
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
  { id: 'tablecloth', title: 'سفره یکبار مصرف', en: 'Disposable Tablecloth', filterKey: 'nylon', image: '/images/cat-tablecloth.jpg', imageClass: 'object-contain p-1.5 bg-white' },
  { id: 'freezer-bag', title: 'کیسه فریزر', en: 'Freezer Bag', filterKey: 'nylon', image: '/images/cat-freezer-bag.png', imageClass: 'object-contain p-1.5 bg-white' },
  { id: 'handle-nylon', title: 'نایلون دسته دار', en: 'Handle Nylon Bag', filterKey: 'nylon', image: '/images/cat-handle-nylon.jpg', imageClass: 'object-contain p-1.5 bg-white' },
  { id: 'roll-trash-bag', title: 'کیسه زباله رولی', en: 'Roll Trash Bag', filterKey: 'trash', image: '/images/cat-roll-trash-bag.jpg', imageClass: 'object-cover' },
  { id: 'bulk-trash-bag', title: 'کیسه زباله فله', en: 'Bulk Trash Bag', filterKey: 'trash', image: '/images/cat-bulk-trash-bag.png', imageClass: 'object-contain p-2 bg-white' },
  { id: 'cellophane-pouch', title: 'سلفون پاکتی', en: 'Cellophane Pouch', filterKey: 'pouch', image: '/images/cat-cellophane-pouch.jpg', imageClass: 'object-cover' },
  { id: 'disposable-gloves', title: 'دستکش یکبار مصرف', en: 'Disposable Gloves', filterKey: 'pouch', image: '/images/cat-disposable-gloves.jpg', imageClass: 'object-cover object-left' },
  { id: 'bubble-wrap', title: 'نایلون حباب دار', en: 'Bubble Wrap', filterKey: 'shrink', image: '/images/cat-bubble-wrap.jpg', imageClass: 'object-cover' },
  { id: 'shrink', title: 'شیرینگ', en: 'Shrink Film', filterKey: 'shrink', image: '/images/cat-shrink.jpg', imageClass: 'object-contain p-1.5 bg-white' },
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
  { key: 'nylon', label: 'سفره و نایلون' },
  { key: 'trash', label: 'کیسه زباله' },
  { key: 'pouch', label: 'سلفون و دستکش' },
  { key: 'shrink', label: 'حباب‌دار و شیرینگ' },
];

export const PRODUCTS = [
  {
    id: 1,
    categoryKey: 'nylon',
    categoryLabel: 'سفره یکبار مصرف',
    title: 'سفره یکبار مصرف رولی طرح‌دار و ساده',
    specs: 'پرفراژ منظم • مواد اولیه بهداشتی بدون بو',
    image: '/images/cat-tablecloth.jpg',
    imageClass: 'object-contain p-3 bg-white',
    gallery: [
      { code: '235', src: '/images/gallery/235.jpg' },
      { code: '347', src: '/images/gallery/347.jpg' },
      { code: '418', src: '/images/gallery/418.jpg' },
      { code: '512', src: '/images/gallery/512.jpg' },
      { code: '731', src: '/images/gallery/731.jpg' },
      { code: '834', src: '/images/gallery/834.jpg' },
      { code: '846', src: '/images/gallery/846.jpg' },
      { code: '927', src: '/images/gallery/927.jpg' },
    ],
  },
  {
    id: 9,
    categoryKey: 'nylon',
    categoryLabel: 'کیسه فریزر',
    title: 'کیسه فریزر رولی و فله شفاف',
    specs: 'شفافیت بالا • مناسب نگهداری مواد غذایی • رولی و بسته‌ای',
    image: '/images/cat-freezer-bag.png',
    imageClass: 'object-contain p-3 bg-white',
    gallery: [
      { code: '213', src: '/images/gallery/213.jpg' },
      { code: '230', src: '/images/gallery/230.jpg' },
      { code: '260', src: '/images/gallery/260.jpg' },
      { code: '273', src: '/images/gallery/273.jpg' },
      { code: '289', src: '/images/gallery/289.jpg' },
      { code: '290', src: '/images/gallery/290.jpg' },
      { code: '620', src: '/images/gallery/620.jpg' },
      { code: '928', src: '/images/gallery/928.jpg' },
    ],
  },
  {
    id: 2,
    categoryKey: 'nylon',
    categoryLabel: 'نایلون دسته دار',
    title: 'نایلون دسته رکابی و فروشگاهی رنگی و شفاف',
    specs: 'مقاومت کششی بالا • تولید در سایزهای متنوع',
    image: '/images/cat-handle-nylon.jpg',
    imageClass: 'object-contain p-3 bg-white',
    gallery: [
      { code: '5210', src: '/images/gallery/5210.jpg' },
      { code: '5340', src: '/images/gallery/5340.jpg' },
      { code: '5421', src: '/images/gallery/5421.jpg' },
      { code: '5790', src: '/images/gallery/5790.jpg' },
      { code: '5860', src: '/images/gallery/5860.jpg' },
      { code: '5934', src: '/images/gallery/5934.jpg' },
    ],
  },
  {
    id: 3,
    categoryKey: 'trash',
    categoryLabel: 'کیسه زباله رولی',
    title: 'کیسه زباله رولی پرفراژدار رنگی و ضخیم',
    specs: 'دوخت ستاره‌ای مستحکم • ضد نشت و مقاوم در برابر پارگی',
    image: '/images/cat-roll-trash-bag.jpg',
    imageClass: 'object-cover',
    gallery: [
      { code: '1405', src: '/images/gallery/1405.jpg' },
      { code: '1205', src: '/images/gallery/1205.jpg' },
      { code: '1208', src: '/images/gallery/1208.jpg' },
      { code: '1369', src: '/images/gallery/1369.jpg' },
      { code: '1407', src: '/images/gallery/1407.jpg' },
      { code: '1409', src: '/images/gallery/1409.jpg' },
      { code: '1578', src: '/images/gallery/1578.jpg' },
      { code: '1601', src: '/images/gallery/1601.jpg' },
      { code: '1709', src: '/images/gallery/1709.jpg' },
      { code: '1805', src: '/images/gallery/1805.jpg' },
      { code: '1825', src: '/images/gallery/1825.jpg' },
      { code: '1950', src: '/images/gallery/1950.jpg' },
    ],
  },
  {
    id: 4,
    categoryKey: 'trash',
    categoryLabel: 'کیسه زباله فله',
    title: 'کیسه زباله فله مشکی در ابعاد مختلف',
    specs: 'مناسب مصارف صنعتی، تجاری و خانگی • فروش کیلویی',
    image: '/images/cat-bulk-trash-bag.png',
    imageClass: 'object-contain p-3 bg-white',
    gallery: [
      { code: '165', src: '/images/gallery/165.jpg' },
      { code: '178', src: '/images/gallery/178.jpg' },
    ],
  },
  {
    id: 5,
    categoryKey: 'pouch',
    categoryLabel: 'سلفون پاکتی',
    title: 'سلفون پاکتی شفاف لب‌چسب‌دار (OPP)',
    specs: 'شفافیت کریستالی • مناسب بسته‌بندی پوشاک و مواد غذایی',
    image: '/images/cat-cellophane-pouch.jpg',
    imageClass: 'object-cover',
    gallery: [
      { code: '712', src: '/images/gallery/712.jpg' },
      { code: '720', src: '/images/gallery/720.jpg' },
      { code: '740', src: '/images/gallery/740.jpg' },
      { code: '769', src: '/images/gallery/769.jpg' },
    ],
  },
  {
    id: 6,
    categoryKey: 'pouch',
    categoryLabel: 'دستکش یکبار مصرف',
    title: 'دستکش یکبار مصرف بهداشتی راکسل',
    specs: 'بدون پودر و لاتکس • ضدآب و مناسب مصارف غذایی و خانگی',
    image: '/images/cat-disposable-gloves.jpg',
    imageClass: 'object-cover object-left',
    gallery: [
      { code: '7532', src: '/images/gallery/7532.jpg' },
      { code: '7540', src: '/images/gallery/7540.jpg' },
      { code: '7830', src: '/images/gallery/7830.jpg' },
    ],
  },
  {
    id: 7,
    categoryKey: 'shrink',
    categoryLabel: 'نایلون حباب دار',
    title: 'رول نایلون حباب دار ضربه‌گیر',
    specs: 'محافظت عالی از کالاهای حساس • ۲ لایه و ۳ لایه',
    image: '/images/cat-bubble-wrap.jpg',
    imageClass: 'object-cover',
    gallery: [
      { code: '8423', src: '/images/gallery/8423.jpg' },
      { code: '8752', src: '/images/gallery/8752.jpg' },
      { code: '8765', src: '/images/gallery/8765.jpg' },
      { code: '8903', src: '/images/gallery/8903.jpg' },
      { code: null, src: '/images/gallery/bubble-factory.jpg' },
    ],
  },
  {
    id: 8,
    categoryKey: 'shrink',
    categoryLabel: 'شیرینگ',
    title: 'رول فیلم شیرینگ حرارتی شفاف',
    specs: 'شفافیت و انقباض یکنواخت • مناسب بسته‌بندی بطری و کارتن',
    image: '/images/cat-shrink.jpg',
    imageClass: 'object-contain p-3 bg-white',
    gallery: [
      { code: '0015', src: '/images/gallery/0015.jpg' },
      { code: '0076', src: '/images/gallery/0076.jpg' },
      { code: '0080', src: '/images/gallery/0080.jpg' },
      { code: null, src: '/images/gallery/shrink-pallet.jpg' },
    ],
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
