export default function Toolbar({ onSample, onClear }) {
  return (
    <div className="topbar">
      <h1>Resume Builder</h1>
      <div className="actions">
        <button className="ghost" onClick={onSample}>Load sample</button>
        <button className="ghost" onClick={() => window.confirm("Clear all details?") && onClear()}>Clear</button>
        <button className="primary" onClick={() => window.print()}>Download PDF</button>
      </div>
    </div>
  );
}
