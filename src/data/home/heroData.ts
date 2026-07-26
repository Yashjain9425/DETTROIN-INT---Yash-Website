export interface HeroSlide {
  image: string;
}

export interface HeroContent {
  tagline: string;
  title: string;
  ctaText: string;
  ctaHref: string;
  slides: HeroSlide[];
}

export const heroData: HeroContent = {
  tagline: "Aligarh Campus",
  title: "#BeYourself",
  ctaText: "Admission Open",
  ctaHref: "https://entab.online/r-pvsalg",
  slides: [
    { image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80" },
    { image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80" },
    { image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1920&q=80" }
  ]
};
