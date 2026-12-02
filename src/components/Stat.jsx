import { useEffect, useState } from "react";

export default function Stat({ to, label, text }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (text || !to) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setN(i);
      if (i >= to) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, [to, text]);
  return (
    <div className="card stat">
      <b>{text ?? n}</b>
      <span>{label}</span>
    </div>
  );
}
