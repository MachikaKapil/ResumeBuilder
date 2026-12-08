import Toolbar from "./Toolbar";
import PersonalForm from "./PersonalForm";
import SummaryForm from "./SummaryForm";
import ExperienceForm from "./ExperienceForm";
import EducationForm from "./EducationForm";
import SkillsForm from "./SkillsForm";
import LanguagesForm from "./LanguagesForm";
import CertificatesForm from "./CertificatesForm";

export default function Editor({ data, setField, loadSample, clear }) {
  return (
    <aside className="editor">
      <Toolbar onSample={loadSample} onClear={clear} />
      <PersonalForm data={data} setField={setField} />
      <SummaryForm value={data.summary} onChange={(v) => setField("summary", v)} />
      <ExperienceForm items={data.jobs} onChange={(v) => setField("jobs", v)} />
      <EducationForm items={data.edu} onChange={(v) => setField("edu", v)} />
      <SkillsForm value={data.skills} onChange={(v) => setField("skills", v)} />
      <LanguagesForm items={data.langs} onChange={(v) => setField("langs", v)} />
      <CertificatesForm items={data.certs} onChange={(v) => setField("certs", v)} />
    </aside>
  );
}
