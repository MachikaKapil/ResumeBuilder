export const href = (u) => (/^https?:\/\//i.test(u) ? u : `https://${u}`);
export const bare = (u) => u.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");

export const dateRange = (j) => {
  const s = [j.startM, j.startY].filter(Boolean).join(" ");
  const e = j.current ? "Present" : [j.endM, j.endY].filter(Boolean).join(" ");
  return [s, e].filter(Boolean).join(" – ");
};

/* Helpers for list sections (experience, education, languages, certificates) */
export const listActions = (items, onChange, makeBlank) => ({
  update: (id, patch) => onChange(items.map((x) => (x.id === id ? { ...x, ...patch } : x))),
  add: () => onChange([...items, makeBlank()]),
  remove: (id) => onChange(items.filter((x) => x.id !== id)),
  bind: (item, key) => ({
    value: item[key],
    onChange: (e) => onChange(items.map((x) => (x.id === item.id ? { ...x, [key]: e.target.value } : x))),
  }),
});
