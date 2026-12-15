import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'hoodie'
  | 'dors'
  | 'tshirt'
  | 'crop'
  | 'jogger'
  | 'zip'
  | 'cargo'
  | 'boutique';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-hoodie',
    title: 'هودی باکسی',
    icon: 'hoodie',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'هودی اورسایز دورس سه‌نخ Boxy-01',
        caption: 'الگوی سرشانه افتاده با کلاه دولایه و کشبافت متراکم؛ آماده عرضه در پک‌های بوتیکی.',
        accentLabel: 'پرفروش پاییز',
        targetProductId: 'lior-hoodie-boxy',
        gradientClass: 'from-[#141416] via-[#262b35] to-[#141416]',
      },
      {
        id: 'st-1-2',
        headline: 'چیدمان رنگ‌های سرمه‌ای، ذغالی و بژ شنی',
        caption: 'انتخاب بسته‌بندی و مشاهده موجودی نمونه هر رنگ به‌صورت مجزا در صفحه محصول.',
        accentLabel: 'تنوع پک عمده',
        targetProductId: 'lior-hoodie-boxy',
        gradientClass: 'from-[#1b1815] via-[#34281d] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس پاییزه',
    icon: 'dors',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'دورس یقه گرد کلاسیک Studio-04',
        caption: 'فرم متعادل روزمره در رنگ‌های خنثی بژ شنی و طوسی ملانژ برای ویترین فروشگاه‌ها.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'lior-dors-crewneck',
        gradientClass: 'from-[#1c1915] via-[#362c20] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-tshirt',
    title: 'تیشرت باکسی',
    icon: 'tshirt',
    slides: [
      {
        id: 'st-3-1',
        headline: 'تیشرت سنگ‌شور و باکسی Core-240',
        caption: 'یقه ریب ضخیم و قواره ترند روز مناسب آنلاین‌شاپ‌های استریت‌ور و روزمره.',
        accentLabel: 'تولید مستقیم',
        targetProductId: 'lior-tshirt-heavy',
        gradientClass: 'from-[#18181b] via-[#2b2a27] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ ترند',
    icon: 'crop',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کراپ کبریتی اسپرت Rib-02',
        caption: 'طراحی شده برای ست‌شدن سریع با شلوارهای جاگر و فاق بلند در پک ۶ عددی.',
        accentLabel: 'مورد علاقه بوتیک‌ها',
        targetProductId: 'lior-crop-ribbed',
        gradientClass: 'from-[#181e18] via-[#2c3428] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-jogger',
    title: 'شلوار جاگر',
    icon: 'jogger',
    slides: [
      {
        id: 'st-5-1',
        headline: 'شلوار جاگر دورس Street-Fit',
        caption: 'کمر کشی بنددار و دمپای کشبافت در رنگ‌های پرفروش طوسی ملانژ و مشکی اسلیت.',
        accentLabel: 'اسپرت روزمره',
        targetProductId: 'lior-jogger-fleece',
        gradientClass: 'from-[#181a1f] via-[#272b33] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-zip',
    title: 'هودی زیپ‌دار',
    icon: 'zip',
    slides: [
      {
        id: 'st-6-1',
        headline: 'هودی زیپ‌دار لایه‌پوشی Urban-Zip',
        caption: 'گزینه مکمل برای ست‌کردن با تیشرت و کراپ در فروش فصلی فروشگاه‌ها.',
        accentLabel: 'کالکشن شهری',
        targetProductId: 'lior-hoodie-zip',
        gradientClass: 'from-[#16171a] via-[#2a2b30] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-cargo',
    title: 'جاگر کارگو',
    icon: 'cargo',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شلوار جاگر جیب‌دار Cargo-Walk',
        caption: 'جیب پاکتی جانبی با تن‌خور راحت استریت‌استایل در پک‌های ۴ عددی سایز کامل.',
        accentLabel: 'استایل خیابانی',
        targetProductId: 'lior-jogger-cargo',
        gradientClass: 'from-[#16171a] via-[#26262a] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-boutique',
    title: 'تأمین عمده',
    icon: 'boutique',
    slides: [
      {
        id: 'st-8-1',
        headline: 'دورس نیم‌زیپ Varsity-07 ویژه همکاران',
        caption: 'عرضه مستقیم پوشاک روز از خط تولید برای بوتیک‌ها، فروشگاه‌ها و عمده‌فروشان.',
        accentLabel: 'همکاری عمده',
        targetProductId: 'lior-dors-halfzip',
        gradientClass: 'from-[#161c18] via-[#28382e] to-[#141416]',
      },
    ],
  },
];
