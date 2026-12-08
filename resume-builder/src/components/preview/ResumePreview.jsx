import ResumeHeader from "./ResumeHeader";
import ResumeSection from "./ResumeSection";
import ExperienceSection from "./ExperienceSection";
import EducationSection from "./EducationSection";
import SkillsSection from "./SkillsSection";
import LanguagesSection from "./LanguagesSection";
import CertificatesSection from "./CertificatesSection";

export default function ResumePreview({ data }) {
  return (
    <main className="stage">
      <article className="paper" id="resume">
        <ResumeHeader data={data} />
        {data.summary && <ResumeSection title="Summary"><p>{data.summary}</p></ResumeSection>}
        <ExperienceSection items={data.jobs} />
        <EducationSection items={data.edu} />
        <SkillsSection value={data.skills} />
        <LanguagesSection items={data.langs} />
        <CertificatesSection items={data.certs} />
      </article>
    </main>
  );
}
