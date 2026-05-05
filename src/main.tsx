import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Activity, ArrowUpRight, CheckCircle2, Clock3, ShieldAlert } from "lucide-react";
import "./styles.css";

const metrics = ["citation coverage", "answer quality", "latency budget", "regression risk"];

const rows = [
  { signal: "Returns", status: "Pass", score: 92, note: "Cites refund policy and flags manager approval" },
  { signal: "Warranty", status: "Review", score: 74, note: "Answer is correct but source coverage is weak" },
  { signal: "Shipping", status: "Pass", score: 88, note: "Fast answer with grounded delivery-window citation" }
];

function App() {
  const [selected, setSelected] = useState(rows[0]);
  const average = useMemo(() => Math.round(rows.reduce((total, row) => total + row.score, 0) / rows.length), []);
  const highRisk = rows.filter((row) => row.score >= 75).length;

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">TraceBench</p>
        <h1>LLM evaluation workbench for support and operations workflows.</h1>
        <p>Teams shipping AI support tools need a simple way to compare answer quality, latency, and citation coverage before a prompt change reaches users.</p>
        <div className="actions">
          <a href="#dashboard">Open dashboard <ArrowUpRight size={16} /></a>
          <a href="https://github.com/NaiveBayesEncrypted/tracebench" target="_blank" rel="noreferrer">View code</a>
        </div>
      </section>

      <section className="summaryGrid" aria-label="Project metrics">
        <Metric icon={<Activity />} label="Average risk" value={`${average}%`} />
        <Metric icon={<ShieldAlert />} label="High-priority items" value={String(highRisk)} />
        <Metric icon={<Clock3 />} label="Review cadence" value="Daily" />
        <Metric icon={<CheckCircle2 />} label="Workflow state" value="Demo ready" />
      </section>

      <section className="dashboard" id="dashboard">
        <div className="panel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Decision Queue</p>
              <h2>Signals that need attention</h2>
            </div>
            <span>{rows.length} scenarios</span>
          </div>
          <div className="rows">
            {rows.map((row) => (
              <button className={row.signal === selected.signal ? "row active" : "row"} key={row.signal} onClick={() => setSelected(row)}>
                <span>{row.signal}</span>
                <strong>{row.status}</strong>
                <i>{row.score}%</i>
              </button>
            ))}
          </div>
        </div>

        <aside className="panel detail">
          <p className="eyebrow">Recommendation</p>
          <h2>{selected.status}: {selected.signal}</h2>
          <p>{selected.note}</p>
          <div className="scoreBar">
            <span style={{ width: `${selected.score}%` }} />
          </div>
          <ul>
            {metrics.map((metric) => (
              <li key={metric}>{metric}</li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <article className="metric">
      {icon}
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

