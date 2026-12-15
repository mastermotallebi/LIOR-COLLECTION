import type { CategoryId } from './categories';

import heroShowroomImg from '../assets/images/hero_lior_apparel_1797336943566.jpg';
import oversizedTshirtImg from '../assets/images/product_oversized_tshirt_1797336944147.jpg';
import ribbedCropImg from '../assets/images/product_ribbed_crop_1797336943038.jpg';
import cargoJoggerImg from '../assets/images/product_cargo_jogger_1797336944634.jpg';
import crewneckDorsImg from '../assets/images/product_crewneck_dors_1797336945337.jpg';
import boxyHoodieImg from '../assets/images/product_boxy_hoodie_1797336945676.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleLineCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'تولید و پخش مستقیم عمده پوشاک',
    title: 'کلکسیون ترند لیور کالکشن',
    subtitle:
      'تأمین مستقیم تیشرت، کراپ، شلوار جاگر، دورس و هودی ویژه بوتیک‌ها، فروشگاه‌ها و آنلاین‌شاپ‌ها — استایل روز، مستقیم از خط تولید',
    ctaLabel: 'مشاهده هودی پرفروش',
    targetProductId: 'lior-hoodie-boxy',
    image: heroShowroomImg,
    gradientBg: 'from-[#141416] via-[#1f1d1a] to-[#2c251d]',
  },
  {
    id: 'slide-dors-hoodie',
    eyebrow: 'پاییز و زمستان در ویترین شما',
    title: 'دورس و هودی‌های باکسی سه‌نخ',
    subtitle:
      'الگوی اورسایز، رنگ‌بندی خنثی و سنگ‌شور آماده عرضه در پک‌های سایزبندی‌شده برای همکاران پوشاک',
    ctaLabel: 'مشاهده دورس و هودی',
    targetProductId: 'lior-dors-crewneck',
    image: boxyHoodieImg,
    gradientBg: 'from-[#141416] via-[#1c222b] to-[#25262b]',
  },
  {
    id: 'slide-casual-daily',
    eyebrow: 'خط تولید اسپرت و کژوال روزمره',
    title: 'تیشرت، کراپ و شلوار جاگر',
    subtitle:
      'تنوع مدل و رنگ‌های پرطرفدار با قابلیت ست‌فروشی سریع برای فروشگاه‌های آنلاین و حضوری',
    ctaLabel: 'مشاهده تیشرت و جاگر',
    targetCategory: 'tshirts',
    image: crewneckDorsImg,
    gradientBg: 'from-[#191714] via-[#2b231b] to-[#141416]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-tshirts',
    tag: 'استایل کژوال',
    title: 'تیشرت‌های باکسی و روزمره',
    subtitle: 'رنگ‌بندی پرکاربرد در پک ۶ عددی',
    categoryId: 'tshirts',
    image: oversizedTshirtImg,
    surfaceGradient: 'from-[#18181b] via-[#252422] to-[#3a2e22]',
  },
  {
    id: 'quad-crops',
    tag: 'ترند فصل',
    title: 'کراپ‌های کبریتی و رگلان',
    subtitle: 'مناسب ست با جاگر و استایل اسپرت',
    categoryId: 'crops',
    image: ribbedCropImg,
    surfaceGradient: 'from-[#1c211c] via-[#272f26] to-[#363b2e]',
  },
  {
    id: 'quad-joggers',
    tag: 'اسپرت و راحت',
    title: 'شلوار جاگر و کارگو',
    subtitle: 'کمرکش و دمپا کشبافت',
    categoryId: 'joggers',
    image: cargoJoggerImg,
    surfaceGradient: 'from-[#17191d] via-[#242830] to-[#33363e]',
  },
  {
    id: 'quad-hoodies',
    tag: 'پرفروش پاییزه',
    title: 'هودی و دورس سه‌نخ',
    subtitle: 'برش اورسایز و یقه ایستاده',
    categoryId: 'hoodies',
    image: boxyHoodieImg,
    surfaceGradient: 'from-[#1a1816] via-[#2d251d] to-[#463626]',
  },
];

export const STYLE_LINES_ROW_1: StyleLineCard[] = [
  { id: 'sl-oversize', name: 'Oversized Cut', subtitle: 'الگوی باکسی و سرشانه افتاده' },
  { id: 'sl-casual', name: 'Daily Casual', subtitle: 'پوشاک راحت و کاربردی روزمره' },
  { id: 'sl-sport', name: 'Sport & Athleisure', subtitle: 'ست‌های جاگر، کراپ و هودی' },
  { id: 'sl-fleece', name: 'Heavy Fleece', subtitle: 'دورس و هودی گرماژ بالا' },
  { id: 'sl-ribbed', name: 'Ribbed Cotton', subtitle: 'بافت کبریتی و یقه کشبافت' },
  { id: 'sl-boutique', name: 'Boutique Ready', subtitle: 'پک سایزبندی‌شده ویژه بوتیک' },
];

export const STYLE_LINES_ROW_2: StyleLineCard[] = [
  { id: 'sl-stonewash', name: 'Stone Wash', subtitle: 'طیف رنگ‌های ذغالی و خاکی' },
  { id: 'sl-streetwear', name: 'Streetwear Line', subtitle: 'طراحی مطابق ترندهای روز' },
  { id: 'sl-direct', name: 'Direct Production', subtitle: 'تولید و پخش مستقیم عمده' },
  { id: 'sl-neutral', name: 'Neutral Palette', subtitle: 'رنگ‌های بژ، استخوانی و اسلیت' },
  { id: 'sl-sets', name: 'Co-ord Sets', subtitle: 'تیشرت و دورس هم‌ست با جاگر' },
  { id: 'sl-online', name: 'Online Shop Pack', subtitle: 'چیدمان سریع برای فروش آنلاین' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-tshirts-crops',
    title: 'تیشرت‌های باکسی و کراپ‌های ترند',
    subtitle: 'مدل‌های روزمره، سنگ‌شور و کبریتی ویژه آنلاین‌شاپ‌ها',
    categoryId: 'tshirts',
    image: oversizedTshirtImg,
  },
  {
    id: 'spot-hoodies-dors',
    title: 'هودی، دورس و شلوار جاگر عمده',
    subtitle: 'الگوی استاندارد بوتیکی با تنوع رنگ‌های خنثی و پرطرفدار',
    categoryId: 'sweatshirts',
    image: crewneckDorsImg,
  },
];
