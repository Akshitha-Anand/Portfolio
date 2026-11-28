import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PORTFOLIO_PROFILE,
  SKILLS,
} from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";

export function buildVerifiedPortfolioContext(): string {
  return JSON.stringify(
    {
      profile: {
        name: PORTFOLIO_PROFILE.name,
        title: PORTFOLIO_PROFILE.title,
        location: PORTFOLIO_PROFILE.location,
        bio: PORTFOLIO_PROFILE.bio,
        contact: PORTFOLIO_PROFILE.contact,
      },
      education: EDUCATION,
      experiences: EXPERIENCES,
      projects: PROJECTS,
      skills: SKILLS,
      certifications: CERTIFICATIONS,
      achievements: ACHIEVEMENTS,
    },
    null,
    2
  );
}

export function answerPortfolioQuestion(rawQuestion: string): string {
  const query = rawQuestion.trim().toLowerCase();

  if (
    /^(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/.test(query)
  ) {
    return `Hello! I'm ${PORTFOLIO_PROFILE.name}'s verified portfolio assistant. Ask me about her internships (Hexaware, Edunet Foundation, Oasis Infobyte, Drumbuffer Analytics), projects (Nexpro, HerNext, ChemGuard, ReValue, BorrowBox), technical skills, education, or contact details.`;
  }

  if (
    query.includes("hexaware") ||
    query.includes("nexpro") ||
    query.includes("proctor") ||
    query.includes("dashboard")
  ) {
    const hex = EXPERIENCES.find((e) => e.id === "hexaware");
    if (hex) {
      return `During her ${hex.role} internship at ${hex.company} (${hex.durationLabel} — ${hex.status}):\n${hex.highlights.map((h) => `• ${h}`).join("\n")}`;
    }
  }

  if (query.includes("role") || query.includes("interested") || query.includes("seeking")) {
    return `${PORTFOLIO_PROFILE.name} is a ${PORTFOLIO_PROFILE.title} seeking Software Development Engineer (SDE), Full-Stack Development, and AI/ML engineering roles where she can build scalable, intelligent applications.`;
  }

  if (query.includes("ai/ml") || query.includes("machine learning") || query.includes("ai experience")) {
    const edunet = EXPERIENCES.find((e) => e.id === "edunet");
    const chemguard = PROJECTS.find((p) => p.id === "chemguard");
    return `Akshitha's verified AI/ML experience includes:\n• ${edunet?.role} at ${edunet?.company} (${edunet?.durationLabel}): ${edunet?.highlights.join(" ")}\n• ${chemguard?.title} (${chemguard?.subtitle}): ${chemguard?.summary}\n• Generative AI & Prompt Engineering (Microsoft Azure ML certification).`;
  }

  if (query.includes("full-stack") || query.includes("fullstack")) {
    const fullStack = PROJECTS.filter(
      (p) => p.category === "Full-Stack" || p.category === "Mobile / Campus"
    );
    return `Akshitha's full-stack projects:\n${fullStack.map((p) => `• ${p.title} (${p.subtitle}) [${p.status === "in-progress" ? "Ongoing" : "Completed"}]: ${p.summary}`).join("\n")}`;
  }

  if (
    query.includes("experience") ||
    query.includes("intern") ||
    query.includes("drumbuffer") ||
    query.includes("oasis") ||
    query.includes("edunet") ||
    query.includes("work")
  ) {
    const expLines = EXPERIENCES.map(
      (e) => `• ${e.role} at ${e.company} (${e.durationLabel}) — ${e.status}: ${e.highlights[0]}`
    ).join("\n");
    return `Here is Akshitha's verified experience timeline:\n${expLines}`;
  }

  if (
    query.includes("project") ||
    query.includes("hernext") ||
    query.includes("chemguard") ||
    query.includes("revalue") ||
    query.includes("borrowbox")
  ) {
    const projLines = PROJECTS.map(
      (p) =>
        `• ${p.title} (${p.subtitle}) [${p.status === "in-progress" ? "Ongoing" : "Completed"}]: ${p.summary}`
    ).join("\n");
    return `Akshitha's portfolio projects:\n${projLines}`;
  }

  if (
    query.includes("skill") ||
    query.includes("technolog") ||
    query.includes("stack") ||
    query.includes("react") ||
    query.includes("python") ||
    query.includes("java")
  ) {
    return `Technical Skills: ${SKILLS.technical.join(", ")}.\nTools: ${SKILLS.tools.join(", ")}.`;
  }

  if (
    query.includes("education") ||
    query.includes("college") ||
    query.includes("cgpa") ||
    query.includes("degree") ||
    query.includes("hsc") ||
    query.includes("sslc")
  ) {
    return EDUCATION.map(
      (ed) => `• ${ed.degree} — ${ed.institution} (${ed.period}, ${ed.score})`
    ).join("\n");
  }

  if (
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("phone") ||
    query.includes("linkedin") ||
    query.includes("github") ||
    query.includes("location") ||
    query.includes("chennai")
  ) {
    return `You can reach ${PORTFOLIO_PROFILE.contact.name} (${PORTFOLIO_PROFILE.location}) at:\n• Email: ${PORTFOLIO_PROFILE.contact.email}\n• Phone: ${PORTFOLIO_PROFILE.contact.phoneDisplay}\n• LinkedIn: ${PORTFOLIO_PROFILE.contact.linkedin}\n• GitHub: ${PORTFOLIO_PROFILE.contact.github}`;
  }

  if (
    query.includes("cert") ||
    query.includes("achieve") ||
    query.includes("award") ||
    query.includes("hackathon")
  ) {
    return `Certifications:\n${CERTIFICATIONS.map((c) => `• ${c.title} — ${c.issuer}`).join("\n")}\n\nAchievements:\n${ACHIEVEMENTS.map((a) => `• ${a.title} (${a.organization}${a.year ? `, ${a.year}` : ""})`).join("\n")}`;
  }

  if (query.includes("about") || query.includes("who is") || query.includes("akshitha")) {
    return `${PORTFOLIO_PROFILE.name} is a ${PORTFOLIO_PROFILE.title} based in ${PORTFOLIO_PROFILE.location}. ${PORTFOLIO_PROFILE.bio}`;
  }

  return `${PORTFOLIO_PROFILE.name} is a ${PORTFOLIO_PROFILE.title} based in ${PORTFOLIO_PROFILE.location}. Ask me about her internships (Hexaware, Edunet Foundation, Oasis Infobyte, Drumbuffer Analytics), projects (Nexpro, HerNext, ChemGuard, ReValue, BorrowBox), skills, education, or contact details!`;
}
