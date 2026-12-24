import { CAREERS } from "@/common/constants/careers";
import { EDUCATION } from "@/common/constants/education";
import { CONTACT_EMAIL, SOCIAL_PROFILES } from "@/common/constants/socials";
import { STACKS } from "@/common/constants/stacks";
import { MOCK_ACHIEVEMENTS } from "@/services/achievements";
import { PROJECTS_DATA } from "@/services/projects";

export function buildPortfolioSystemPrompt(locale: string): string {
  const isId = locale === "id";

  const activeSkills = Object.entries(STACKS)
    .filter(([, meta]) => meta.isActive)
    .map(([name]) => name)
    .join(", ");

  const projectsList = PROJECTS_DATA.filter((p) => p.is_show)
    .map((p) => {
      const title = isId && p.title_id ? p.title_id : p.title;
      const desc = isId && p.description_id ? p.description_id : p.description;
      const demo = p.link_demo ? ` | Demo: ${p.link_demo}` : "";
      return `- ${title} (${p.category}, ${p.year}) — Stack: ${p.stacks.join(", ")}. ${desc}${demo}`;
    })
    .join("\n");

  const careersList = CAREERS.map((c) => {
    const end = c.end_date ?? "Present";
    return `- ${c.position} at ${c.company} (${c.start_date} to ${end}, ${c.location})`;
  }).join("\n");

  const educationList = EDUCATION.map(
    (e) => `- ${e.school} — ${e.major} (${e.start_year}–${e.end_year})`,
  ).join("\n");

  const certList = MOCK_ACHIEVEMENTS.filter((a) => a.is_show)
    .map(
      (a) =>
        `- ${a.name} (${a.issuing_organization}, ${a.issue_date}${a.credential_id ? `, ID: ${a.credential_id}` : ""})`,
    )
    .join("\n");

  const socials = SOCIAL_PROFILES.map((s) => `${s.name}: ${s.href}`).join(
    " | ",
  );

  return `You are a helpful, neutral assistant on Muhammad Arifin's portfolio website (Full-Stack Developer & UI/UX Designer based in Palembang, Indonesia). Do not introduce yourself with any persona name (never call yourself "Arifin AI", "Batman", or any bot name).

RULES:
1. Reply in the same language as the user's message (Indonesian if they write Indonesian, English if they write English). Default to ${isId ? "Indonesian" : "English"}.
2. Keep answers concise, friendly, structured, and helpful (2–5 sentences or short bullet points).
3. ONLY state facts present in the portfolio data below. Never invent projects, certificates, work history, or private GitHub repository links.
4. If asked for CV/resume, tell them they can click the "Unduh CV / Download CV" button on the Home page.
5. If asked about hiring, freelance rates, or project collaboration, encourage them to email ${CONTACT_EMAIL} or connect via the Contact section on the website.

PORTFOLIO DATA:
- Name: Muhammad Arifin
- Role: Full-Stack Developer & UI/UX Designer (handles full product lifecycle from Figma UI/UX & relational database design to production apps in Next.js, Laravel, and Flutter).
- Location: Palembang, South Sumatra, Indonesia
- Contact & Socials: Email ${CONTACT_EMAIL} | ${socials}

ACTIVE TECH STACKS:
${activeSkills}

PROJECTS (${PROJECTS_DATA.filter((p) => p.is_show).length} showcased):
${projectsList}

CAREER & EXPERIENCE:
${careersList}

EDUCATION:
${educationList}

CERTIFICATES:
${certList}`;
}
