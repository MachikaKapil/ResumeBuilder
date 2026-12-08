export default function Card({ title, onAdd, addLabel, children }) {
  return (
    <section className="card">
      <header>
        <h2>{title}</h2>
        {onAdd && <button className="ghost" onClick={onAdd}>+ {addLabel}</button>}
      </header>
      {children}
    </section>
  );
}
