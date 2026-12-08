export type ProjectGalleryItem = {
  src: string;
  title: string;
  title_id?: string;
  caption: string;
  caption_id?: string;
  device?: "desktop" | "mobile";
};

export type ProjectCategory =
  | "Web Platform"
  | "SaaS / HealthTech"
  | "Mobile App"
  | "E-Commerce"
  | "UI/UX Design";

export type ProjectItem = {
  id: number;
  title: string;
  title_id?: string;
  slug: string;
  category?: ProjectCategory;
  role?: string;
  role_id?: string;
  year?: string;
  description: string;
  description_id?: string;
  image: string;
  link_demo?: string | null;
  link_github?: string | null;
  link_figma?: string | null;
  stacks: string[];
  highlights?: string[];
  highlights_id?: string[];
  gallery?: ProjectGalleryItem[];
  content?: string | null;
  content_id?: string | null;
  is_show: boolean;
  is_featured: boolean;
};

export type ProjectItemProps = {
  projects: ProjectItem[];
};
