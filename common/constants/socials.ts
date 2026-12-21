export type SocialKey = "github" | "linkedin" | "email" | "instagram";

export interface SocialProfileItem {
  key: SocialKey;
  name: string;
  handle: string;
  href: string;
  taglineId: string;
  taglineEn: string;
  accentGlow: string;
}

export const CONTACT_EMAIL = "mhmmadaarifin27@gmail.com";

export const SOCIAL_PROFILES: SocialProfileItem[] = [
  {
    key: "github",
    name: "GitHub",
    handle: "@mhmmadarifin27",
    href: "https://github.com/mhmmadarifin27",
    taglineId: "Lihat kode & repositori",
    taglineEn: "Explore code & repos",
    accentGlow:
      "group-hover:border-neutral-400 dark:group-hover:border-neutral-500",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    handle: "in/muhammadaarifin",
    href: "https://www.linkedin.com/in/muhammadaarifin/",
    taglineId: "Koneksi profesional",
    taglineEn: "Professional network",
    accentGlow: "group-hover:border-sky-400/70",
  },
  {
    key: "email",
    name: "Email",
    handle: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    taglineId: "Hubungi via email",
    taglineEn: "Reach out via email",
    accentGlow: "group-hover:border-primary/70",
  },
  {
    key: "instagram",
    name: "Instagram",
    handle: "@m_arifiin27",
    href: "https://www.instagram.com/m_arifiin27/",
    taglineId: "Aktivitas & keseharian",
    taglineEn: "Updates & daily stories",
    accentGlow: "group-hover:border-pink-400/70",
  },
];
