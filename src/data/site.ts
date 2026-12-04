import type { NavLink, SocialLink } from "@/types/site";

export const site = {
  name: "Prajan Pokhrel",
  role: "App Developer",
  tagline: "Building Digital Experiences That Make an Impact.",
  description:
    "Prajan Pokhrel is an App Developer specializing in Flutter, React Native, and Firebase — crafting fast, reliable mobile experiences from idea to app store.",
  location: "Nepal",
  // TODO: replace with your real inbox before publishing.
  email: "hello@prajanpokhrel.dev",
  url: "https://prajanpokhrel.dev",
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/prajanpokhrel", icon: "github" },
  // TODO: replace with your real LinkedIn profile URL before publishing.
  { label: "LinkedIn", href: "https://www.linkedin.com/in/prajanpokhrel", icon: "linkedin" },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
];
