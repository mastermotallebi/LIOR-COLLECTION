export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lior-collection',
  persianName: 'لیور کالکشن',
  latinName: 'LIOR COLLECTION',
  domainTitle: 'تولید و پخش عمده پوشاک',
  slogan: 'استایل روز، مستقیم از خط تولید',
  description:
    'پیش‌نمایش کاتالوگ تولید و پخش عمده لیور کالکشن — عرضه مستقیم تیشرت، کراپ، شلوار جاگر، دورس و هودی با استایل اسپرت، کژوال و روزمره ویژه بوتیک‌ها، فروشگاه‌های پوشاک، آنلاین‌شاپ‌ها و عمده‌فروشان.',
  previewNotice: 'پیش‌نمایش طراحی کاتالوگ؛ مدل‌ها، قیمت‌های پک و موجودی نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/912712225_17936806503420381_1363411620605329481_n_035155ff.jpg`,
  palette: {
    primary: '#7c5e3c',
    primaryHover: '#644a2e',
    primarySoft: 'rgba(124, 94, 60, 0.11)',
    secondary: '#2f5d4b',
    background: '#f6f4ef',
    surface: '#ffffff',
    surfaceAlt: '#ede9e0',
    text: '#141413',
    muted: '#635f57',
    border: '#e2ddd3',
    dark: '#141416',
    darkElevated: '#202024',
  },
  searchKeywords: [
    'تیشرت باکسی',
    'کراپ کبریتی',
    'شلوار جاگر',
    'دورس یقه گرد',
    'هودی اورسایز',
    'پک عمده بوتیک',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
