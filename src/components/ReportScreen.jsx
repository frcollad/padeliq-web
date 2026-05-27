import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAnalysis } from "../context/useAnalysis.js";

const demoReport = {
  matchDate: "24 de mayo",
  score: "6-4 | 3-6 | 6-3",
  teams: {
    us: "Paco / Álex",
    them: "Mario / Santi"
  },
  strengths: [
    "Buen porcentaje de puntos ganados en red.",
    "Alta efectividad cuando subes tras saque.",
    "Buen rendimiento en puntos cortos."
  ],
  weaknesses: [
    "Patrón detectado: globo corto + pérdida de red.",
    "18 errores no forzados.",
    "Demasiado riesgo en la bandeja."
  ],
  recommendations: [
    "Mejorar defensa de fondo.",
    "Trabajar globo profundo cruzado.",
    "Ser más agresivo en transición a la red."
  ],
  moments: ["Mejor punto · 00:25", "Error repetido · 01:12", "Patrón ganador · 02:07"],
  summary:
    "Tu evolución mejora especialmente cuando subes a la red después de bola profunda. El área principal de mejora sigue siendo la defensa de fondo."
};

function ReportScreen() {
  const navigate = useNavigate();
  const { status, report } = useAnalysis();
  const data = report || demoReport;

  useEffect(() => {
    if (status === "processing") {
      navigate("/processing");
    }
  }, [status, navigate]);

  return (
    <main className="app-screen">
      <section className="screen-header">
        <p className="eyebrow">INFORME INTELIGENTE</p>
        <h1>Análisis del partido</h1>
        <p>{`Partido del ${data.matchDate} · ${data.teams.us} vs ${data.teams.them}`}</p>
      </section>

      <section className="report-summary">
        <div className="score-big">
          <span>{data.teams.us}</span>
          <strong>{data.score}</strong>
          <span>{data.teams.them}</span>
        </div>

        <button className="btn btn-primary" onClick={() => navigate("/performance")}>
          Ver rendimiento
        </button>
      </section>

      <section className="analysis-grid report-grid">
        <article>
          <h3>Fortalezas</h3>
          {data.strengths.map((item) => (
            <p key={item}>✅ {item}</p>
          ))}
        </article>

        <article>
          <h3>Errores repetidos</h3>
          {data.weaknesses.map((item) => (
            <p key={item}>⚠️ {item}</p>
          ))}
        </article>

        <article>
          <h3>Recomendaciones</h3>
          {data.recommendations.map((item) => (
            <p key={item}>🎯 {item}</p>
          ))}
        </article>
      </section>

      <section className="moments">
        <h2>Momentos clave</h2>

        <div className="clips large">
          {data.moments.map((item) => (
            <div key={item}>▶ {item}</div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ReportScreen;
