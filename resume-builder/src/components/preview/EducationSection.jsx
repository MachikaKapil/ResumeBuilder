import ResumeSection from "./ResumeSection";

export default function EducationSection({ items }) {
  const edu = items.filter((e) => e.school || e.degree);
  if (!edu.length) return null;
  return (
    <ResumeSection title="Education">
      {edu.map((e) => (
        <div className="entry" key={e.id}>
          <div className="e-top">
            <strong>{[e.degree, e.field].filter(Boolean).join(", ")}</strong>
            <span className="date">{[e.startY, e.endY].filter(Boolean).join(" – ")}</span>
          </div>
          <div className="e-sub">{e.school}{e.grade && <span> · {e.grade}</span>}</div>
          {e.details && <p className="small">{e.details}</p>}
        </div>
      ))}
    </ResumeSection>
  );
}
