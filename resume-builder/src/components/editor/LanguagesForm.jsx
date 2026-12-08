import Card from "../common/Card";
import Field from "../common/Field";
import { LEVELS, blankLang } from "../../constants";
import { listActions } from "../../utils";

export default function LanguagesForm({ items, onChange }) {
  const { add, remove, bind } = listActions(items, onChange, blankLang);
  return (
    <Card title="Languages" onAdd={add} addLabel="Add language">
      {items.map((l) => (
        <div className="row" key={l.id}>
          <Field label="Language" {...bind(l, "name")} />
          <label className="field">
            <span>Level</span>
            <select {...bind(l, "level")}>{LEVELS.map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          {items.length > 1 && <button className="link-danger" onClick={() => remove(l.id)}>Remove</button>}
        </div>
      ))}
    </Card>
  );
}
