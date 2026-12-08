import Card from "../common/Card";
import Field from "../common/Field";

export default function SummaryForm({ value, onChange }) {
  return (
    <Card title="Summary">
      <Field
        label="Professional summary" rows={4} wide value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="2–3 sentences about your experience and strengths"
      />
    </Card>
  );
}
