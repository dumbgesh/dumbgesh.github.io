export interface HeroCarouselSlide {
  id: string;
  slot: number;
  src: string;
  alt: string;
  placeholderLabel: string;
}

export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    id: "hero-slot-1",
    slot: 1,
    src: "/images/hero/slot-1.svg",
    alt: "Hero image slot 1 placeholder",
    placeholderLabel: "01",
  },
  {
    id: "hero-slot-2",
    slot: 2,
    src: "/images/hero/slot-2.svg",
    alt: "Hero image slot 2 placeholder",
    placeholderLabel: "02",
  },
  {
    id: "hero-slot-3",
    slot: 3,
    src: "/images/hero/slot-3.svg",
    alt: "Hero image slot 3 placeholder",
    placeholderLabel: "03",
  },
  {
    id: "hero-slot-4",
    slot: 4,
    src: "/images/hero/slot-4.svg",
    alt: "Hero image slot 4 placeholder",
    placeholderLabel: "04",
  },
  {
    id: "hero-slot-5",
    slot: 5,
    src: "/images/hero/slot-5.svg",
    alt: "Hero image slot 5 placeholder",
    placeholderLabel: "05",
  },
];
