export type CategoryId =
  | 'all'
  | 'tshirts'
  | 'crops'
  | 'joggers'
  | 'sweatshirts'
  | 'hoodies';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمامی مدل‌های نمونه تولید و پخش عمده لیور کالکشن',
  },
  {
    id: 'tshirts',
    title: 'تیشرت',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های باکسی، لانگ و روزمره با پارچه پنبه سوپر نخ',
  },
  {
    id: 'crops',
    title: 'کراپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌های کبریتی، رگلان و اسپرت منطبق با ترند روز',
  },
  {
    id: 'joggers',
    title: 'شلوار جاگر',
    shortTitle: 'جاگر',
    description: 'شلوارهای جاگر دورس و کارگو راحت برای استایل کژوال و اسپرت',
  },
  {
    id: 'sweatshirts',
    title: 'دورس',
    shortTitle: 'دورس',
    description: 'دورس‌های یقه گرد و نیم‌زیپ با دوخت صنعتی و گرماژ بالا',
  },
  {
    id: 'hoodies',
    title: 'هودی',
    shortTitle: 'هودی',
    description: 'هودی‌های اورسایز و زیپ‌دار سه‌نخ ویژه تأمین بوتیک‌ها',
  },
];
