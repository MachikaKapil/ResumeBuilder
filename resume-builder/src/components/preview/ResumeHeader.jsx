import { href, bare } from "../../utils";

export default function ResumeHeader({ data: d }) {
  const ghLink = d.githubUrl || (d.githubId ? `github.com/${d.githubId}` : "");
  const items = [
    d.email && <a href={`mailto:${d.email}`}>{d.email}</a>,
    d.phone && <a href={`tel:${d.phone.replace(/\s/g, "")}`}>{d.phone}</a>,
    d.location && <span>{d.location}</span>,
    d.linkedinUrl && <a href={href(d.linkedinUrl)} target="_blank" rel="noreferrer">LinkedIn: {bare(d.linkedinUrl)}</a>,
    ghLink && <a href={href(ghLink)} target="_blank" rel="noreferrer">GitHub: {d.githubId || bare(ghLink)}</a>,
  ].filter(Boolean);

  return (
    <header className="r-head">
      <h1>{d.name || "Your Name"}</h1>
      {d.title && <p className="r-title">{d.title}</p>}
      <p className="r-contact">{items.map((x, i) => <span className="c" key={i}>{x}</span>)}</p>
    </header>
  );
}
