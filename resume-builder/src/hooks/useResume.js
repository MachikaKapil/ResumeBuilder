import { useEffect, useState } from "react";
import { makeInitial, makeSample } from "../constants";

const KEY = "resume-data";

export default function useResume() {
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || makeInitial(); } catch { return makeInitial(); }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  }, [data]);

  return {
    data,
    setField: (key, value) => setData((d) => ({ ...d, [key]: value })),
    loadSample: () => setData(makeSample()),
    clear: () => setData(makeInitial()),
  };
}
