import Card from "../common/Card";
import Field from "../common/Field";
import { ACCENTS } from "../../constants";

export default function PersonalForm({ data, setField }) {
  const bind = (k) => ({ value: data[k], onChange: (e) => setField(k, e.target.value) });
  return (
    <Card title="Personal details">
      <div className="grid">
        <Field label="Full name" placeholder="Ananya Rao" {...bind("name")} />
        <Field label="Job title" placeholder="Full Stack Developer" {...bind("title")} />
        <Field label="Email" type="email" {...bind("email")} />
        <Field label="Phone" {...bind("phone")} />
        <Field label="Location" wide {...bind("location")} />
        <Field label="LinkedIn profile link" placeholder="linkedin.com/in/your-id" wide {...bind("linkedinUrl")} />
        <Field label="GitHub ID" {...bind("githubId")} />
        <Field label="GitHub link" placeholder="github.com/your-id" {...bind("githubUrl")} />
      </div>
      <div className="swatches">
        <span>Accent colour</span>
        {ACCENTS.map((c) => (
          <button
            key={c}
            aria-label={`Accent ${c}`}
            className={`sw ${data.accent === c ? "on" : ""}`}
            style={{ background: c }}
            onClick={() => setField("accent", c)}
          />
        ))}
      </div>
    </Card>
  );
}
