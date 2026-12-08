import Card from "../common/Card";
import Field from "../common/Field";

export default function SkillsForm({ value, onChange }) {
  return (
    <Card title="Skills">
      <Field
        label="Skills (comma separated)" rows={2} wide value={value}
        onChange={(e) => onChange(e.target.value)} placeholder="React, Node.js, SQL"
      />
    </Card>
  );
}
