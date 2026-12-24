"use client";

import React from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useLocale } from "next-intl";
import {
  BsArrowUpRight as ArrowUpRightIcon,
  BsGithub as GithubIcon,
  BsInstagram as InstagramIcon,
  BsLinkedin as LinkedinIcon,
} from "react-icons/bs";
import {
  HiOutlineArrowUp as ArrowUpIcon,
  HiOutlineDocumentArrowDown as DownloadIcon,
} from "react-icons/hi2";
import { HiOutlineMail as MailIcon } from "react-icons/hi";

import { Link, useRouter } from "@/i18n/navigation";
import {
  CONTACT_EMAIL,
  SOCIAL_PROFILES,
  type SocialKey,
} from "@/common/constants/socials";
import { useTheme } from "@/common/stores/theme";
import { SectionId, scrollToSection } from "@/hooks/useActiveSection";

import "./ui-hub-footer/footer.css";
import { LumenCinch } from "./ui-hub-footer/LumenCinch";
import { Wordmark } from "./ui-hub-footer/WordmarkCanvas";
import { getFooterThemePalette } from "./ui-hub-footer/lumenConfig";

export interface UIHubFooterProps {
  brand?: string;
  tagline?: string;
  wordmark?: string;
  copyright?: string;
}

const SOCIAL_ICONS: Record<SocialKey, React.JSX.Element> = {
  github: <GithubIcon size={15} />,
  linkedin: <LinkedinIcon size={15} />,
  email: <MailIcon size={16} />,
  instagram: <InstagramIcon size={14} />,
};

function FooterBg() {
  const { theme } = useTheme();
  const palette = getFooterThemePalette(theme);

  return (
    <div className="vfoot-bg" aria-hidden="true">
      <LumenCinch
        background={palette.background}
        baseColor={palette.baseColor}
        accentColor={palette.accentColor}
        lightMode={palette.isLight}
        speed={40}
        scale={130}
        density={200}
        pinch={41}
        fringe={100}
        placement={{ x: 0, y: 0, tilt: 0, angle: -180 }}
        advanced={{
          dust: 88,
          haze: 6,
          lean: 100,
          seed: 22,
          bloom: 62,
          grain: 10,
          lanes: 41,
          stars: 45,
          twist: 2,
          fibres: 170,
          waistY: 50,
          breathe: 6,
          defocus: 100,
          flicker: 30,
          exposure: palette.isLight ? 95 : 80,
          vignette: 26,
          cyanShare: 52,
          flowSpeed: 40,
          occupancy: 54,
          streakWidth: 1,
          violetShare: 65,
          streakLength: 27,
          breathePeriod: 6000,
          coreColor: palette.coreColor,
          midColor: palette.midColor,
          hazeColor: palette.hazeColor,
          dustColor: palette.dustColor,
          violetColor: palette.violetColor,
        }}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

export function UIHubFooter({
  brand = "Muhammad Arifin",
  tagline,
  wordmark = "THANK YOU",
  copyright,
}: UIHubFooterProps = {}) {
  const locale = useLocale();
  const isId = locale === "id";
  const selectedLayoutSegment = useSelectedLayoutSegment();
  const isHomePage = !selectedLayoutSegment;
  const router = useRouter();
  const { theme } = useTheme();
  const palette = getFooterThemePalette(theme);

  const defaultTagline = isId
    ? "Full-Stack Developer & UI/UX Designer. Membangun produk web dan mobile yang cepat dan siap produksi."
    : "Full-Stack Developer & UI/UX Designer crafting fast, maintainable web and mobile products.";

  const defaultCopyright = isId
    ? "© 2026 Muhammad Arifin. Hak cipta dilindungi."
    : "© 2026 Muhammad Arifin. All rights reserved.";

  const navItems: { label: string; sectionId: SectionId }[] = [
    { label: isId ? "Beranda" : "Home", sectionId: "home" },
    { label: isId ? "Tentang" : "About", sectionId: "about" },
    { label: isId ? "Sertifikat" : "Certificates", sectionId: "certificates" },
    { label: isId ? "Proyek" : "Projects", sectionId: "projects" },
    { label: isId ? "Kontak" : "Contact", sectionId: "contact" },
  ];

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId,
  ) => {
    e.preventDefault();
    if (isHomePage) {
      scrollToSection(sectionId);
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="vfoot" aria-label="Site footer">
      <FooterBg />
      <div className="vfoot-align">
        <div className="vfoot-wrap">
          {/* 1. Giant Interactive THANK YOU Wordmark */}
          <div className="vfoot-stage" aria-hidden="true">
            <Wordmark
              text={wordmark}
              beamRgb={palette.beamRgb}
              isLight={palette.isLight}
            />
            <div className="vfoot-guides">
              <div className="h" />
              <span className="tick" style={{ left: 0, top: "6%" }} />
              <span className="tick" style={{ left: "100%", top: "6%" }} />
            </div>
          </div>

          {/* 2. Clean Structured Editorial Footer Grid */}
          <div className="vfoot-grid">
            <div className="vfoot-identity">
              <Link className="vfoot-brand" href="/" aria-label={`${brand} home`}>
                {brand}
              </Link>
              <p className="vfoot-tagline">{tagline ?? defaultTagline}</p>
              <span className="vfoot-location">
                <span className="vfoot-location-dot" aria-hidden="true" />
                Palembang, Indonesia
              </span>
              <ul className="vfoot-social-icons">
                {SOCIAL_PROFILES.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.name}
                      title={social.name}
                    >
                      {SOCIAL_ICONS[social.key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav className="vfoot-cols" aria-label="Footer navigation">
              <div className="vfoot-col">
                <span className="vfoot-col-title">
                  {isId ? "Navigasi" : "Explore"}
                </span>
                <ul>
                  {navItems.map((item) => (
                    <li key={item.sectionId}>
                      <a
                        href={`#${item.sectionId}`}
                        onClick={(e) => handleSectionLink(e, item.sectionId)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="vfoot-col">
                <span className="vfoot-col-title">
                  {isId ? "Tautan" : "Connect"}
                </span>
                <ul>
                  <li>
                    <a
                      href="/cv/Muhammad-Arifin-CV.pdf"
                      download="Muhammad-Arifin-CV.pdf"
                    >
                      <span>{isId ? "Unduh CV" : "Download CV"}</span>
                      <DownloadIcon size={13} />
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${CONTACT_EMAIL}`}>
                      <span>Email</span>
                      <ArrowUpRightIcon size={11} />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/mhmmadarifin27"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>GitHub</span>
                      <ArrowUpRightIcon size={11} />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/muhammadaarifin/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRightIcon size={11} />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/m_arifiin27/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Instagram</span>
                      <ArrowUpRightIcon size={11} />
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          {/* 3. Slim Copyright & Back-to-Top Bar */}
          <div className="vfoot-bottom">
            <span>{copyright ?? defaultCopyright}</span>
            <button
              type="button"
              className="vfoot-top-btn"
              onClick={handleScrollTop}
            >
              <span>{isId ? "Ke atas" : "Back to top"}</span>
              <ArrowUpIcon size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default UIHubFooter;
