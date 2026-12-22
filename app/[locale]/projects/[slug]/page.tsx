import { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import BackButton from "@/common/components/elements/BackButton";
import Container from "@/common/components/elements/Container";
import PageHeading from "@/common/components/elements/PageHeading";
import ProjectDetail from "@/modules/projects/components/ProjectDetail";
import { ProjectItem } from "@/common/types/projects";
import { METADATA } from "@/common/constants/metadata";
import { routing } from "@/i18n/routing";
import { PROJECTS_DATA, getProjectsDataBySlug } from "@/services/projects";

interface ProjectDetailPageProps {
  params: Promise<{
    slug: string;
    locale: string;
  }>;
}

export const generateStaticParams = () => {
  return routing.locales.flatMap((locale) =>
    PROJECTS_DATA.filter((item) => item.is_show).map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
};

const getProjectDetail = async (slug: string): Promise<ProjectItem | null> => {
  const project = await getProjectsDataBySlug(slug);
  if (!project) return null;
  return JSON.parse(JSON.stringify(project));
};

export const generateMetadata = async ({
  params,
}: ProjectDetailPageProps): Promise<Metadata> => {
  const { slug, locale } = await params;
  const project = await getProjectDetail(slug);

  if (!project) {
    return {
      title: `Project Not Found ${METADATA.exTitle}`,
    };
  }

  const isId = locale === "id";
  const displayTitle = isId && project.title_id ? project.title_id : project.title;
  const displayDesc =
    isId && project.description_id ? project.description_id : project.description;
  const domain = process.env.DOMAIN || "https://muhammadarifin.web.id";

  return {
    title: `${displayTitle} ${METADATA.exTitle}`,
    description: displayDesc,
    openGraph: {
      images: project.image,
      url: `${METADATA.openGraph.url || domain}/${project.slug}`,
      siteName: METADATA.openGraph.siteName,
      locale: isId ? "id_ID" : "en_US",
      type: "article",
      authors: [METADATA.creator],
    },
    keywords: [displayTitle, ...project.stacks].join(", "),
    alternates: {
      canonical: `${domain}/${locale}/projects/${slug}`,
    },
  };
};

const ProjectDetailPage = async ({ params }: ProjectDetailPageProps) => {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const data = await getProjectDetail(slug);

  if (!data) {
    notFound();
  }

  const isId = locale === "id";
  const displayTitle = isId && data.title_id ? data.title_id : data.title;
  const displayDesc =
    isId && data.description_id ? data.description_id : data.description;

  return (
    <Container>
      <BackButton url="/#projects" />
      <PageHeading title={displayTitle} description={displayDesc} />
      <ProjectDetail {...data} />
    </Container>
  );
};

export default ProjectDetailPage;
