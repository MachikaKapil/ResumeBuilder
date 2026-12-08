import Card from "../common/Card";
import Item from "../common/Item";
import Field from "../common/Field";
import Select from "../common/Select";
import { YEARS, blankEdu } from "../../constants";
import { listActions } from "../../utils";

export default function EducationForm({ items, onChange }) {
  const { add, remove, bind } = listActions(items, onChange, blankEdu);
  return (
    <Card title="Education" onAdd={add} addLabel="Add education">
      {items.map((e, i) => (
        <Item key={e.id} label={e.school || `Education ${i + 1}`} canRemove={items.length > 1} onRemove={() => remove(e.id)}>
          <Field label="College / University" wide {...bind(e, "school")} />
          <Field label="Degree" placeholder="B.Tech" {...bind(e, "degree")} />
          <Field label="Field of study" {...bind(e, "field")} />
          <Select label="Start year" options={YEARS} {...bind(e, "startY")} />
          <Select label="End year" options={YEARS} {...bind(e, "endY")} />
          <Field label="Grade / CGPA" wide {...bind(e, "grade")} />
          <Field label="Other details" rows={2} wide {...bind(e, "details")} />
        </Item>
      ))}
    </Card>
  );
}
