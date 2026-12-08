import ResumeSection from "./ResumeSection";
import { href } from "../../utils";

export default function CertificatesSection({ items }) {
  const certs = items.filter((c) => c.name);
  if (!certs.length) return null;
  return (
    <ResumeSection title="Certificates">
      {certs.map((c) => (
        <div className="entry tight" key={c.id}>
          <div className="e-top">
            <strong>{c.url ? <a href={href(c.url)} target="_blank" rel="noreferrer">{c.name}</a> : c.name}</strong>
            <span className="date">{c.year}</span>
          </div>
          {c.issuer && <div className="e-sub">{c.issuer}</div>}
        </div>
      ))}
    </ResumeSection>
  );
}
