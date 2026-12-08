export default function Item({ label, canRemove, onRemove, children }) {
  return (
    <div className="item">
      <div className="item-head">
        <strong>{label}</strong>
        {canRemove && <button className="link-danger" onClick={onRemove}>Remove</button>}
      </div>
      <div className="grid">{children}</div>
    </div>
  );
}
