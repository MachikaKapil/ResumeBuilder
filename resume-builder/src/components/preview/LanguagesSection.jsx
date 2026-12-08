import ResumeSection from "./ResumeSection";

export default function LanguagesSection({ items }) {
  const langs = items.filter((l) => l.name);
  if (!langs.length) return null;
  return (
    <ResumeSection title="Languages">
      <p>{langs.map((l) => `${l.name} (${l.level})`).join("   •   ")}</p>
    </ResumeSection>
  );
}
