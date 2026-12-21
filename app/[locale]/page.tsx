import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import Container from "@/common/components/elements/Container";
import Home from "@/modules/home";
import { METADATA } from "@/common/constants/metadata";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";
  const domain = process.env.DOMAIN || "https://muhammadarifin.web.id";

  const title = `${METADATA.creator} — Full-Stack Developer & UI/UX Designer`;
  const description = isId
    ? "Portofolio resmi Muhammad Arifin. Membangun aplikasi web, mobile, dan UI/UX siap produksi dengan Next.js, Laravel, dan Flutter."
    : "Official portfolio of Muhammad Arifin. Building fast, production-ready web, mobile, and UI/UX products with Next.js, Laravel, and Flutter.";

  return {
    title,
    description,
    alternates: {
      canonical: `${domain}/${locale}`,
    },
    openGraph: {
      title,
      description,
      url: `${domain}/${locale}`,
      siteName: METADATA.openGraph.siteName,
      locale: isId ? "id_ID" : "en_US",
      type: "website",
      images: [
        {
          url: METADATA.profile,
          width: 1440,
          height: 810,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [METADATA.profile],
    },
  };
}

const HomePage = async ({ params }: HomePageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container data-aos="fade-up">
      <Home />
    </Container>
  );
};

export default HomePage;
