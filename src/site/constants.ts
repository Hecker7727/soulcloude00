import { FaDiscord, FaTwitch, FaTwitter, FaYoutube } from "react-icons/fa";

export const NAV_ITEMS = [
  { label: "Trailer", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#nexus" },
  { label: "Story", href: "#story" },
  { label: "soulcloude", href: "/teams" },
  { label: "Contact", href: "#contact" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/soulcloude00/",
} as const;

export const SOCIAL_LINKS = [
  { href: "https://discord.com", icon: FaDiscord },
  { href: "https://twitter.com", icon: FaTwitter },
  { href: "https://youtube.com", icon: FaYoutube },
  { href: "https://twitch.com", icon: FaTwitch },
] as const;

export const VIDEO_LINKS = {
  feature1: "/gw/videos/feature-1.mp4",
  feature2: "/gw/videos/feature-2.mp4",
  feature3: "/gw/videos/feature-3.mp4",
  feature4: "/gw/videos/feature-4.mp4",
  feature5: "/gw/videos/feature-5.mp4",
  hero1: "/gw/videos/hero-1.mp4",
  hero2: "/gw/videos/hero-2.mp4",
  hero3: "/gw/videos/hero-3.mp4",
  hero4: "/gw/videos/hero-4.mp4",
} as const;
