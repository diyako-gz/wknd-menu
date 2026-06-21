"use client";

import React, { useState, useEffect, useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  Coffee,
  Drumstick,
  CupSoda,
  Martini,
  Blender,
  Sandwich,
  Cookie,
  ArrowUp,
  Sparkles,
  Link,
  Globe,
  Mail,
  MapPin,
  Clock,
  Sun,
  Moon,
  Zap,
  Milk,
  IceCream2,
  Beaker,
  Candy,
  CandyCane,
  Flame,
  Snowflake,
  Cherry,
  Palmtree,
  Wheat,
  CakeSlice,
  Leaf,
  Sprout,
  Citrus,
  Droplets,
  Wand2,
  Crown,
  type LucideIcon,
} from "lucide-react";

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | boolean | undefined)[]) {
  return twMerge(clsx(inputs));
}

type MenuItem = {
  id: number;
  name: string;
  price: number;
  desc: string;
  image: string;
  blendPrices?: Record<
    "5050" | "7030" | "100",
    { single: number; double: number }
  >;
  hasDoubleOption?: boolean;
};

type Category = {
  id: number;
  title: string;
  icon: React.ReactNode;
  items: MenuItem[];
};

type BlendKey = "5050" | "7030" | "100";

interface TasteBadgeDef {
  label: string;
  icon: LucideIcon;
  darkColor: string;
  darkBg: string;
  darkBorder: string;
  lightColor: string;
  lightBg: string;
  lightBorder: string;
}

const TASTE_BADGES: Record<string, TasteBadgeDef> = {
  chocolaty: {
    label: "شکلاتی",
    icon: Cookie,
    darkColor: "text-amber-400",
    darkBg: "bg-amber-950/40",
    darkBorder: "border-amber-800/30",
    lightColor: "text-amber-800",
    lightBg: "bg-amber-50",
    lightBorder: "border-amber-200",
  },
  coffee: {
    label: "قهوه",
    icon: Coffee,
    darkColor: "text-orange-400",
    darkBg: "bg-orange-950/40",
    darkBorder: "border-orange-800/30",
    lightColor: "text-orange-800",
    lightBg: "bg-orange-50",
    lightBorder: "border-orange-200",
  },
  milky: {
    label: "شیر",
    icon: Milk,
    darkColor: "text-stone-300",
    darkBg: "bg-stone-900/40",
    darkBorder: "border-stone-700/30",
    lightColor: "text-stone-600",
    lightBg: "bg-stone-50",
    lightBorder: "border-stone-200",
  },
  creamy: {
    label: "کرمی",
    icon: IceCream2,
    darkColor: "text-yellow-200",
    darkBg: "bg-yellow-950/30",
    darkBorder: "border-yellow-800/25",
    lightColor: "text-yellow-800",
    lightBg: "bg-yellow-50",
    lightBorder: "border-yellow-200",
  },
  bitter: {
    label: "تلخ",
    icon: Beaker,
    darkColor: "text-zinc-300",
    darkBg: "bg-zinc-800/50",
    darkBorder: "border-zinc-600/30",
    lightColor: "text-zinc-700",
    lightBg: "bg-zinc-100",
    lightBorder: "border-zinc-300",
  },
  sweet: {
    label: "شیرین",
    icon: Candy,
    darkColor: "text-amber-300",
    darkBg: "bg-amber-950/30",
    darkBorder: "border-amber-700/25",
    lightColor: "text-amber-700",
    lightBg: "bg-amber-50",
    lightBorder: "border-amber-200",
  },
  spicy: {
    label: "ادویه‌ای",
    icon: Flame,
    darkColor: "text-red-400",
    darkBg: "bg-red-950/40",
    darkBorder: "border-red-800/30",
    lightColor: "text-red-700",
    lightBg: "bg-red-50",
    lightBorder: "border-red-200",
  },
  warm: {
    label: "گرم",
    icon: Sun,
    darkColor: "text-orange-400",
    darkBg: "bg-orange-950/35",
    darkBorder: "border-orange-700/25",
    lightColor: "text-orange-700",
    lightBg: "bg-orange-50",
    lightBorder: "border-orange-200",
  },
  cool: {
    label: "خنک",
    icon: Snowflake,
    darkColor: "text-cyan-400",
    darkBg: "bg-cyan-950/40",
    darkBorder: "border-cyan-800/30",
    lightColor: "text-cyan-700",
    lightBg: "bg-cyan-50",
    lightBorder: "border-cyan-200",
  },
  fruity: {
    label: "میوه‌ای",
    icon: Cherry,
    darkColor: "text-pink-400",
    darkBg: "bg-pink-950/40",
    darkBorder: "border-pink-800/30",
    lightColor: "text-pink-700",
    lightBg: "bg-pink-50",
    lightBorder: "border-pink-200",
  },
  tropical: {
    label: "استوایی",
    icon: Palmtree,
    darkColor: "text-yellow-400",
    darkBg: "bg-yellow-950/40",
    darkBorder: "border-yellow-700/30",
    lightColor: "text-yellow-700",
    lightBg: "bg-yellow-50",
    lightBorder: "border-yellow-200",
  },
  nutty: {
    label: "آجیلی",
    icon: Wheat,
    darkColor: "text-yellow-600",
    darkBg: "bg-yellow-950/35",
    darkBorder: "border-yellow-800/25",
    lightColor: "text-yellow-800",
    lightBg: "bg-yellow-50",
    lightBorder: "border-yellow-200",
  },
  caramel: {
    label: "کاراملی",
    icon: CandyCane,
    darkColor: "text-amber-400",
    darkBg: "bg-amber-950/40",
    darkBorder: "border-amber-700/30",
    lightColor: "text-amber-800",
    lightBg: "bg-amber-50",
    lightBorder: "border-amber-200",
  },
  dessert: {
    label: "دسرگونه",
    icon: CakeSlice,
    darkColor: "text-rose-400",
    darkBg: "bg-rose-950/40",
    darkBorder: "border-rose-800/30",
    lightColor: "text-rose-700",
    lightBg: "bg-rose-50",
    lightBorder: "border-rose-200",
  },
  herbal: {
    label: "گیاهی",
    icon: Leaf,
    darkColor: "text-emerald-400",
    darkBg: "bg-emerald-950/40",
    darkBorder: "border-emerald-800/30",
    lightColor: "text-emerald-700",
    lightBg: "bg-emerald-50",
    lightBorder: "border-emerald-200",
  },
  matcha: {
    label: "ماچا",
    icon: Leaf,
    darkColor: "text-emerald-400",
    darkBg: "bg-emerald-950/40",
    darkBorder: "border-emerald-800/30",
    lightColor: "text-emerald-700",
    lightBg: "bg-emerald-50",
    lightBorder: "border-emerald-200",
  },
  minty: {
    label: "نعنایی",
    icon: Sprout,
    darkColor: "text-green-400",
    darkBg: "bg-green-950/40",
    darkBorder: "border-green-800/30",
    lightColor: "text-green-700",
    lightBg: "bg-green-50",
    lightBorder: "border-green-200",
  },
  sour: {
    label: "ترش",
    icon: Citrus,
    darkColor: "text-lime-300",
    darkBg: "bg-lime-950/40",
    darkBorder: "border-lime-700/30",
    lightColor: "text-lime-700",
    lightBg: "bg-lime-50",
    lightBorder: "border-lime-200",
  },
  fizzy: {
    label: "گازدار",
    icon: Droplets,
    darkColor: "text-sky-400",
    darkBg: "bg-sky-950/40",
    darkBorder: "border-sky-800/30",
    lightColor: "text-sky-700",
    lightBg: "bg-sky-50",
    lightBorder: "border-sky-200",
  },
  fantasy: {
    label: "فانتزی",
    icon: Wand2,
    darkColor: "text-purple-400",
    darkBg: "bg-purple-950/40",
    darkBorder: "border-purple-800/30",
    lightColor: "text-purple-700",
    lightBg: "bg-purple-50",
    lightBorder: "border-purple-200",
  },
  classic: {
    label: "کلاسیک",
    icon: Crown,
    darkColor: "text-zinc-300",
    darkBg: "bg-zinc-800/40",
    darkBorder: "border-zinc-600/30",
    lightColor: "text-zinc-700",
    lightBg: "bg-zinc-100",
    lightBorder: "border-zinc-300",
  },
  citrus: {
    label: "مرکباتی",
    icon: Citrus,
    darkColor: "text-orange-300",
    darkBg: "bg-orange-950/35",
    darkBorder: "border-orange-700/25",
    lightColor: "text-orange-700",
    lightBg: "bg-orange-50",
    lightBorder: "border-orange-200",
  },
  energizing: {
    label: "انرژی‌بخش",
    icon: Zap,
    darkColor: "text-yellow-400",
    darkBg: "bg-yellow-950/35",
    darkBorder: "border-yellow-700/25",
    lightColor: "text-yellow-700",
    lightBg: "bg-yellow-50",
    lightBorder: "border-yellow-200",
  },
  chicken: {
    label: "سس پستو",
    icon: Drumstick,
    darkColor: "text-yellow-400",
    darkBg: "bg-yellow-950/35",
    darkBorder: "border-yellow-700/25",
    lightColor: "text-yellow-700",
    lightBg: "bg-yellow-50",
    lightBorder: "border-yellow-200",
  },
  savory: {
    label: "خوش‌طعم",
    icon: Sandwich,
    darkColor: "text-orange-300",
    darkBg: "bg-orange-950/35",
    darkBorder: "border-orange-700/25",
    lightColor: "text-orange-700",
    lightBg: "bg-orange-50",
    lightBorder: "border-orange-200",
  },
  sandwich: {
    label: "سس رومسکو",
    icon: Wheat,
    darkColor: "text-amber-300",
    darkBg: "bg-amber-950/30",
    darkBorder: "border-amber-700/25",
    lightColor: "text-amber-700",
    lightBg: "bg-amber-50",
    lightBorder: "border-amber-200",
  },
};

const TASTE_RULES: { keyword: string; badge: string }[] = [
  { keyword: "بادام زمینی", badge: "nutty" },
  { keyword: "توت فرنگی", badge: "fruity" },
  { keyword: "توت‌فرنگی", badge: "fruity" },
  { keyword: "میوه‌ای", badge: "fruity" },
  { keyword: "میوه ای", badge: "fruity" },
  { keyword: "ریزمیوه", badge: "fruity" },
  { keyword: "شاتوت", badge: "fruity" },
  { keyword: "بلکبری", badge: "fruity" },
  { keyword: "آلبالو", badge: "sour" },
  { keyword: "مرکبات", badge: "citrus" },
  { keyword: "لیمو", badge: "citrus" },
  { keyword: "شکلات", badge: "chocolaty" },
  { keyword: "شکالت", badge: "chocolaty" },
  { keyword: "کاکائو", badge: "chocolaty" },
  { keyword: "اسپرسو", badge: "coffee" },
  { keyword: "قهوه", badge: "coffee" },
  { keyword: "کافئین", badge: "energizing" },
  { keyword: "انرژی", badge: "energizing" },
  { keyword: "بیدارکننده", badge: "energizing" },
  { keyword: "شیری", badge: "milky" },
  { keyword: "شیر", badge: "milky" },
  { keyword: "خامه", badge: "creamy" },
  { keyword: "کرمی", badge: "creamy" },
  { keyword: "غلیظ", badge: "creamy" },
  { keyword: "مخملی", badge: "creamy" },
  { keyword: "تلخ", badge: "bitter" },
  { keyword: "شیرین", badge: "sweet" },
  { keyword: "شیرینی", badge: "sweet" },
  { keyword: "ادویه", badge: "spicy" },
  { keyword: "تند", badge: "spicy" },
  { keyword: "ماسالا", badge: "spicy" },
  { keyword: "دارچین", badge: "spicy" },
  { keyword: "داغ", badge: "warm" },
  { keyword: "گرم", badge: "warm" },
  { keyword: "خنک", badge: "cool" },
  { keyword: "سرد", badge: "cool" },
  { keyword: "یخ", badge: "cool" },
  { keyword: "استوایی", badge: "tropical" },
  { keyword: "آناناس", badge: "tropical" },
  { keyword: "نارگیل", badge: "tropical" },
  { keyword: "انبه", badge: "tropical" },
  { keyword: "پسته", badge: "nutty" },
  { keyword: "فندق", badge: "nutty" },
  { keyword: "آجیلی", badge: "nutty" },
  { keyword: "کارامل", badge: "caramel" },
  { keyword: "تافی", badge: "caramel" },
  { keyword: "لوتوس", badge: "caramel" },
  { keyword: "بیسکوییت", badge: "dessert" },
  { keyword: "دسر", badge: "dessert" },
  { keyword: "تیرامیسو", badge: "dessert" },
  { keyword: "بستنی", badge: "dessert" },
  { keyword: "اورئو", badge: "dessert" },
  { keyword: "دمنوش", badge: "herbal" },
  { keyword: "گیاهی", badge: "herbal" },
  { keyword: "معطر", badge: "herbal" },
  { keyword: "چای", badge: "herbal" },
  { keyword: "ماچا", badge: "matcha" },
  { keyword: "نعنا", badge: "minty" },
  { keyword: "ترش", badge: "sour" },
  { keyword: "ملس", badge: "sour" },
  { keyword: "گازدار", badge: "fizzy" },
  { keyword: "فانتزی", badge: "fantasy" },
  { keyword: "خاص", badge: "fantasy" },
  { keyword: "متمایز", badge: "fantasy" },
  { keyword: "کلاسیک", badge: "classic" },
  { keyword: "اصیل", badge: "classic" },
  { keyword: "نوستالژیک", badge: "classic" },
  { keyword: "فوم", badge: "milky" },
  { keyword: "توت قرمز", badge: "fruity" },
  { keyword: "بوقلمون", badge: "chicken" },
  { keyword: "پستو", badge: "savory" },
  { keyword: "کاپو", badge: "savory" },
  { keyword: "رومسکو", badge: "savory" },
  { keyword: "چاپاتا", badge: "sandwich" },
];

function getTasteBadges(item: MenuItem): TasteBadgeDef[] {
  const text = (item.name + " " + item.desc).toLowerCase();
  const matched = new Set<string>();
  const result: TasteBadgeDef[] = [];

  for (const rule of TASTE_RULES) {
    if (text.includes(rule.keyword) && !matched.has(rule.badge)) {
      matched.add(rule.badge);
      const def = TASTE_BADGES[rule.badge];
      if (def) result.push(def);
      if (result.length >= 2) break;
    }
  }

  if (result.length === 0) {
    const keys = Object.keys(TASTE_BADGES);
    const fallbackKey = keys[item.id % keys.length];
    const def = TASTE_BADGES[fallbackKey];
    if (def) result.push(def);
  }

  return result;
}

const blendConfig: Record<
  BlendKey,
  {
    label: string;
    sub: string;
    multiplier: number;
    color: string;
    darkColor: string;
    desc: string;
    profile: { body: number; acidity: number; aroma: number };
  }
> = {
  "5050": {
    label: "50 / 50",
    sub: "Balanced Blend",
    multiplier: 1.0,
    color: "#71717a",
    darkColor: "#a1a1aa",
    desc: "ترکیب متعادل روبوستا و عربیکا — بدنه قوی، اسیدیته ملایم، کافئین بالا.",
    profile: { body: 90, acidity: 40, aroma: 65 },
  },
  "7030": {
    label: "70 / 30",
    sub: "High Robusta",
    multiplier: 1.18,
    color: "#92400e",
    darkColor: "#d97706",
    desc: "۷۰٪ روبوستا، ۳۰٪ عربیکا — عطر پیچیده، نت‌های میوه‌ای و اسیدیته روشن.",
    profile: { body: 65, acidity: 70, aroma: 85 },
  },
  "100": {
    label: "100%",
    sub: "Pure Arabica",
    multiplier: 1.35,
    color: "#166534",
    darkColor: "#4ade80",
    desc: "خالص‌ترین عربیکا — طعم ظریف، گل‌های بهاری، اسیدیته شفاف و تجربه‌ای ممتاز.",
    profile: { body: 45, acidity: 95, aroma: 100 },
  },
};

const shotConfig = {
  single: {
    label: "Single",
    labelFa: "تک شات",
    icon: <Coffee className="w-5 h-3" />,
    multiplier: 1.0,
  },
  double: {
    label: "Double",
    labelFa: "دبل شات",
    icon: (
      <>
        <Coffee className="w-6 h-3" /> <Coffee className="w-6 h-3" />{" "}
      </>
    ),
    multiplier: 1.22,
  },
};

const categories: Category[] = [
  {
    id: 1,
    title: "کافی بار گرم",
    icon: <Coffee className="w-5 h-5" />,
    items: [
      {
        id: 37,
        name: "آمریکانو",
        price: 150000,
        desc: "ترکیب اسپرسو با آب جوش؛ طعم اصیل قهوه را با شدتی ملایم‌تر و غلظتی روان‌تر به شما ارائه می‌دهد",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 150000, double: 165000 },
          "100": { single: 180000, double: 195000 },
          "7030": { single: 130000, double: 145000 },
        },
      },
      {
        id: 38,
        name: "اسپرسو",
        price: 150000,
        desc: "عصاره خالص قهوه با طعمی قوی، تلخ و لایه‌ای از کرمای غلیظ؛ گزینه‌ای ایده‌آل برای یک انرژی آنی",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 150000, double: 165000 },
          "100": { single: 180000, double: 195000 },
          "7030": { single: 130000, double: 145000 },
        },
      },
      {
        id: 39,
        name: "اسپرسو رومانو",
        price: 185000,
        desc: "یک شات اسپرسوی کلاسیک همراه با نت‌های تازه و مرکبات لیمو؛ برای تجربه‌ای متمایز و شاداب‌کننده",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 185000, double: 200000 },
          "100": { single: 215000, double: 230000 },
          "7030": { single: 165000, double: 180000 },
        },
      },
      {
        id: 40,
        name: "کورتادو",
        price: 170000,
        desc: "نسبت برابر اسپرسو و شیر گرم؛ نوشیدنی کوتاه‌قامت با طعم قوی قهوه و تلخی ملایم‌شده",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 170000, double: 185000 },
          "100": { single: 200000, double: 215000 },
          "7030": { single: 150000, double: 165000 },
        },
      },
      {
        id: 41,
        name: "لاته",
        price: 195000,
        desc: "نوشیدنی ملایم و شیری بر پایه اسپرسو با فوم نرم و ابریشمی؛ مناسب برای کسانی که طعم قهوه را ملایم می‌پسندند",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 195000, double: 210000 },
          "100": { single: 225000, double: 240000 },
          "7030": { single: 175000, double: 190000 },
        },
      },
      {
        id: 42,
        name: "کاپوچینو",
        price: 195000,
        desc: "ترکیب استاندارد اسپرسو، شیر گرم و لایه‌ای ضخیم از فوم شیر؛ بافتی سبک و طعمی کلاسیک",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 195000, double: 210000 },
          "100": { single: 225000, double: 240000 },
          "7030": { single: 175000, double: 190000 },
        },
      },
      {
        id: 43,
        name: "کارامل ماکیاتو",
        price: 245000,
        desc: "طعم مشهود شیر و فوم کاراملی که با تلخی اسپرسو متعادل شده است؛ گزینه‌ای شیرین و عام‌پسند",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 245000, double: 260000 },
          "100": { single: 275000, double: 290000 },
          "7030": { single: 225000, double: 240000 },
        },
      },
      {
        id: 44,
        name: "موکا",
        price: 245000,
        desc: "تلاقی شیرین و جذاب سیروپ شکلات غلیظ، اسپرسوی پرانرژی و شیر فوم گرفته شده.",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 245000, double: 260000 },
          "100": { single: 275000, double: 290000 },
          "7030": { single: 225000, double: 240000 },
        },
      },
    ],
  },
  {
    id: 2,
    title: "کافی بار سرد",
    icon: <CupSoda className="w-5 h-5" />,
    items: [
      {
        id: 45,
        name: "آیس آمریکانو",
        price: 155000,
        desc: "ترکیب اسپرسو و آب سرد روی تکه‌های یخ؛ نوشیدنی سبک، خنک و کاملاً کم‌کالری برای رفع تشنگی",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 155000, double: 170000 },
          "100": { single: 185000, double: 200000 },
          "7030": { single: 135000, double: 150000 },
        },
      },
      {
        id: 46,
        name: "کن هیلو",
        price: 155000,
        desc: "یک شات اسپرسوی داغ که مستقیماً روی یخ سرو می‌شود؛ برای کسانی که قهوه سرد قوی و بدون شیر می‌خواهند",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 170000, double: 170000 },
          "100": { single: 200000, double: 200000 },
          "7030": { single: 150000, double: 150000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 47,
        name: "آیس رومانو",
        price: 185000,
        desc: "طعم قوی و تلخ اسپرسوی سرد که با خنکی یخ و نت مرکباتی لیمو، حسی بسیار تازه به همراه دارد",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 185000, double: 200000 },
          "100": { single: 215000, double: 230000 },
          "7030": { single: 165000, double: 180000 },
        },
      },
      {
        id: 48,
        name: "آیس لاته",
        price: 200000,
        desc: "ترکیب خنک شیر و اسپرسو روی یخ؛ بافتی روان، ملایم و بسیار گوارا برای روزهای گرم",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 200000, double: 215000 },
          "100": { single: 230000, double: 245000 },
          "7030": { single: 180000, double: 195000 },
        },
      },
      {
        id: 49,
        name: "آیس کارامل ماکیاتو",
        price: 250000,
        desc: "نسخه خنک کارامل ماکیاتو با لایه‌های جذاب شیر، یخ، سیروپ کارامل و اسپرسو",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 250000, double: 265000 },
          "100": { single: 280000, double: 295000 },
          "7030": { single: 230000, double: 245000 },
        },
      },
      {
        id: 50,
        name: "آیس موکا",
        price: 250000,
        desc: "نوشیدنی خنک، شیرین و شکلاتی بر پایه اسپرسو و شیر سرد؛ یک انتخاب لذیذ و انرژی‌بخش",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 250000, double: 265000 },
          "100": { single: 280000, double: 295000 },
          "7030": { single: 230000, double: 245000 },
        },
      },
      {
        id: 51,
        name: "ویرجین بیلز",
        price: 270000,
        desc: "یک ترکیب خنک، غنی و کاراملی که طعم‌های عمیق شکلاتی را با لایه‌ای از عطر کلاسیک در کنار قهوه همراه کرده است",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 285000, double: 285000 },
          "100": { single: 315000, double: 315000 },
          "7030": { single: 265000, double: 265000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 52,
        name: "کاپاچیلو",
        price: 270000,
        desc: "نسخه‌ای دسرگونه، بسیار غلیظ‌تر و کرمی از نوشیدنی شیری-شکلاتی که خنکی فوق‌العاده‌ای به همراه دارد",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 285000, double: 285000 },
          "100": { single: 315000, double: 315000 },
          "7030": { single: 265000, double: 265000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 53,
        name: "اورنج کافی",
        price: 270000,
        desc: "تلفیقی هیجان انگیز و مرکباتی از ترشی و  شیرینی طبیعی پرتقال در تلاقی با تلخی و انرژی قهوه",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 295000, double: 295000 },
          "100": { single: 325000, double: 325000 },
          "7030": { single: 275000, double: 275000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 54,
        name: "آیس آمریکانو ویکند",
        price: 255000,
        desc: "نوشیدنی خنک، متفاوت و میوه‌ای بر پایه قهوه؛ دارای عطر گرم دارچین و طعمی متمایز و شاداب‌کننده",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 255000, double: 255000 },
          "100": { single: 285000, double: 285000 },
          "7030": { single: 235000, double: 235000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 55,
        name: "آیس موکا توت فرنگی",
        price: 290000,
        desc: "نوشیدنی سرد و فانتزی با ترکیب طعم شکلات، نت‌های میوه‌ای و تازه در کنار تلخی ملایم قهوه",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 290000, double: 290000 },
          "100": { single: 320000, double: 320000 },
          "7030": { single: 270000, double: 270000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 56,
        name: "آفوگاتو",
        price: 235000,
        desc: "تلاقی جذاب بستنی وانیل خنک و اسپرسوی داغ؛ دسر-نوشیدنی‌ای با بافت کرمی و کنتراست دما",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 235000, double: 235000 },
          "100": { single: 265000, double: 265000 },
          "7030": { single: 215000, double: 215000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 57,
        name: "پیناکافی",
        price: 315000,
        desc: "تجربه‌ای استوایی و کرمی؛ ترکیب بینظیر عطر آناناس و نارگیل با گیرایی و تلخی جذاب قهوه",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 315000, double: 315000 },
          "100": { single: 345000, double: 345000 },
          "7030": { single: 295000, double: 295000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 58,
        name: "A COFFEE",
        price: 295000,
        desc: "نوشیدنی گازدار، بسیار خنک و چندلایه با طعم‌های میوه‌ای و لوکس استوایی و سرخ در کنار انرژی قهوه",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 295000, double: 295000 },
          "100": { single: 325000, double: 325000 },
          "7030": { single: 275000, double: 275000 },
        },
        hasDoubleOption: false,
      },
      {
        id: 59,
        name: "1999",
        price: 200000,
        desc: "نوشیدنی چندلایه و خاص با عطر گیاهی و سنتی که طعم شیری میوه‌های استوایی را با انرژی قهوه پیوند می‌زند",
        image: "/img/dark-logo.PNG",
        blendPrices: {
          "5050": { single: 200000, double: 200000 },
          "100": { single: 230000, double: 230000 },
          "7030": { single: 185000, double: 185000 },
        },
        hasDoubleOption: false,
      },
    ],
  },
  {
    id: 10,
    title: "ماکتیل ها",
    icon: <Martini className="w-5 h-5" />,
    items: [
      {
        id: 22,
        name: "پشن کولا",
        price: 285000,
        desc: "یک ماکتیل خنک، گازدار و چندلایه که با ترکیب طعم‌های استوایی و نت‌های سرخ میوه‌ای، حس تازگی فوق‌العاده‌ای به شما می‌دهد",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 23,
        name: "موهیتو کلاسیک",
        price: 215000,
        desc: "کلاسیک‌ترین نوشیدنی خنک تابستانی؛ با طعم قوی و بسیار شاداب‌کننده مرکبات تازه و برگ نعنا روی تکه‌های یخ",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 24,
        name: "لیموناد کلاسیک",
        price: 215000,
        desc: "نوشیدنی اصیل، گازدار و به شدت خنک با تلخی ملایم و جذاب مرکبات که بهترین انتخاب برای روزهای گرم است",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 25,
        name: "لیمو نعنا",
        price: 215000,
        desc: "نوشیدنی بسیار روان، معطر و خنک با پایه طعمی مرکبات و نعنا تازه بدون حس گازدار بودن؛ مناسب برای رفع عطش",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 26,
        name: "لمون گوآوا",
        price: 215000,
        desc: "تجربه‌ای استوایی و بسیار متمایز با طعمی میوه‌ای، کمی گازدار و عطر گیاه تازه که حس بسیار متفاوتی دارد",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 27,
        name: "فرد (FRED)",
        price: 285000,
        desc: "یک نوشیدنی شیری، کرمی و غنی با طعم غالب شکلات فندقی و عطر و بافت فوق‌العاده دسرگونه",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 28,
        name: "پرنسس",
        price: 275000,
        desc: "ماکتیلی فانتزی، خوشرنگ و گازدار با ترکیبی بالانس از طعم‌های میوه‌های خاص استوایی و نت‌های خنک",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 29,
        name: "رعنا",
        price: 215000,
        desc: "ماکتیلی جسورانه و خاص با طعم غالب سرخ میوه‌ای؛ ترکیبی هیجان‌انگیز از مزه ترش و شور با تزیینی کاملاً منحصربه‌فرد",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 30,
        name: "رد موهیتو",
        price: 225000,
        desc: "نسخه‌ای جذاب و میوه‌ای از موهیتوی کلاسیک که عطر نعنا و لیمو را با طعم شیرین و سرخ میوه‌ای ترکیب کرده است",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 31,
        name: "پیناکولادا",
        price: 265000,
        desc: "نوشیدنی استوایی، نرم و شیری با طعم غنی نارگیل و شیرین باطراوت آناناس؛ یادآور سواحل آفتابی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 32,
        name: "آیس چاکلت",
        price: 240000,
        desc: "نوشیدنی خنک، روان و شکالتی با شیرینیِ کاراملی جذاب و بافتی مخملی",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 3,
    title: "نوشیدنی های گرم",
    icon: <Coffee className="w-5 h-5" />,
    items: [
      {
        id: 6,
        name: "چای سیاه و انواع دمنوش",
        price: 120000,
        desc: "گلچینی از بهترین چای و دمنوشهای گیاهی و معطر؛ مناسب برای آرامش ذهنی و رفع خستگی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 73,
        name: "شیر کاکائو",
        price: 230000,
        desc: "طعم نوستالژیک، شیری و غلیظ شکلات کلاسیک که به صورت داغ و مخملی سرو می شود",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 8,
        name: "هات چاکلت",
        price: 230000,
        desc: "شکلات داغ غلیظ با طعم استاندارد و متعادل تلخ و شیرین؛ گزینه‌ای کلاسیک برای روزهای سرد",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 9,
        name: "وایت چاکلت",
        price: 230000,
        desc: "نوشیدنی داغ، غلیظ و کاملاً شیرین بر پایه شکلات سفید؛ با بافتی خامه‌ای و جذاب",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 10,
        name: "هات پینات (هات بادام زمینی)",
        price: 260000,
        desc: "نوشیدنی بسیار غلیظ، مقوی و پرانرژی؛ با طعم قوی و آجیلی بادام زمینی و شیرینی کنترل‌شده",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 11,
        name: "هات پسته",
        price: 335000,
        desc: "نوشیدنی لوکس و کرمی با طعم غنی و اصیل پسته؛ دارای بافتی سنگین، مغذی و متمایز",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 12,
        name: "چای ماسالا",
        price: 200000,
        desc: "نوشیدنی شیری و گرم با عطر قوی ادویه‌های شرقی؛ دارای طعمی گرم، کمی تند و بافتی مخملی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 13,
        name: "هات بیسکوییت (هات لوتوس)",
        price: 240000,
        desc: "نوشیدنی گرم و غلیظ با طعم مشخص بیسکوییت کاراملی؛ جذاب برای طرفداران طعم‌های فانتزی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 14,
        name: "پینات چاکلت",
        price: 280000,
        desc: "ترکیبی سنگین و فوق‌العاده لذیذ از تلخی شکلات داغ و بافت کرمی و آجیلی بادام زمینی؛ بسیار انرژی‌بخش",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 15,
        name: "ویکند چاکلت",
        price: 285000,
        desc: "ترکیب هوشمندانه تلخی و گیرایی اسپرسو در کنار شیرینی مخملی و خامه‌های شکلات سفید",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 16,
        name: "اسپرسولا",
        price: 285000,
        desc: "تلاقی هیجان‌انگیز ادویه‌های گرم شرقی ماسالا و اصالت و تلخی اسپرسو؛ یک نوشیدنی پرانرژی",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 4,
    title: "میلک شیک ها",
    icon: <CupSoda className="w-5 h-5" />,
    items: [
      {
        id: 16,
        name: "میلک شیک نوتلا",
        price: 320000,
        desc: "طعم قوی، اصیل و همه‌پسند شکلات فندقی نوتلا در بافتی کاملاً غلیظ و خنک",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 17,
        name: "میلک شیک پسته",
        price: 395000,
        desc: "گزینه‌ای لوکس و مغذی با طعم غنی و اصیل پسته و بافتی کاملاً کش‌دار و خامه‌ای",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 18,
        name: "میلک شیک بادام زمینی",
        price: 320000,
        desc: "شیکی بسیار مقوی، سنگین و پرانرژی با طعم قوی، نمکی-شیرین و آجیلی بادام زمینی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 19,
        name: "میلک شیک لوتوس",
        price: 320000,
        desc: "شیکی کرمی و خاص با طعم غلیظ و کاراملی بیسکوییت محبوب و نام‌آشنا",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 20,
        name: "میلک شیک شکلات",
        price: 290000,
        desc: "یک شات خالص از شکلات؛ غلیظ همراه با تکه‌های شکلات کرانچی و بافت خامه‌ای برای دوستداران شکلات",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 21,
        name: "میلک شیک توت فرنگی",
        price: 320000,
        desc: "کلاسیک، خنک و میوه‌ای؛ با بافتی لطیف، خامه‌ای و طعم شاداب‌کننده و طبیعی توت‌فرنگی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 22,
        name: "میلک شیک کارامل",
        price: 290000,
        desc: "شیک شیرین و روان با طعم و عطر کارامل تافی و بافت بستنی خامه‌ای",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 23,
        name: "میلک شیک اورئو",
        price: 290000,
        desc: "شیک غلیظ و کرمی همراه با تکه‌های کرانچی و جذاب بیسکوییت کاکائویی کرم‌دار",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 74,
        name: "میلک شیک تیرامیسو",
        price: 325000,
        desc: "دسر محبوب ایتالیایی در قالب شیکی غلیظ و کرمی؛ با عطر جذاب قهوه و اصالتِ خامه و بیسکوییت",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 5,
    title: "فراپه ها",
    icon: <Blender className="w-5 h-5" />,
    items: [
      {
        id: 59,
        name: "فراپه کوکی",
        price: 250000,
        desc: "نوشیدنی یخ‌زده، کرمی و بسیار خنک با بافت بیسکوییتی و شیرینی متعادل؛ یک دسر-نوشیدنی عالی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 60,
        name: "فراپاچینو",
        price: 270000,
        desc: "نوشیدنی برفی و یخی بر پایه قهوه دبل اسپرسو و شیرینی کارامل؛ فوق‌العاده خنک و بیدارکننده",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 61,
        name: "لیدی مارگاریتا",
        price: 250000,
        desc: "یک بمب ترش ملس و یخی؛ ترکیبی شاداب‌کننده از نت‌های سرخ میوه‌ای و لواشک با تعادل بستنی وانیلی",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 6,
    title: "اسموتی ها",
    icon: <Martini className="w-5 h-5" />,
    items: [
      {
        id: 62,
        name: "دژاوو",
        price: 275000,
        desc: "معجونی خنک و چندلایه از میوه‌های استوایی در تلاقی با ترشی عمیق ریزمیوه‌های سرخ و جنگلی",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 63,
        name: "مجیک بری",
        price: 300000,
        desc: "اسموتی شاداب‌کننده با عطر طبیعی مرکبات و ترکیب قوی شاتوت و بلک بری؛ بسیار خنک و سرشار از ویتامین",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 64,
        name: "تروپیکال",
        price: 325000,
        desc: "میکس خنک میوه های زرد و آفتابی و نت های هیجان انگیز استوایی",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 7,
    title: "قهوه دمی",
    icon: <Coffee className="w-5 h-5" />,
    items: [
      {
        id: 65,
        name: "کلد برو (Brew Cold)",
        price: 395000,
        desc: "قهوه سرد دم تخصصی با فرآیند عصاره‌گیری طولانی؛ دارای اسیدیته بسیار پایین، طعمی روان و کافئین بالا",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 66,
        name: "V60",
        price: 295000,
        desc: "قهوه‌ای شفاف و خالص با غلظت چای‌مانند؛ تمام نت‌های پنهان دانه قهوه را به وضوح حس خواهید کرد",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 8,
    title: "ماچا بار گرم",
    icon: <Coffee className="w-5 h-5" />,
    items: [
      {
        id: 67,
        name: "ماچا لاته",
        price: 190000,
        desc: "ترکیب اصالت چای ماچا با سیروپ های تخصصی برای کسانی که طعمی شیرینتر و فانتزیتر از ماچا میخواهند",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 68,
        name: "ماچا وانیل",
        price: 240000,
        desc: "ترکیب اصالت چای ماچا با سیروپ های تخصصی برای کسانی که طعمی شیرینتر و فانتزیتر از ماچا میخواهند",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 69,
        name: "ماچا کارامل",
        price: 240000,
        desc: "ترکیب اصالت چای ماچا با سیروپ های تخصصی برای کسانی که طعمی شیرینتر و فانتزیتر از ماچا میخواهند",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 70,
        name: "ماچا نارگیل",
        price: 240000,
        desc: "ترکیب اصالت چای ماچا با سیروپ های تخصصی برای کسانی که طعمی شیرینتر و فانتزیتر از ماچا میخواهند",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 71,
        name: "ماچا فندق",
        price: 240000,
        desc: "ترکیب اصالت چای ماچا با سیروپ های تخصصی برای کسانی که طعمی شیرینتر و فانتزیتر از ماچا میخواهند",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 72,
        name: "ماچا توت فرنگی",
        price: 240000,
        desc: "ترکیب اصالت چای ماچا با سیروپ های تخصصی برای کسانی که طعمی شیرینتر و فانتزیتر از ماچا میخواهند",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 9,
    title: "ماچا بار سرد",
    icon: <CupSoda className="w-5 h-5" />,
    items: [
      {
        id: 19,
        name: "آیس ماچا انبه",
        price: 245000,
        desc: "ماچای سرد شیری که با طعم های مختلف برای هر سلیقه ای بهینه سازی شده است",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 20,
        name: "آیس ماچا توت فرنگی",
        price: 275000,
        desc: "ماچای سرد شیری که با طعم های مختلف برای هر سلیقه ای بهینه سازی شده است",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 21,
        name: "آیس ماچا تمشک",
        price: 245000,
        desc: "ماچای سرد شیری که با طعم های مختلف برای هر سلیقه ای بهینه سازی شده است",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 11,
    title: "آیس تی (چای سرد)",
    icon: <CupSoda className="w-5 h-5" />,
    items: [
      {
        id: 32,
        name: "آیس تی هلو و دارچین",
        price: 210000,
        desc: "چای سرد و گازدار با عطر بینظیر و آشنای هلو در کنار یک نت گرم و ادویه‌ای ملایم؛ بسیار گوارا",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 33,
        name: "آیس تی انبه",
        price: 210000,
        desc: "چای سرد، سبک و گازدار با طعم شیرین و استوایی انبه؛ انتخابی متمایز برای دوستداران چای خنک",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 34,
        name: "آیس تی آلبالو",
        price: 220000,
        desc: "طعم عمیق و ملس چای سرد که با ترشی جذاب سرخ میوه‌ای و حس گازدار بودن همراه شده است",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 35,
        name: "آیس تی کلاسیک",
        price: 200000,
        desc: "چای سرد اصیل و گازدار با عطر نوستالژیک چوب دارچین؛ ساده، خنک و به شدت شاداب‌کننده",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 36,
        name: "آیس تی ویکند",
        price: 260000,
        desc: "نوشیدنی اختصاصی و چندلایه بر پایه چای سرد با طعم‌های میوه‌ای جذاب، نت مرکباتی و حس گازدار و سرحال‌کننده",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 12,
    title: "کیک و کوکی",
    icon: <Cookie className="w-5 h-5" />,
    items: [
      {
        id: 0,
        name: "کیک و کوکی ها",
        price: 0,
        desc: "برای دیدن کیک و کوکی هامون مارو صدا کنید",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
  {
    id: 13,
    title: "چاپاتا",
    icon: <Sandwich className="w-5 h-5" />,
    items: [
      {
        id: 0,
        name: "چاپاتای بوقلمون پستو",
        price: 620000,
        desc: "چاپاتای بوقلمون پستو ",
        image: "/img/dark-logo.PNG",
      },
      {
        id: 1,
        name: "چاپاتای کاپو رومسکو",
        price: 590000,
        desc: "چاپاتای کاپو رومسکو ",
        image: "/img/dark-logo.PNG",
      },
    ],
  },
];

const FlavorBar = ({
  label,
  value,
  isDarkMode,
  color,
}: {
  label: string;
  value: number;
  isDarkMode: boolean;
  color: string;
}) => (
  <div className="flex items-center gap-3">
    <span
      className={cn(
        "text-[10px] tracking-widest w-14 text-left shrink-0",
        isDarkMode ? "text-zinc-500" : "text-zinc-400",
      )}
    >
      {label}
    </span>
    <div
      className={cn(
        "flex-1 h-0.75 rounded-full overflow-hidden",
        isDarkMode ? "bg-zinc-800" : "bg-zinc-200",
      )}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </div>
    <span
      className={cn(
        "text-[10px] w-7 text-left shrink-0",
        isDarkMode ? "text-zinc-600" : "text-zinc-400",
      )}
    >
      {value}
    </span>
  </div>
);

const ItemTitle = ({ name }: { name: string }) => (
  <div
    className="self-start relative"
    style={{
      WebkitBackdropFilter: "blur(28px) saturate(200%) brightness(0.9)",
      backdropFilter: "blur(28px) saturate(200%) brightness(0.9)",
      background:
        "linear-gradient(135deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 100%)",
      border: "0.5px solid rgba(255,255,255,0.22)",
      borderBottom: "0.5px solid rgba(255,255,255,0.08)",
      padding: "12px 20px",
      borderRadius: "16px",
      boxShadow:
        "0 8px 40px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(0,0,0,0.1)",
    }}
  >
    <h4
      className="text-l font-black text-white leading-tight"
      style={{
        letterSpacing: "-0.03em",
        textShadow: "0 2px 16px rgba(0,0,0,0.6)",
      }}
    >
      {name}
    </h4>
  </div>
);

const BlendSelectorPanel = ({
  isDarkMode,
  activeBlend,
  setActiveBlend,
  shotStates,
  setShotStates,
  items,
}: {
  isDarkMode: boolean;
  activeBlend: BlendKey;
  setActiveBlend: (b: BlendKey) => void;
  shotStates: Record<number, "single" | "double">;
  setShotStates: React.Dispatch<
    React.SetStateAction<Record<number, "single" | "double">>
  >;
  items: MenuItem[];
}) => {
  const blend = blendConfig[activeBlend];

  const calcPrice = (
    item: MenuItem,
    blendKey: BlendKey,
    shot: "single" | "double",
  ) => {
    if (item.blendPrices) {
      return item.blendPrices[blendKey][shot];
    }
    const p =
      item.price *
      blendConfig[blendKey].multiplier *
      shotConfig[shot].multiplier;
    return Math.round(p / 500) * 500;
  };

  const fmtPrice = (n: number) => n.toLocaleString("fa-IR");

  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <Coffee
          className={cn(
            "w-4 h-4",
            isDarkMode ? "text-zinc-500" : "text-zinc-400",
          )}
        />
        <span
          className={cn(
            "text-[10px] tracking-[0.2em] uppercase",
            isDarkMode ? "text-zinc-500" : "text-zinc-400",
          )}
        >
          Blend &amp; Intensity
        </span>
      </div>

      <div
        className={cn(
          "relative flex gap-2 p-1.5 rounded-2xl mb-5",
          isDarkMode
            ? "bg-zinc-900 border border-white/6"
            : "bg-zinc-100/80 border border-zinc-200",
        )}
      >
        {(["5050", "7030", "100"] as BlendKey[]).map((key) => {
          const isActive = activeBlend === key;
          const cfg = blendConfig[key];
          return (
            <button
              key={key}
              onClick={() => setActiveBlend(key)}
              className={cn(
                "relative flex-1 py-3 px-2 rounded-xl text-center transition-all duration-300",
                isActive
                  ? isDarkMode
                    ? "bg-zinc-800 shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
                    : "bg-white shadow-md"
                  : isDarkMode
                    ? "hover:bg-zinc-800/40"
                    : "hover:bg-white/50",
              )}
            >
              <div
                className={cn(
                  "text-base font-black tracking-tight transition-colors",
                  isActive
                    ? isDarkMode
                      ? "text-white"
                      : "text-zinc-900"
                    : isDarkMode
                      ? "text-zinc-600"
                      : "text-zinc-400",
                )}
              >
                {cfg.label}
              </div>
              <div
                className={cn(
                  "text-[9px] tracking-wider mt-0.5 transition-colors",
                  isActive
                    ? isDarkMode
                      ? "text-zinc-400"
                      : "text-zinc-500"
                    : isDarkMode
                      ? "text-zinc-700"
                      : "text-zinc-400",
                )}
              >
                {cfg.sub.toUpperCase()}
              </div>
              {isActive && (
                <motion.div
                  layoutId="blendActiveDot"
                  className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{
                    backgroundColor: isDarkMode ? cfg.darkColor : cfg.color,
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeBlend}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className={cn(
            "rounded-2xl p-4 mb-6 border",
            isDarkMode
              ? "bg-zinc-950 border-white/5"
              : "bg-white border-zinc-200/80",
          )}
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <p
              className={cn(
                "text-xs leading-relaxed flex-1",
                isDarkMode ? "text-zinc-400" : "text-zinc-600",
              )}
            >
              {blend.desc}
            </p>
            <span
              className={cn(
                "text-[9px] tracking-widest px-2.5 py-1 rounded-full border shrink-0",
                isDarkMode
                  ? "border-white/6 text-zinc-500 bg-zinc-900"
                  : "border-zinc-200 text-zinc-500 bg-zinc-50",
              )}
            >
              +{Math.round((blend.multiplier - 1) * 100)}% PRICE
            </span>
          </div>
          <div className="space-y-2">
            <FlavorBar
              label="BODY"
              value={blend.profile.body}
              isDarkMode={isDarkMode}
              color={isDarkMode ? blend.darkColor : blend.color}
            />
            <FlavorBar
              label="ACIDITY"
              value={blend.profile.acidity}
              isDarkMode={isDarkMode}
              color={isDarkMode ? blend.darkColor : blend.color}
            />
            <FlavorBar
              label="AROMA"
              value={blend.profile.aroma}
              isDarkMode={isDarkMode}
              color={isDarkMode ? blend.darkColor : blend.color}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => {
          const hasDoubleOption = item.hasDoubleOption !== false;
          const curShot = hasDoubleOption
            ? (shotStates[item.id] ?? "single")
            : "single";
          const displayPrice = calcPrice(item, activeBlend, curShot);
          const singleP = calcPrice(item, activeBlend, "single");
          const doubleP = calcPrice(item, activeBlend, "double");
          const priceDiff = doubleP - singleP;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", damping: 25 }}
              className={cn(
                "group relative h-105 rounded-3xl overflow-hidden cursor-pointer border",
                isDarkMode
                  ? "border-white/4 hover:border-white/12 bg-zinc-950"
                  : "border-zinc-300/60 hover:border-zinc-400 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-lg",
              )}
              style={{
                transition: "border-color 0.5s ease, box-shadow 0.5s ease",
              }}
            >
              <div
                className={cn(
                  "absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 z-20",
                  isDarkMode
                    ? "bg-linear-to-r from-transparent via-white/30 to-transparent"
                    : "bg-linear-to-r from-transparent via-zinc-400 to-transparent",
                )}
                style={{ transition: "opacity 0.5s ease" }}
              />

              <div className="absolute inset-0">
                <motion.img
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.5 }}
                  src={item.image}
                  alt={item.name}
                  className={cn(
                    "w-full h-full object-cover contrast-[1.05]",
                    isDarkMode ? "brightness-[0.45]" : "brightness-[0.85]",
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-0",
                    isDarkMode
                      ? "bg-linear-to-t from-[#050505] via-[#050505]/60 to-transparent"
                      : "bg-linear-to-t from-[#f9f9f7] via-[#f9f9f7]/30 to-transparent",
                  )}
                />
              </div>

              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <ItemTitle name={item.name} />

                <div
                  className={cn(
                    "border rounded-xl p-4 flex flex-col gap-3",
                    isDarkMode
                      ? "bg-black/60 border-white/5 group-hover:border-white/10"
                      : "bg-white/70 border-zinc-300/80 group-hover:border-zinc-400 shadow-sm",
                  )}
                  style={{
                    WebkitBackdropFilter: "blur(8px)",
                    backdropFilter: "blur(8px)",
                    transition: "border-color 0.3s ease",
                  }}
                >
                  <p
                    className={cn(
                      "text-sm leading-relaxed",
                      isDarkMode ? "text-zinc-400" : "text-zinc-700",
                    )}
                  >
                    {item.desc}
                  </p>

                  <div
                    className={cn(
                      "flex items-baseline justify-between pt-1 border-t",
                      isDarkMode ? "border-white/5" : "border-zinc-200",
                    )}
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${displayPrice}-${item.id}`}
                        initial={{ opacity: 0, y: -6, scale: 0.93 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.93 }}
                        transition={{ duration: 0.18 }}
                        className={cn(
                          "text-lg font-black tracking-tight",
                          isDarkMode ? "text-white" : "text-zinc-900",
                        )}
                      >
                        {fmtPrice(displayPrice)}{" "}
                        <span className="text-xs font-normal text-zinc-500">
                          TOMAN
                        </span>
                      </motion.span>
                    </AnimatePresence>
                    {hasDoubleOption && (
                      <span
                        className={cn(
                          "text-[9px] tracking-widest",
                          isDarkMode ? "text-zinc-600" : "text-zinc-400",
                        )}
                      >
                        {curShot === "double" &&
                          `+${fmtPrice(priceDiff)} DOUBLE`}
                      </span>
                    )}
                  </div>

                  {hasDoubleOption && (
                    <div
                      className={cn(
                        "flex rounded-lg overflow-hidden border",
                        isDarkMode ? "border-white/[0.07]" : "border-zinc-200",
                      )}
                    >
                      {(["single", "double"] as const).map((shot, idx) => {
                        const isActive = curShot === shot;
                        return (
                          <button
                            key={shot}
                            onClick={() =>
                              setShotStates((prev) => ({
                                ...prev,
                                [item.id]: shot,
                              }))
                            }
                            className={cn(
                              "flex-1 flex items-center justify-center gap-1.5 py-2 transition-all duration-200",
                              isActive
                                ? isDarkMode
                                  ? "bg-zinc-700/80 text-white"
                                  : "bg-zinc-200/80 text-zinc-900"
                                : isDarkMode
                                  ? "text-zinc-600 hover:text-zinc-400 hover:bg-white/5"
                                  : "text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100/50",
                            )}
                            style={{
                              borderRight:
                                idx === 0
                                  ? isDarkMode
                                    ? "0.5px solid rgba(255,255,255,0.07)"
                                    : "0.5px solid #e4e4e7"
                                  : "none",
                            }}
                          >
                            <span className="text-sm leading-none">
                              {shotConfig[shot].icon}
                            </span>
                            <span className="text-[10px] font-bold tracking-wider">
                              {shotConfig[shot].label.toUpperCase()}
                            </span>
                            <span
                              className={cn(
                                "text-[9px] flex items-center gap-0.5",
                                isDarkMode ? "text-zinc-600" : "text-zinc-400",
                              )}
                            >
                              <Zap className="w-2 h-2" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const TodaysSpecial = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const specials = [
    {
      id: 1,
      name: "اسموتی تروپیکال",
      price: "325000",
      tag: "CHEF'S CHOICE",
      desc: "میکس خنک میوه های زرد و آفتابی و نت های هیجان انگیز استوایی",
      image: "/img/dark-logo.PNG",
    },
    {
      id: 0,
      name: "پشن کولا",
      price: "285000",
      tag: "CHEF'S CHOICE",
      desc: "یک ماکتیل خنک، گازدار و چندلایه که با ترکیب طعم‌های استوایی و نت‌های سرخ میوه‌ای، حس تازگی فوق‌العاده‌ای به شما می‌دهد",
      image: "/img/dark-logo.PNG",
    },
    // {
    //   id: 9,
    //   name: "GOLDEN MOCHA",
    //   price: "75,000",
    //   tag: "PREMIUM EXPERIENCE",
    //   desc: "ترکیب بی‌پایان شکلات بلژیکی گران‌قیمت، اسپرسو مخملی و برگ‌های طلایی خوراکی؛ تجربه‌ای فراتر از یک فنجان قهوه.",
    //   image:
    //     "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=1200&q=80",
    // },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % specials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [specials.length]);

  const currentItem = specials[currentIndex];

  return (
    <div
      className={cn(
        "relative w-full rounded-4xl overflow-hidden border flex flex-col md:flex-row",
        "h-auto md:h-100",
        isDarkMode
          ? "border-white/8 bg-zinc-950"
          : "border-zinc-300/60 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)]",
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-px z-30",
          isDarkMode
            ? "bg-linear-to-r from-transparent via-white/20 to-transparent"
            : "bg-linear-to-r from-transparent via-zinc-300 to-transparent",
        )}
      />
      <div
        className={cn(
          "absolute inset-0 z-10 pointer-events-none",
          "md:bg-linear-to-r",
          isDarkMode
            ? "bg-linear-to-t from-black via-black/80 to-transparent"
            : "bg-linear-to-t from-white via-white/95 to-transparent",
        )}
      />

      <div className="w-full md:w-1/2 h-52 md:h-full relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentItem.id}
            src={currentItem.image}
            alt={currentItem.name}
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={cn(
              "w-full h-full object-cover contrast-[1.1]",
              isDarkMode ? "brightness-[0.65]" : "brightness-[0.9]",
            )}
          />
        </AnimatePresence>
      </div>

      <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between relative z-20">
        <div>
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span
              className={cn(
                "text-[10px] tracking-[0.15em] border px-2.5 py-0.5 rounded-full",
                isDarkMode
                  ? "bg-white/5 text-zinc-300 border-white/10"
                  : "bg-zinc-100 text-zinc-800 border-zinc-300/60",
              )}
            >
              {currentItem.tag}
            </span>
            <span className="text-[10px] text-zinc-500 flex items-center gap-1">
              <Clock className="w-3 h-3" /> LIMITED TIME
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.h4
              key={currentItem.name}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "text-2xl md:text-4xl font-black tracking-tight leading-tight",
                isDarkMode ? "text-white" : "text-zinc-900",
              )}
            >
              {currentItem.name}
            </motion.h4>
          </AnimatePresence>
        </div>

        <div className="my-4 md:my-0">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentItem.desc}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className={cn(
                "text-sm leading-relaxed",
                isDarkMode ? "text-zinc-400" : "text-zinc-600",
              )}
            >
              {currentItem.desc}
            </motion.p>
          </AnimatePresence>
        </div>

        <div
          className={cn(
            "flex items-center justify-between border-t pt-4",
            isDarkMode ? "border-white/5" : "border-zinc-200",
          )}
        >
          <div
            className={cn(
              "text-xl font-black flex items-baseline gap-1.5",
              isDarkMode ? "text-white" : "text-zinc-900",
            )}
          >
            <span>
              {Number(currentItem.price.replace(/,/g, "")).toLocaleString(
                "fa-IR",
              )}{" "}
            </span>
            <span className="text-xs text-zinc-500 font-normal">TOMAN</span>
          </div>

          <div className="flex gap-2">
            {specials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "h-1 rounded-full transition-all duration-500",
                  index === currentIndex
                    ? isDarkMode
                      ? "w-6 bg-zinc-300"
                      : "w-6 bg-zinc-800"
                    : isDarkMode
                      ? "w-1.5 bg-zinc-800 hover:bg-zinc-600"
                      : "w-1.5 bg-zinc-300 hover:bg-zinc-400",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ThemeOverlay = ({ isDarkMode }: { isDarkMode: boolean }) => (
  <AnimatePresence>
    <motion.div
      key={isDarkMode ? "dark" : "light"}
      initial={{ opacity: 0.5 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-0 z-9999 pointer-events-none"
      style={{ background: isDarkMode ? "#050505" : "#f9f9f7" }}
    />
  </AnimatePresence>
);

const CafeMenu = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [manualOverride, setManualOverride] = useState(false);

  const [activeBlend, setActiveBlend] = useState<BlendKey>("5050");
  const [shotStates, setShotStates] = useState<
    Record<number, "single" | "double">
  >({
    37: "single",
    38: "single",
    39: "single",
    40: "single",
    41: "single",
    42: "single",
    43: "single",
    44: "single",
    45: "single",
    46: "single",
    47: "single",
    48: "single",
    49: "single",
    50: "single",
    51: "single",
    52: "single",
    53: "single",
    54: "single",
    55: "single",
    56: "single",
    57: "single",
    58: "single",
  });

  const categoryRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const isClickScrolling = useRef(false);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 50]);
  const heroOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  useEffect(() => {
    const getMsUntilNextBoundary = () => {
      const now = new Date();
      const hour = now.getHours();
      const nextHour = hour < 6 ? 6 : hour < 18 ? 18 : 6;
      const next = new Date(now);
      next.setHours(nextHour, 0, 0, 0);
      if (next <= now) next.setDate(next.getDate() + 1);
      return next.getTime() - now.getTime();
    };

    const applyTheme = () => {
      if (manualOverride) return;
      const hours = new Date().getHours();
      const isNight = hours >= 18 || hours < 6;
      setIsDarkMode(isNight);
    };

    applyTheme();

    let timeoutId: ReturnType<typeof setTimeout>;
    const scheduleNext = () => {
      timeoutId = setTimeout(() => {
        applyTheme();
        scheduleNext();
      }, getMsUntilNextBoundary());
    };
    scheduleNext();

    const onVisibility = () => {
      if (document.visibilityState === "visible") applyTheme();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [manualOverride]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
      if (isClickScrolling.current) return;
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const cat of categories) {
        const el = categoryRefs.current[cat.id];
        if (
          el &&
          scrollPos >= el.offsetTop &&
          scrollPos < el.offsetTop + el.offsetHeight
        ) {
          setActiveCategory(cat.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCategory = (id: number) => {
    const el = categoryRefs.current[id];
    if (!el) return;
    isClickScrolling.current = true;
    setActiveCategory(id);
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 160,
      behavior: "smooth",
    });
    setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);
  };

  const handleThemeToggle = () => {
    setManualOverride(true);
    setIsDarkMode((prev) => !prev);
  };

  const renderDietaryBadge = (item: MenuItem) => {
    const badges = getTasteBadges(item);

    return (
      <div className="flex flex-wrap gap-1.5">
        {badges.map((badge, i) => (
          <div
            key={i}
            className={cn(
              "flex items-center gap-1.5 border px-2.5 py-1 rounded-full text-[11px] tracking-wider font-medium transition-colors",
              isDarkMode
                ? `${badge.darkBg} ${badge.darkBorder} ${badge.darkColor}`
                : `${badge.lightBg} ${badge.lightBorder} ${badge.lightColor}`,
            )}
          >
            <badge.icon
              className="w-3.5 h-3.5"
              strokeWidth={2.2}
              style={{ color: "currentColor" }}
            />
            <span>{badge.label}</span>
          </div>
        ))}
      </div>
    );
  };

  const headerBg = isDarkMode ? "rgba(5,5,5,0.92)" : "rgba(249,249,247,0.92)";
  const navBg = isDarkMode ? "rgba(5,5,5,0.82)" : "rgba(249,249,247,0.82)";

  return (
    <div
      dir="rtl"
      className={cn(
        "relative min-h-screen font-sans selection:text-white overflow-x-hidden",
        isDarkMode
          ? "bg-[#050505] text-zinc-200 selection:bg-zinc-500"
          : "bg-[#f9f9f7] text-zinc-900 selection:bg-zinc-400",
      )}
      style={{
        transition: "background-color 0.5s ease, color 0.4s ease",
        colorScheme: isDarkMode ? "dark" : "light",
      }}
    >
      <ThemeOverlay isDarkMode={isDarkMode} />

      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden>
        <div
          className={cn(
            "absolute inset-0 mix-blend-overlay",
            isDarkMode ? "opacity-[0.03]" : "opacity-[0.02]",
          )}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
        <div
          className="absolute inset-0 bg-size-[40px_40px]"
          style={{
            backgroundImage: isDarkMode
              ? "linear-gradient(to right,#ffffff03 1px,transparent 1px),linear-gradient(to bottom,#ffffff03 1px,transparent 1px)"
              : "linear-gradient(to right,#00000003 1px,transparent 1px),linear-gradient(to bottom,#00000003 1px,transparent 1px)",
          }}
        />
      </div>

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4 flex justify-between items-center border-b",
          isDarkMode ? "border-white/5" : "border-zinc-200/60",
        )}
        style={{
          backgroundColor: headerBg,
          WebkitBackdropFilter: "blur(12px)",
          backdropFilter: "blur(12px)",
          transition: "background-color 0.5s ease, border-color 0.5s ease",
        }}
      >
        <div className="flex items-center gap-3">
          <img
            src={isDarkMode ? "/img/dark-logo.PNG" : "/img/light-logo.PNG"}
            alt="Weekend Coffee"
            className="h-8.75 w-auto object-fill"
            style={{ transition: "opacity 0.3s ease" }}
          />
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleThemeToggle}
            className={cn(
              "p-2 rounded-full border flex items-center justify-center",
              isDarkMode
                ? "bg-zinc-900/50 border-white/10 text-amber-400 hover:bg-zinc-800"
                : "bg-zinc-200/50 border-zinc-300 text-zinc-700 hover:bg-zinc-200",
            )}
            style={{
              transition: "background-color 0.3s ease, border-color 0.3s ease",
            }}
            aria-label="Toggle theme"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDarkMode ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </motion.div>
          </button>
          <span
            className={cn(
              "text-xs tracking-widest  xs:block",
              isDarkMode
                ? "text-zinc-500 hover:text-white"
                : "text-zinc-500 hover:text-zinc-900",
            )}
            style={{ transition: "color 0.3s ease" }}
          >
            CAFE-MENÜ
          </span>
        </div>
      </header>

      <nav
        className={cn("fixed top-16.25 left-0 right-0 z-40 py-3 border-b")}
        style={{
          backgroundColor: navBg,
          WebkitBackdropFilter: "blur(12px)",
          backdropFilter: "blur(12px)",
          borderColor: isDarkMode
            ? "rgba(255,255,255,0.05)"
            : "rgba(228,228,231,0.5)",
          transition: "background-color 0.5s ease, border-color 0.5s ease",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6" dir="rtl">
          <div
            className="flex overflow-x-auto overflow-y-hidden gap-6 sm:gap-8 items-center justify-start md:justify-center"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              overscrollBehaviorX: "contain",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => scrollToCategory(cat.id)}
                  className={cn(
                    "flex items-center gap-1.5 py-2 text-xs whitespace-nowrap relative shrink-0",
                    "tracking-wider font-bold",
                    isDarkMode
                      ? isActive
                        ? "px-4 rounded-full bg-linear-to-r from-zinc-200 via-white to-zinc-300 text-black shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                        : "text-zinc-500 hover:text-zinc-300"
                      : isActive
                        ? "text-zinc-950"
                        : "text-zinc-400 hover:text-zinc-800",
                  )}
                  style={{ transition: "color 0.3s ease" }}
                >
                  <span
                    className={cn(
                      isActive
                        ? isDarkMode
                          ? "text-black"
                          : "text-zinc-950"
                        : "text-zinc-400",
                    )}
                  >
                    {cat.icon}
                  </span>
                  <span>{cat.title}</span>
                  {!isDarkMode && isActive && (
                    <motion.div
                      layoutId="activeLineLight"
                      className="absolute bottom-0 inset-x-0 h-0.5 bg-zinc-950 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <motion.main
        id="menu"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 pt-48 pb-24 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <motion.div
          style={{ y: y1, opacity: heroOpacity }}
          className="mb-12 text-center"
        >
          <h2
            className={cn(
              "text-5xl sm:text-6xl md:text-[9rem] font-black tracking-tighter leading-none select-none",
              "text-transparent bg-clip-text",
              isDarkMode
                ? "bg-linear-to-b from-white via-zinc-400 to-transparent"
                : "bg-linear-to-b from-zinc-900 via-zinc-400 to-transparent",
            )}
            style={{ transition: "none" }}
          >
            WKND CAFE
          </h2>
          <p className="text-xs md:text-sm tracking-widest uppercase -mt-2 md:-mt-8 text-zinc-500">
            Premium Coffee Experience
          </p>
        </motion.div>

        <div className="mb-24 relative z-20">
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <span className="flex h-2 w-2 relative shrink-0">
              <span
                className={cn(
                  "animate-ping absolute inline-flex h-full w-full rounded-full opacity-60",
                  isDarkMode ? "bg-white" : "bg-zinc-900",
                )}
              />
              <span
                className={cn(
                  "relative inline-flex rounded-full h-2 w-2",
                  isDarkMode ? "bg-zinc-300" : "bg-zinc-900",
                )}
              />
            </span>

            <Sparkles
              className={cn(
                "w-4 h-4 shrink-0 animate-pulse",
                isDarkMode ? "text-zinc-300" : "text-zinc-800",
              )}
            />
            <h3
              className={cn(
                "font-black text-transparent bg-clip-text",
                "text-base sm:text-lg md:text-2xl",
                "tracking-wider sm:tracking-widest md:tracking-[0.2em]",
                isDarkMode
                  ? "bg-linear-to-r from-zinc-400 via-white to-zinc-500"
                  : "bg-linear-to-r from-zinc-800 via-zinc-950 to-zinc-600",
              )}
            >
              TODAY&apos;S SPECIAL / پیشنهاد روز
            </h3>
          </div>

          <TodaysSpecial isDarkMode={isDarkMode} />
        </div>

        <div className="space-y-24 mt-20">
          {categories.map((category) => (
            <div
              key={category.id}
              ref={(el) => {
                categoryRefs.current[category.id] = el;
              }}
              className="scroll-mt-40"
            >
              <div
                className={cn(
                  "flex items-center gap-4 mb-8 border-b pb-4",
                  isDarkMode ? "border-zinc-900" : "border-zinc-300/80",
                )}
                style={{ transition: "border-color 0.5s ease" }}
              >
                <span
                  className={cn(
                    "p-2 rounded-xl border",
                    isDarkMode
                      ? "text-zinc-400 bg-zinc-950 border-white/5"
                      : "text-zinc-800 bg-zinc-200/50 border-zinc-300/70",
                  )}
                  style={{
                    transition:
                      "background-color 0.5s ease, border-color 0.5s ease",
                  }}
                >
                  {category.icon}
                </span>
                <h3
                  className={cn(
                    "text-2xl font-black tracking-widest",
                    isDarkMode ? "text-white" : "text-zinc-900",
                  )}
                  style={{ transition: "color 0.5s ease" }}
                >
                  {category.title}
                </h3>
                <span className="text-xs text-zinc-500">
                  ({category.items.length} ITEMS)
                </span>
              </div>

              {category.id === 1 || category.id === 2 ? (
                <BlendSelectorPanel
                  isDarkMode={isDarkMode}
                  activeBlend={activeBlend}
                  setActiveBlend={setActiveBlend}
                  shotStates={shotStates}
                  setShotStates={setShotStates}
                  items={category.items}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", damping: 25 }}
                      className={cn(
                        "group relative h-105 rounded-3xl overflow-hidden cursor-pointer border",
                        isDarkMode
                          ? "border-white/4 hover:border-white/12 bg-zinc-950"
                          : "border-zinc-300/60 hover:border-zinc-400 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-lg",
                      )}
                      style={{
                        transition:
                          "border-color 0.5s ease, box-shadow 0.5s ease",
                      }}
                    >
                      <div
                        className={cn(
                          "absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 z-20",
                          isDarkMode
                            ? "bg-linear-to-r from-transparent via-white/30 to-transparent"
                            : "bg-linear-to-r from-transparent via-zinc-400 to-transparent",
                        )}
                        style={{ transition: "opacity 0.5s ease" }}
                      />

                      <div className="absolute inset-0">
                        <motion.img
                          whileHover={{ scale: 1.03 }}
                          transition={{ duration: 0.5 }}
                          src={item.image}
                          alt={item.name}
                          className={cn(
                            "w-full h-full object-cover contrast-[1.05]",
                            isDarkMode
                              ? "brightness-[0.45]"
                              : "brightness-[0.85]",
                          )}
                        />
                        <div
                          className={cn(
                            "absolute inset-0",
                            isDarkMode
                              ? "bg-linear-to-t from-[#050505] via-[#050505]/60 to-transparent"
                              : "bg-linear-to-t from-[#f9f9f7] via-[#f9f9f7]/30 to-transparent",
                          )}
                        />
                      </div>

                      <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                        <ItemTitle name={item.name} />

                        <div
                          className={cn(
                            "border rounded-xl p-4 flex flex-col gap-3",
                            isDarkMode
                              ? "bg-black/60 border-white/5 group-hover:border-white/10"
                              : "bg-white/70 border-zinc-300/80 group-hover:border-zinc-400 shadow-sm",
                          )}
                          style={{
                            WebkitBackdropFilter: "blur(8px)",
                            backdropFilter: "blur(8px)",
                            transition: "border-color 0.3s ease",
                          }}
                        >
                          <p
                            className={cn(
                              "text-sm leading-relaxed",
                              isDarkMode ? "text-zinc-400" : "text-zinc-700",
                            )}
                          >
                            {item.desc}
                          </p>

                          <div
                            className={cn(
                              "flex items-center justify-between pt-2 border-t",
                              isDarkMode ? "border-white/5" : "border-zinc-200",
                            )}
                          >
                            {renderDietaryBadge(item)}
                            <div
                              className={cn(
                                "text-xl font-bold tracking-wider",
                                isDarkMode ? "text-white" : "text-zinc-900",
                              )}
                            >
                              {item.price.toLocaleString("fa-IR")}{" "}
                              <span className="text-xs text-zinc-500 font-normal">
                                TOMAN
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.main>

      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0.5,
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-24 left-6 z-50 border p-3 rounded-full md:bottom-8 md:left-8 md:w-12 md:h-12 flex items-center justify-center shadow-2xl",
          isDarkMode
            ? "bg-zinc-900/80 border-white/10"
            : "bg-white/90 border-zinc-300",
        )}
        style={{
          WebkitBackdropFilter: "blur(8px)",
          backdropFilter: "blur(8px)",
          transition: "background-color 0.3s ease",
        }}
      >
        <ArrowUp
          className={cn("w-5 h-5", isDarkMode ? "text-white" : "text-zinc-900")}
        />
      </motion.button>

      <footer className="relative z-40 md:fixed md:bottom-0 left-0 right-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div
            className={cn(
              "rounded-2xl md:rounded-none p-4 flex flex-col md:flex-row justify-between items-center gap-4 border md:border-none",
              isDarkMode
                ? "bg-black/90 border-white/5"
                : "bg-white/95 border-zinc-200/80 shadow-lg md:shadow-none",
            )}
            style={{
              WebkitBackdropFilter: "blur(16px)",
              backdropFilter: "blur(16px)",
              transition: "background-color 0.5s ease, border-color 0.5s ease",
            }}
          >
            <div className="text-center md:text-right">
              <h4
                className={cn(
                  "text-sm md:text-lg font-bold tracking-[0.4em]",
                  isDarkMode ? "text-white" : "text-zinc-900",
                )}
                style={{ transition: "color 0.5s ease" }}
              >
                WKND
              </h4>
              <p className="text-[9px] md:text-[10px] text-zinc-500">
                © 2026 • DEVELOPED BY AMIRHOSEIN GHAZVINI
              </p>
            </div>
            <div className="flex gap-4 md:gap-6">
              {[Link, Globe, Mail, MapPin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className={cn(
                    "hover:scale-110",
                    isDarkMode
                      ? "text-zinc-400 hover:text-white"
                      : "text-zinc-600 hover:text-zinc-900",
                  )}
                  style={{ transition: "color 0.3s ease, transform 0.3s ease" }}
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5" />
                </a>
              ))}
            </div>
            <div className="text-[9px] md:text-[10px] text-zinc-500 text-center md:text-left">
              <p>ARDABIL , IRAN</p>
              <p>AZARBAIJAN STREET</p>
              <p>PHONE: 09147450145</p>
              <p>Copyright (c) 2026-present, KASOKA. All rights reserved</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CafeMenu;
