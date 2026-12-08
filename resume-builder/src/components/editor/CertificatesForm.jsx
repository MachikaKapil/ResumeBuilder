import Card from "../common/Card";
import Item from "../common/Item";
import Field from "../common/Field";
import Select from "../common/Select";
import { YEARS, blankCert } from "../../constants";
import { listActions } from "../../utils";

export default function CertificatesForm({ items, onChange }) {
  const { add, remove, bind } = listActions(items, onChange, blankCert);
  return (
    <Card title="Certificates" onAdd={add} addLabel="Add certificate">
      {items.map((c, i) => (
        <Item key={c.id} label={c.name || `Certificate ${i + 1}`} canRemove={items.length > 1} onRemove={() => remove(c.id)}>
          <Field label="Certificate name" wide {...bind(c, "name")} />
          <Field label="Issuing organisation" {...bind(c, "issuer")} />
          <Select label="Year" options={YEARS} {...bind(c, "year")} />
          <Field label="Credential link" wide {...bind(c, "url")} />
        </Item>
      ))}
    </Card>
  );
}
