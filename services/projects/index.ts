import { ProjectItem } from "@/common/types/projects";
import { foodQualityCertificationProject } from "./foodQualityCertification";
import { posyanduGoProject } from "./posyandugo";
import { payoCatetProject } from "./payocatet";
import { tylerDurdenProject } from "./tylerDurden";
import { fitArenaProject } from "./fitarena";
import { rafaPegawaiProject } from "./rafapegawai";
import { solereviveProject } from "./solerevive";

export const PROJECTS_DATA: ProjectItem[] = [
  foodQualityCertificationProject,
  posyanduGoProject,
  payoCatetProject,
  fitArenaProject,
  rafaPegawaiProject,
  solereviveProject,
  tylerDurdenProject,
];

export const getProjectsData = async (): Promise<ProjectItem[]> => {
  return PROJECTS_DATA;
};

export const getProjectsDataBySlug = async (
  slug: string,
): Promise<ProjectItem | null> => {
  const found = PROJECTS_DATA.find((item) => item.slug === slug);
  return found ?? null;
};
