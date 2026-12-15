import type { CategoryId } from './categories';

import oversizedTshirtImg from '../assets/images/product_oversized_tshirt_1797336944147.jpg';
import ribbedCropImg from '../assets/images/product_ribbed_crop_1797336943038.jpg';
import cargoJoggerImg from '../assets/images/product_cargo_jogger_1797336944634.jpg';
import crewneckDorsImg from '../assets/images/product_crewneck_dors_1797336945337.jpg';
import boxyHoodieImg from '../assets/images/product_boxy_hoodie_1797336945676.jpg';
import zipHoodieSvg from '../assets/images/garment_zip_hoodie.svg';
import basicTeeSvg from '../assets/images/garment_basic_tee.svg';
import longlineCropSvg from '../assets/images/garment_longline_crop.svg';
import cargoJoggerDarkSvg from '../assets/images/garment_cargo_jogger_dark.svg';
import halfzipDorsSvg from '../assets/images/garment_halfzip_dors.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lior-hoodie-boxy',
    title: 'هودی اورسایز دورس سه‌نخ لیور کالکشن مدل Boxy-01 (پک عمده)',
    englishModel: 'LIOR Boxy-01 Heavy Hoodie',
    brandName: 'LIOR COLLECTION',
    categoryId: 'hoodies',
    categoryLabel: 'هودی',
    image: boxyHoodieImg,
    gallery: [boxyHoodieImg, zipHoodieSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'هودی اورسایز سرشانه‌افتاده با کلاه دولایه فرم‌دار و پارچه دورس سه‌نخ؛ نمونه پک عمده ویژه بوتیک‌ها و آنلاین‌شاپ‌ها.',
    fullDescription:
      'مدل نمونه Boxy-01 برای نمایش ساختار استاندارد پک‌های عمده هودی در کاتالوگ لیور کالکشن طراحی شده است. الگوی باکسی، کشبافت متراکم سرآستین و جیب کانگورویی تمیز، این مدل را به گزینه‌ای محبوب برای استایل اسپرت و کژوال روزمره تبدیل می‌کند.',
    variants: [
      {
        id: 'boxy-slate-6pack',
        label: 'سرمه‌ای اسلیت · پک ۶ عددی (M تا 2XL)',
        colorName: 'سرمه‌ای اسلیت',
        colorHex: '#2f3d52',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · M / L / XL / 2XL',
        price: 5280000,
        originalPrice: 5760000,
        stock: 14,
        image: boxyHoodieImg,
      },
      {
        id: 'boxy-charcoal-4pack',
        label: 'ذغالی شست‌شده · پک ۴ عددی (L تا 2XL)',
        colorName: 'ذغالی شست‌شده',
        colorHex: '#292b2e',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۴ عددی · L / XL / 2XL',
        price: 3640000,
        originalPrice: 3960000,
        stock: 9,
        image: boxyHoodieImg,
      },
      {
        id: 'boxy-sand-6pack',
        label: 'بژ شنی · پک ۶ عددی (M تا 2XL)',
        colorName: 'بژ شنی',
        colorHex: '#cbb79c',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · M / L / XL / 2XL',
        price: 5400000,
        stock: 0,
        image: boxyHoodieImg,
      },
    ],
    specs: [
      { label: 'نوع پوشاک', value: 'هودی اورسایز کژوال و اسپرت (نمونه کاتالوگ)' },
      { label: 'پارچه پیشنهادی', value: 'دورس سه‌نخ پنبه توکرکی با کشبافت ۲×۲' },
      { label: 'تن‌خور و برش', value: 'باکسی آزاد با سرشانه افتاده (Drop Shoulder)' },
      { label: 'چیدمان سایز پک', value: 'سری کامل M تا 2XL متناسب با چیدمان بوتیک' },
      { label: 'مخاطب هدف', value: 'فروشگاه‌های پوشاک، آنلاین‌شاپ‌ها و عمده‌فروشان' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب تک‌رنگ در هر پک عمده وجود دارد؟',
        answer:
          'در این پیش‌نمایش هر گزینه به‌صورت پک سایزبندی‌شده در یک رنگ نمونه تعریف شده تا قیمت و موجودی هر رنگ به‌صورت مستقل نمایش داده شود.',
      },
      {
        question: 'اطلاعات قیمت و موجودی این صفحه واقعی است؟',
        answer:
          'خیر، تمامی مدل‌ها، قیمت‌های پک و تعداد موجودی برای نمایش ساختار فروشگاه عمده لیور کالکشن به‌صورت نمونه تنظیم شده‌اند.',
      },
    ],
  },
  {
    id: 'lior-dors-crewneck',
    title: 'دورس یقه گرد کلاسیک لیور کالکشن مدل Studio-04 (پک عمده)',
    englishModel: 'LIOR Studio-04 Crewneck',
    brandName: 'LIOR COLLECTION',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس',
    image: crewneckDorsImg,
    gallery: [crewneckDorsImg, halfzipDorsSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'دورس یقه گرد روزمره با کشبافت ضخیم در یقه، مچ و کمر؛ مناسب ست‌کردن با شلوار جاگر در چیدمان ویترین.',
    fullDescription:
      'مدل Studio-04 یک دورس مینیمال و پرفروش برای استفاده روزمره و کژوال است. فرم متعادل سرشانه و ایستایی مناسب یقه گرد، این مدل را برای فروش تکی در آنلاین‌شاپ‌ها و ست‌فروشی با جاگر ایده‌آل می‌سازد.',
    variants: [
      {
        id: 'dors-sand-4pack',
        label: 'بژ شنی · پک ۴ عددی (M تا XL)',
        colorName: 'بژ شنی',
        colorHex: '#ccb596',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۴ عددی · M / L / XL',
        price: 3120000,
        originalPrice: 3480000,
        stock: 18,
        image: crewneckDorsImg,
      },
      {
        id: 'dors-ash-6pack',
        label: 'طوسی ملانژ · پک ۶ عددی (M تا 2XL)',
        colorName: 'طوسی ملانژ',
        colorHex: '#9ea3a8',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · M / L / XL / 2XL',
        price: 4560000,
        stock: 10,
        image: crewneckDorsImg,
      },
    ],
    specs: [
      { label: 'مدل یقه', value: 'یقه گرد کشبافت دوبل با نوار دوخت داخلی' },
      { label: 'جنس نمونه', value: 'دورس پنبه با لمس نرم و ایستایی مناسب' },
      { label: 'استایل', value: 'کژوال، اسپرت و روزمره چهارفصل' },
      { label: 'واحد عرضه نمونه', value: 'پک ۴ و ۶ عددی سایزبندی‌شده' },
    ],
    faqs: [
      {
        question: 'آیا این مدل با شلوار جاگر ست می‌شود؟',
        answer:
          'بله، رنگ‌بندی خنثی و طیف شنی این دورس برای ست‌کردن در پکیج‌های فروشگاه با مدل‌های جاگر لیور کالکشن هماهنگ است.',
      },
    ],
  },
  {
    id: 'lior-tshirt-heavy',
    title: 'تیشرت باکسی سنگ‌شور لیور کالکشن مدل Core-240 (پک عمده)',
    englishModel: 'LIOR Core-240 Boxy Tee',
    brandName: 'LIOR COLLECTION',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت',
    image: oversizedTshirtImg,
    gallery: [oversizedTshirtImg, basicTeeSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'تیشرت قواره‌دار باکسی با یقه کشبافت پهن و بافت پنبه یکدست؛ انتخاب اصلی آنلاین‌شاپ‌های استریت‌استایل.',
    fullDescription:
      'Core-240 با الهام از ترندهای روز استریت‌ور و برش راحت روزمره طراحی شده است. قد متناسب، آستین کمی بلندتر و یقه استاندارد باعث می‌شود روی تن فرم منظم و جذابی داشته باشد.',
    variants: [
      {
        id: 'tee-washed-6pack',
        label: 'ذغالی سنگ‌شور · پک ۶ عددی (M تا XL)',
        colorName: 'ذغالی سنگ‌شور',
        colorHex: '#2f3134',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · M / L / XL',
        price: 2340000,
        originalPrice: 2640000,
        stock: 22,
        image: oversizedTshirtImg,
      },
      {
        id: 'tee-bone-6pack',
        label: 'سفید استخوانی · پک ۶ عددی (M تا 2XL)',
        colorName: 'سفید استخوانی',
        colorHex: '#e7e1d6',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · M / L / XL / 2XL',
        price: 2280000,
        stock: 15,
        image: basicTeeSvg,
      },
    ],
    specs: [
      { label: 'برش و قواره', value: 'اورسایز باکسی مطابق ترند روز' },
      { label: 'پارچه نمونه', value: 'یکرو پنبه با تراکم مناسب' },
      { label: 'جزئیات دوخت', value: 'یقه ریب ضخیم و سردوزی تمیز سرشانه' },
      { label: 'نوع بسته نمونه', value: 'جین / پک ۶ عددی هم‌رنگ' },
    ],
    faqs: [
      {
        question: 'چه سایزهایی در پک ۶ عددی تیشرت قرار دارد؟',
        answer:
          'چیدمان نمونه پک شامل توزیع متوازن سایزهای M، L و XL (و در برخی رنگ‌ها 2XL) متناسب با تقاضای فروشگاه‌هاست.',
      },
    ],
  },
  {
    id: 'lior-jogger-fleece',
    title: 'شلوار جاگر دورس کمرکش لیور کالکشن مدل Street-Fit (پک عمده)',
    englishModel: 'LIOR Street-Fit Jogger',
    brandName: 'LIOR COLLECTION',
    categoryId: 'joggers',
    categoryLabel: 'شلوار جاگر',
    image: cargoJoggerImg,
    gallery: [cargoJoggerImg, cargoJoggerDarkSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار جاگر اسپرت با کمر کشی بنددار، دمپای کشبافت و جیب‌های استاندارد برای استفاده روزمره و باشگاهی.',
    fullDescription:
      'جاگر Street-Fit با الگوی راحت در ناحیه ران و جمع‌شدن تمیز در مچ پا، یکی از کالاهای همیشه‌پرفروش برای بوتیک‌های پوشاک اسپرت و کژوال است.',
    variants: [
      {
        id: 'jog-heather-4pack',
        label: 'طوسی ملانژ روشن · پک ۴ عددی (M تا 2XL)',
        colorName: 'طوسی ملانژ روشن',
        colorHex: '#b4b8bd',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۴ عددی · M / L / XL / 2XL',
        price: 2880000,
        originalPrice: 3200000,
        stock: 16,
        image: cargoJoggerImg,
      },
      {
        id: 'jog-slate-4pack',
        label: 'مشکی اسلیت · پک ۴ عددی (M تا 2XL)',
        colorName: 'مشکی اسلیت',
        colorHex: '#23262b',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۴ عددی · M / L / XL / 2XL',
        price: 2960000,
        stock: 11,
        image: cargoJoggerDarkSvg,
      },
    ],
    specs: [
      { label: 'نوع شلوار', value: 'شلوار جاگر کژوال و اسپرت' },
      { label: 'کمر و مچ', value: 'کمر کشی همراه بند تنظیم و مچ کشبافت' },
      { label: 'جیب‌ها', value: 'دو جیب مورب عمیق در طرفین' },
      { label: 'سایزبندی نمونه', value: '۴ سایز استاندارد M تا 2XL' },
    ],
    faqs: [
      {
        question: 'آیا شلوار جاگر بدون پرزدهی در داخل پک ارائه می‌شود؟',
        answer:
          'در اطلاعات نمونه این کاتالوگ، مدل‌ها برای پارچه دورس پنبه با تکمیل مناسب تعریف شده‌اند تا در استفاده روزمره ایستایی پایداری داشته باشند.',
      },
    ],
  },
  {
    id: 'lior-crop-ribbed',
    title: 'کراپ کبریتی اسپرت لیور کالکشن مدل Rib-02 (پک عمده)',
    englishModel: 'LIOR Rib-02 Crop Top',
    brandName: 'LIOR COLLECTION',
    categoryId: 'crops',
    categoryLabel: 'کراپ',
    image: ribbedCropImg,
    gallery: [ribbedCropImg, longlineCropSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کراپ کبریتی یقه گرد با کشسانی متعادل و رنگ‌بندی ترند فصل؛ مناسب فروش سریع در آنلاین‌شاپ‌ها.',
    fullDescription:
      'مدل Rib-02 از محصولات پرتقاضای بخش کراپ لیور کالکشن است که با بافت کبریتی ظریف، یقه خوش‌فرم و طول استاندارد روی شلوارهای فاق بلند و جاگر به‌خوبی می‌نشیند.',
    variants: [
      {
        id: 'crop-sage-6pack',
        label: 'سبز زیتونی خاکی · پک ۶ عددی (فری‌سایز)',
        colorName: 'سبز زیتونی خاکی',
        colorHex: '#6c745c',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · فری‌سایز ۳۶ تا ۴۲',
        price: 1680000,
        originalPrice: 1920000,
        stock: 20,
        image: ribbedCropImg,
      },
      {
        id: 'crop-bronze-6pack',
        label: 'برنزه گرم · پک ۶ عددی (فری‌سایز)',
        colorName: 'برنزه گرم',
        colorHex: '#8c6d4f',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · فری‌سایز ۳۶ تا ۴۲',
        price: 1740000,
        stock: 12,
        image: longlineCropSvg,
      },
    ],
    specs: [
      { label: 'بافت پارچه', value: 'کبریتی (Ribbed) با خاصیت کشسانی مناسب' },
      { label: 'سبک طراحی', value: 'اسپرت و کژوال روزمره' },
      { label: 'سایزبندی نمونه', value: 'فری‌سایز مناسب سایز ۳۶ تا ۴۲' },
      { label: 'بسته‌بندی عمده', value: 'پک ۶ عددی ویژه فروشگاه‌ها' },
    ],
    faqs: [
      {
        question: 'آیا کراپ‌های کبریتی در رنگ‌های متنوع عرضه می‌شوند؟',
        answer:
          'بله، در این پیش‌نمایش طیف رنگ‌های خنثی و ترند فصل به‌عنوان نمونه‌های پرفروش قرار گرفته‌اند.',
      },
    ],
  },
  {
    id: 'lior-hoodie-zip',
    title: 'هودی زیپ‌دار کژوال لیور کالکشن مدل Urban-Zip (پک عمده)',
    englishModel: 'LIOR Urban-Zip Hoodie',
    brandName: 'LIOR COLLECTION',
    categoryId: 'hoodies',
    categoryLabel: 'هودی',
    image: zipHoodieSvg,
    gallery: [zipHoodieSvg, boxyHoodieImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'هودی زیپ‌دار با جیب دوتکه جلو و کلاه فرم‌دار؛ کاربردی برای لایه‌پوشی روزمره و استایل خیابانی.',
    fullDescription:
      'Urban-Zip یک مدل مکمل برای هودی‌های جلو‌بسته در فروشگاه‌های پوشاک است که به‌سادگی روی تیشرت یا کراپ ست می‌شود و در فصل خنک فروش مستمری دارد.',
    variants: [
      {
        id: 'zip-charcoal-4pack',
        label: 'ذغالی مات · پک ۴ عددی (L تا 2XL)',
        colorName: 'ذغالی مات',
        colorHex: '#2a2b2f',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۴ عددی · L / XL / 2XL',
        price: 3840000,
        originalPrice: 4200000,
        stock: 8,
        image: zipHoodieSvg,
      },
      {
        id: 'zip-navy-4pack',
        label: 'سرمه‌ای اسلیت · پک ۴ عددی (M تا XL)',
        colorName: 'سرمه‌ای اسلیت',
        colorHex: '#2f3d52',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۴ عددی · M / L / XL',
        price: 3840000,
        stock: 6,
        image: boxyHoodieImg,
      },
    ],
    specs: [
      { label: 'نوع بسته شدن', value: 'زیپ کامل فلزی از پایین تا گردن' },
      { label: 'استایل', value: 'کژوال روزمره و لایه‌پوشی اسپرت' },
      { label: 'بسته‌بندی نمونه', value: 'پک ۴ عددی سایزبندی‌شده' },
    ],
    faqs: [
      {
        question: 'مزیت هودی زیپ‌دار برای چیدمان فروشگاه چیست؟',
        answer:
          'امکان ست‌شدن سریع با تیشرت و کراپ در ویترین باعث افزایش میانگین سبد خرید مشتریان نهایی بوتیک می‌شود.',
      },
    ],
  },
  {
    id: 'lior-tshirt-bone',
    title: 'تیشرت کژوال یقه گرد روزمره لیور کالکشن مدل Minimal-190',
    englishModel: 'LIOR Minimal-190 Daily Tee',
    brandName: 'LIOR COLLECTION',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت',
    image: basicTeeSvg,
    gallery: [basicTeeSvg, oversizedTshirtImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'تیشرت ساده و خوش‌فرم در رنگ کرم استخوانی برای استفاده روزمره، زیر کت یا همراه شلوار جاگر.',
    fullDescription:
      'Minimal-190 یک پایه همیشگی در کمد لباس روزمره و سبد تأمین هر بوتیک است که با برش استاندارد و رنگ استخوانی خنثی به‌سرعت با سایر اقلام فروشگاه ست می‌شود.',
    variants: [
      {
        id: 'min-bone-6pack',
        label: 'کرم استخوانی · پک ۶ عددی (S تا XL)',
        colorName: 'کرم استخوانی',
        colorHex: '#e7e1d6',
        optionGroupLabel: 'بسته‌بندی نمونه',
        optionValue: 'پک ۶ عددی · S تا XL',
        price: 1980000,
        originalPrice: 2250000,
        stock: 26,
        image: basicTeeSvg,
      },
    ],
    specs: [
      { label: 'رنگ شاخص', value: 'کرم استخوانی خنثی (Bone)' },
      { label: 'برش', value: 'ریلکس فیت متعادل روزمره' },
      { label: 'تعداد در پک نمونه', value: '۶ عدد در سایزهای S، M، L و XL' },
    ],
    faqs: [
      {
        question: 'آیا این مدل به‌عنوان کالای پایه چهارفصل مناسب است؟',
        answer:
          'بله، رنگ‌های خنثی مثل کرم استخوانی در تمام فصل‌ها به‌عنوان پایه استایل کژوال و زیر هودی یا دورس فروش مداوم دارند.',
      },
    ],
  },
  {
    id: 'lior-jogger-cargo',
    title: 'شلوار جاگر کارگو جیب‌دار لیور کالکشن مدل Cargo-Walk',
    englishModel: 'LIOR Cargo-Walk Jogger',
    brandName: 'LIOR COLLECTION',
    categoryId: 'joggers',
    categoryLabel: 'شلوار جاگر',
    image: cargoJoggerDarkSvg,
    gallery: [cargoJoggerDarkSvg, cargoJoggerImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'شلوار جاگر جیب‌دار با جیب بغل کارگو و فرم اسپرت خیابانی ویژه استایل‌های ترند جوانان.',
    fullDescription:
      'Cargo-Walk جزئیات کارگو را با راحتی شلوار جاگر ترکیب می‌کند و برای بوتیک‌های تمرکزیافته روی مد خیابانی و کژوال مدرن طراحی شده است.',
    variants: [
      {
        id: 'cargo-black-4pack',
        label: 'مشکی اسلیت · پک ۴ عددی (M تا 2XL)',
        colorName: 'مشکی اسلیت',
        colorHex: '#23262b',
        optionGroupLabel: 'بسته‌بندی نمونه',
        optionValue: 'پک ۴ عددی · M تا 2XL',
        price: 3280000,
        stock: 13,
        image: cargoJoggerDarkSvg,
      },
    ],
    specs: [
      { label: 'مدل جیب', value: 'جیب بغل پاکتی کارگو + جیب اصلی' },
      { label: 'کمر', value: 'بنددار کشی قابل تنظیم' },
      { label: 'کاربرد', value: 'استریت‌ور، کژوال و سفر' },
    ],
    faqs: [
      {
        question: 'تفاوت این مدل با جاگر ساده در چیست؟',
        answer:
          'مدل Cargo-Walk دارای جیب‌های جانبی روی ران است که ظاهر آن را به استایل کارگوی ترند نزدیک‌تر می‌کند.',
      },
    ],
  },
  {
    id: 'lior-dors-halfzip',
    title: 'دورس نیم‌زیپ یقه ایستاده لیور کالکشن مدل Varsity-07',
    englishModel: 'LIOR Varsity-07 Half-Zip',
    brandName: 'LIOR COLLECTION',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس',
    image: halfzipDorsSvg,
    gallery: [halfzipDorsSvg, crewneckDorsImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'دورس نیم‌زیپ با یقه ایستاده اسپرت و رنگ سبز جنگلی؛ گزینه‌ای متمایز در قفسه پاییزه فروشگاه.',
    fullDescription:
      'مدل Varsity-07 با یقه ایستاده زیپ‌دار و دوخت مرتب، تنوع جذابی در کنار دورس‌های یقه گرد ایجاد می‌کند و برای استایل اسمارت‌کژوال و روزمره مناسب است.',
    variants: [
      {
        id: 'halfzip-forest-4pack',
        label: 'سبز جنگلی · پک ۴ عددی (M تا XL)',
        colorName: 'سبز جنگلی',
        colorHex: '#3b4d42',
        optionGroupLabel: 'بسته‌بندی نمونه',
        optionValue: 'پک ۴ عددی · M تا XL',
        price: 3440000,
        originalPrice: 3760000,
        stock: 9,
        image: halfzipDorsSvg,
      },
    ],
    specs: [
      { label: 'مدل یقه', value: 'یقه ایستاده نیم‌زیپ' },
      { label: 'رنگ نمونه', value: 'سبز جنگلی مات' },
      { label: 'واحد عرضه نمونه', value: 'پک ۴ عددی سایزبندی‌شده' },
    ],
    faqs: [],
  },
  {
    id: 'lior-crop-longline',
    title: 'کراپ اسپرت برش رگلان لیور کالکشن مدل Move-05 (پک عمده)',
    englishModel: 'LIOR Move-05 Raglan Crop',
    brandName: 'LIOR COLLECTION',
    categoryId: 'crops',
    categoryLabel: 'کراپ',
    image: longlineCropSvg,
    gallery: [longlineCropSvg, ribbedCropImg],
    hasVariants: true,
    shortDescription:
      'کراپ اسپرت با دوخت رگلان و تن‌خور آزادتر برای استایل ورزشی، روزمره و ست با شلوار جاگر.',
    fullDescription:
      'Move-05 مناسب فروشگاه‌هایی است که کنار کراپ‌های جذب کبریتی، گزینه‌های راحت‌تر و اسپرت با برش رگلان را نیز به مشتریان خود پیشنهاد می‌دهند.',
    variants: [
      {
        id: 'move-bronze-6pack',
        label: 'برنزه گرم · پک ۶ عددی (فری‌سایز)',
        colorName: 'برنزه گرم',
        colorHex: '#8c6d4f',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · فری‌سایز ۳۶ تا ۴۲',
        price: 1860000,
        originalPrice: 2100000,
        stock: 15,
        image: longlineCropSvg,
      },
      {
        id: 'move-olive-6pack',
        label: 'سبز زیتونی خاکی · پک ۶ عددی (فری‌سایز)',
        colorName: 'سبز زیتونی خاکی',
        colorHex: '#6c745c',
        optionGroupLabel: 'بسته‌بندی و سایز (نمونه)',
        optionValue: 'پک ۶ عددی · فری‌سایز ۳۶ تا ۴۲',
        price: 1860000,
        stock: 11,
        image: ribbedCropImg,
      },
    ],
    specs: [
      { label: 'برش آستین', value: 'رگلان اسپرت' },
      { label: 'کاربری', value: 'استایل روزمره، ورزشی و کژوال' },
      { label: 'بسته‌بندی نمونه', value: 'پک ۶ عددی هم‌رنگ' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
