export interface CareerDocItem {
  src: string;
  caption: string;
  caption_id?: string;
}

export interface CareerProps {
  position: string;
  company: string;
  logo: string | null;
  location: string;
  location_type: "Onsite" | "Remote" | "Hybrid";
  location_type_id?: string;
  type: string;
  type_id?: string;
  start_date: string;
  end_date: string | null;
  industry: string;
  link: string | null;
  responsibilities?: string[];
  responsibilities_id?: string[];
  lessons_learned?: string[];
  lessons_learned_id?: string[];
  impact?: string[];
  impact_id?: string[];
  documentation?: CareerDocItem[];
  indexCareer?: number;
  isShow?: boolean;
}
