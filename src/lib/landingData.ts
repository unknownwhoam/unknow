type Feature = {
  title: string;
  description: string;
  icon: string;
};

type Category = {
  name: string;
  description: string;
  accent: string;
};

type Deal = {
  title: string;
  description: string;
  discount: string;
  price: string;
};

type BlogPost = {
  title: string;
  tag: string;
  date: string;
  excerpt: string;
};

export const heroContent = {
  title: "از بازی تا پرداخت ارزی",
  subtitle: "همه خریدها و اشتراک‌های دیجیتال را در یک پلتفرم امن و سریع تجربه کنید.",
  primaryAction: "مشاهده محصولات",
  secondaryAction: "درخواست مشاوره",
  stats: [
    { label: "محصولات فعال", value: "120+" },
    { label: "کاربران راضی", value: "45K+" },
    { label: "پشتیبانی 24/7", value: "آنلاین" },
  ],
};

export const featureList: Feature[] = [
  {
    title: "پرداخت امن",
    description: "اتصال مستقیم به درگاه‌های معتبر برای تراکنش‌های بدون دغدغه.",
    icon: "🔐",
  },
  {
    title: "تحویل سریع",
    description: "تحویل فوری کدها و اشتراک‌ها پس از تکمیل سفارش.",
    icon: "⚡",
  },
  {
    title: "پشتیبانی تخصصی",
    description: "تیم پشتیبانی حرفه‌ای برای راهنمایی در تمام مراحل خرید.",
    icon: "🎧",
  },
];

export const categoryList: Category[] = [
  {
    name: "بازی‌های کنسول",
    description: "کلکسیون کامل PS5، PS4 و Xbox با تخفیف‌های لحظه‌ای.",
    accent: "from-purple-500 via-purple-400 to-pink-400",
  },
  {
    name: "گیفت کارت‌ها",
    description: "گیفت کارت‌های جهانی استیم، پلی‌استیشن، اپل و گوگل.",
    accent: "from-emerald-500 via-emerald-400 to-lime-400",
  },
  {
    name: "اشتراک‌های پرمیوم",
    description: "اکانت‌های هوش مصنوعی، موسیقی و آموزشی برای کاربران حرفه‌ای.",
    accent: "from-orange-500 via-amber-400 to-yellow-400",
  },
  {
    name: "بازی‌های PC",
    description: "دسترسی سریع به جدیدترین بازی‌های استیم و اوریجین.",
    accent: "from-sky-500 via-sky-400 to-cyan-400",
  },
];

export const dealList: Deal[] = [
  {
    title: "Battlefield 6 Phantom",
    description: "نسخه‌های ظرفیت 1 تا 3 برای PS5 با تحویل آنی.",
    discount: "7%",
    price: "1,200,000 تومان",
  },
  {
    title: "اشتراک PS Plus Essential",
    description: "فعال‌سازی فوری برای اکانت‌های شخصی و ظرفیت 2 و 3.",
    discount: "26%",
    price: "850,000 تومان",
  },
  {
    title: "اشتراک ChatGPT",
    description: "نسخه‌های پلاس و پرو بر روی ایمیل شخصی شما.",
    discount: "15%",
    price: "2,431,000 تومان",
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "بازی‌هایی که می‌توانیم تا زمان عرضه GTA VI بازی کنیم",
    tag: "گیم",
    date: "20 مرداد 1404",
    excerpt: "معرفی بهترین بازی‌های جهان باز برای تجربه‌ای متفاوت تا زمان انتشار GTA VI.",
  },
  {
    title: "اخبار سیزن جدید کالاف دیوتی موبایل",
    tag: "گیم",
    date: "29 خرداد 1402",
    excerpt: "مروری بر تغییرات، آپدیت‌ها و جوایز فصل تازه Call of Duty Mobile.",
  },
  {
    title: "راهنمای انتخاب اشتراک‌های پرمیوم موسیقی",
    tag: "پرمیوم",
    date: "15 مهر 1403",
    excerpt: "بررسی مزایا و ویژگی‌های اشتراک‌های Spotify، Apple Music و Tidal.",
  },
];

