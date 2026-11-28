/* A local photo that may not be added yet (founder, certificates).
   If it fails to load it is replaced by the same .ph placeholder tile as the original
   (window.fmPlaceholder in js/main.js): icon + label. */
import { useEffect, useRef, useState } from "react";

export function Placeholder({ icon = "pan", label = "photo coming soon", style }) {
  return <div className="ph" style={style}><svg aria-hidden="true"><use href={"#i-" + icon} /></svg><span>{label}</span></div>;
}

export default function FallbackImg({ icon, fallback, ...img }) {
  const ref = useRef(null);
  const [missing, setMissing] = useState(false);
  /* The prerendered <img> may have failed before React took over the page */
  useEffect(() => { const i = ref.current; if (i && i.complete && !i.naturalWidth) setMissing(true); }, []);
  if (missing) return <Placeholder icon={icon} label={fallback} />;
  return <img ref={ref} {...img} data-icon={icon} data-fallback={fallback} onError={() => setMissing(true)} />;
}
