import useResume from "./hooks/useResume";
import Editor from "./components/editor/Editor";
import ResumePreview from "./components/preview/ResumePreview";

export default function App() {
  const { data, setField, loadSample, clear } = useResume();
  return (
    <div className="app" style={{ "--accent": data.accent }}>
      <Editor data={data} setField={setField} loadSample={loadSample} clear={clear} />
      <ResumePreview data={data} />
    </div>
  );
}
