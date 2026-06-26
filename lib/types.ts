export type SlideStatus = "grounded" | "verify";

export interface Slide {
  slide_number: number;
  text: string;
  status: SlideStatus;
}

export type FormatType = "carousel" | "reel" | "caption";

export interface BrandKit {
  primaryColor: string;
  accentColor: string;
  fontFamily: string;
  template: string;
  aesthetic: string;
}

export interface Post {
  id: string;
  title: string;
  format: FormatType;
  slides: Slide[];
  caption: string;
  hashtags: string[];
  createdAt: string;
  thumbnail?: string;
}

export interface UserProfile {
  topic: string;
  brandKit: BrandKit;
  conversionsUsed: number;
  conversionsLimit: number;
  plan: "free" | "pro";
  onboarded: boolean;
}

export const DEFAULT_BRAND_KIT: BrandKit = {
  primaryColor: "#FFD93D",
  accentColor: "#FF5C4D",
  fontFamily: "Inter",
  template: "minimal",
  aesthetic: "Syllabit Default",
};

export const DEFAULT_USER: UserProfile = {
  topic: "",
  brandKit: DEFAULT_BRAND_KIT,
  conversionsUsed: 0,
  conversionsLimit: 5,
  plan: "free",
  onboarded: false,
};
