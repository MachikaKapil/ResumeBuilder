import ResumeSection from "./ResumeSection";

export default function SkillsSection({ value }) {
  const skills = value.split(",").map((s) => s.trim()).filter(Boolean);
  if (!skills.length) return null;
  return (
    <ResumeSection title="Skills">
      <p className="skills">{skills.map((s) => <span key={s}>{s}</span>)}</p>
    </ResumeSection>
  );
}
