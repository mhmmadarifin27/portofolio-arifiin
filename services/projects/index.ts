import { ProjectItem } from "@/common/types/projects";
import { foodQualityCertificationProject } from "./foodQualityCertification";
import { posyanduGoProject } from "./posyandugo";
import { payoCatetProject } from "./payocatet";
import { tylerDurdenProject } from "./tylerDurden";
import { fitArenaProject } from "./fitarena";
import { rafaPegawaiProject } from "./rafapegawai";
import { solereviveProject } from "./solerevive";
import { ponpesProject } from "./ponpes";
import { telusuriKostProject } from "./telusurikost";
import { portfolioArifinProject } from "./portfolioArifin";
import { ponpesCendekiaProject } from "./ponpesCendekia";
import { halalLifestyleProject } from "./halalLifestyle";
import { sigudaProject } from "./siguda";
import { sitamaProject } from "./sitama";
import { rskmPortalProject } from "./rskmPortal";
import { posyanduTanjungPuleProject } from "./posyanduTanjungPule";

export const PROJECTS_DATA: ProjectItem[] = [
  foodQualityCertificationProject,
  halalLifestyleProject,
  sigudaProject,
  sitamaProject,
  rskmPortalProject,
  posyanduTanjungPuleProject,
  posyanduGoProject,
  ponpesCendekiaProject,
  telusuriKostProject,
  payoCatetProject,
  fitArenaProject,
  rafaPegawaiProject,
  solereviveProject,
  ponpesProject,
  tylerDurdenProject,
  portfolioArifinProject,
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
