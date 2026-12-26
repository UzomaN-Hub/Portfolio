import { companies, projects, seo } from "@/lib/data";
import { about, education, experience, profile, SITE_URL, stack } from "@/lib/site";

/** Both llms files are generated from the same data as the page, so they cannot drift out of date. */
export function llmsShort(): string {
  return [
    `# ${profile.name}`,
    "",
    `> ${seo.description}`,
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): about, work, experience, stack, education and contact`,
    `- [Full profile for language models](${SITE_URL}/llms-full.txt): the same facts in one document`,
    `- [Resume (PDF)](${SITE_URL}/Uzoma-Nwaiwu-Resume.pdf)`,
    "",
    "## Work",
    ...projects.map((p) => `- [${p.name}](${p.demo}): ${p.summary}`),
    "",
    "## Contact",
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    "",
  ].join("\n");
}

export function llmsFull(): string {
  const out: string[] = [
    `# ${profile.name}`,
    "",
    `Based in ${profile.location}. ${seo.description}`,
    "",
    `Canonical site: ${SITE_URL}/`,
    `Last updated: ${seo.lastModified}`,
    "",
    "## About",
    ...about,
    "",
    "## Companies",
    ...companies.map((c) => `- ${c.name}: ${c.role} since ${c.since}. ${c.description}`),
    "",
    "## Experience",
  ];
  for (const e of experience) {
    out.push("", `### ${e.role}, ${e.org} (${e.when})`, ...e.points.map((p) => `- ${p}`));
  }
  out.push("", "## Education and certifications");
  for (const e of education) out.push(`- ${e.title}, ${e.org} (${e.when})${e.note ? `. ${e.note}` : ""}`);
  out.push("", "## Projects");
  for (const p of projects) {
    out.push(
      "",
      `### ${p.name}`,
      p.summary,
      ...("highlights" in p ? (p.highlights ?? []).map((h) => `- ${h.title}: ${h.text}`) : []),
      `- Stack: ${p.stack.join(", ")}`,
      `- Hosting: ${p.hosting}`,
      `- Live demo: ${p.demo}`,
      `- Source: ${p.github}`,
      ...("caseStudy" in p && p.caseStudy ? [`- Case study: ${p.caseStudy}`] : []),
    );
  }
  out.push("", "## Skills");
  for (const s of stack) out.push(`- ${s.group}: ${s.items}`);
  out.push(
    "",
    "## Contact",
    `- Email: ${profile.email}`,
    `- WhatsApp: ${profile.phone}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    "",
  );
  return out.join("\n");
}
