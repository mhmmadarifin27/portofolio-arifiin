import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import Container from "@/common/components/elements/Container";
import PageHeading from "@/common/components/elements/PageHeading";
import Projects from "@/modules/projects";
import { METADATA } from "@/common/constants/metadata";

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });
  const domain = process.env.DOMAIN || "http://localhost:3000";

  return {
    title: `${t("title")} ${METADATA.exTitle}`,
    description: t("description"),
    keywords:
      "portfolio full-stack developer, software engineer palembang, Muhammad Arifin, Next.js, Flutter, Supabase",
    alternates: {
      canonical: `${domain}/${locale}/projects`,
    },
  };
}

const ProjectsPage = async ({ params }: ProjectsPageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });

  return (
    <Container data-aos="fade-up">
      <PageHeading title={t("title")} description={t("description")} />
      <Projects />
    </Container>
  );
};

export default ProjectsPage;
