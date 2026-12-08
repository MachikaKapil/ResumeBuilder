import Card from "../common/Card";
import Item from "../common/Item";
import Field from "../common/Field";
import Select from "../common/Select";
import { MONTHS, YEARS, blankJob } from "../../constants";
import { listActions } from "../../utils";

export default function ExperienceForm({ items, onChange }) {
  const { add, remove, update, bind } = listActions(items, onChange, blankJob);
  return (
    <Card title="Professional experience" onAdd={add} addLabel="Add company">
      {items.map((j, i) => (
        <Item key={j.id} label={j.company || `Company ${i + 1}`} canRemove={items.length > 1} onRemove={() => remove(j.id)}>
          <Field label="Job title" {...bind(j, "role")} />
          <Field label="Company" {...bind(j, "company")} />
          <Field label="Company website" placeholder="company.com" {...bind(j, "companyUrl")} />
          <Field label="Location" {...bind(j, "location")} />
          <Select label="Start month" options={MONTHS} {...bind(j, "startM")} />
          <Select label="Start year" options={YEARS} {...bind(j, "startY")} />
          <Select label="End month" options={MONTHS} disabled={j.current} {...bind(j, "endM")} />
          <Select label="End year" options={YEARS} disabled={j.current} {...bind(j, "endY")} />
          <label className="check wide">
            <input type="checkbox" checked={j.current} onChange={(e) => update(j.id, { current: e.target.checked })} />
            I currently work here (till now)
          </label>
          <Field label="Responsibilities & achievements (one per line)" rows={4} wide {...bind(j, "description")} />
        </Item>
      ))}
    </Card>
  );
}
