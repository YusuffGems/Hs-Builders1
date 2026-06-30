export const locales = ["en", "ta"] as const;
export type AppLocale = (typeof locales)[number];

export const dictionary: Record<AppLocale, Record<string, string>> = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_projects: "Projects",
    nav_gallery: "Gallery",
    nav_testimonials: "Testimonials",
    nav_blog: "Blog",
    nav_careers: "Careers",
    nav_contact: "Contact",
    cta_quote: "Get a Quote",
    hero_badge: "16+ Years of Building Excellence",
    hero_title_1: "Building Spaces That",
    hero_title_2: "Inspire Life",
    hero_desc:
      "HS Builders & Interior delivers premium construction and interior design across residential, commercial, and renovation projects — engineered for durability, designed for elegance.",
    hero_cta_primary: "Get a Free Quote",
    hero_cta_secondary: "View Our Projects",
    footer_credit: "Crafted & Developed by",
  },
  ta: {
    nav_home: "முகப்பு",
    nav_about: "எங்களைப் பற்றி",
    nav_services: "சேவைகள்",
    nav_projects: "திட்டங்கள்",
    nav_gallery: "காட்சியகம்",
    nav_testimonials: "வாடிக்கையாளர் கருத்து",
    nav_blog: "வலைப்பதிவு",
    nav_careers: "வேலைவாய்ப்பு",
    nav_contact: "தொடர்பு கொள்ள",
    cta_quote: "மதிப்பீடு பெறுக",
    hero_badge: "16+ ஆண்டுகள் கட்டிட சிறப்பு அனுபவம்",
    hero_title_1: "வாழ்க்கையை",
    hero_title_2: "ஊக்குவிக்கும் இடங்கள்",
    hero_desc:
      "HS பில்டர்ஸ் & இன்டீரியர் குடியிருப்பு, வணிக மற்றும் புனரமைப்பு திட்டங்களில் தரமான கட்டுமான மற்றும் உள்துறை வடிவமைப்பு சேவைகளை வழங்குகிறது.",
    hero_cta_primary: "இலவச மதிப்பீடு பெறுக",
    hero_cta_secondary: "எங்கள் திட்டங்களைப் பார்க்க",
    footer_credit: "வடிவமைத்து உருவாக்கியவர்",
  },
};
