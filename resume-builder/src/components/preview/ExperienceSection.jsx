import ResumeSection from "./ResumeSection";
import { href, dateRange } from "../../utils";

export default function ExperienceSection({ items }) {
  const jobs = items.filter((j) => j.role || j.company);
  if (!jobs.length) return null;
  return (
    <ResumeSection title="Professional experience">
      {jobs.map((j) => (
        <div className="entry" key={j.id}>
          <div className="e-top"><strong>{j.role}</strong><span className="date">{dateRange(j)}</span></div>
          <div className="e-sub">
            {j.companyUrl ? <a href={href(j.companyUrl)} target="_blank" rel="noreferrer">{j.company}</a> : j.company}
            {j.location && <span> · {j.location}</span>}
          </div>
          {j.description.trim() && (
            <ul>{j.description.split("\n").filter((l) => l.trim()).map((l, i) => <li key={i}>{l.trim()}</li>)}</ul>
          )}
        </div>
      ))}
    </ResumeSection>
  );
}
