import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAnalysis } from "../context/useAnalysis.js";
import { createAnalysisReport } from "../utils/analysisMock.js";

function ProcessingScreen() {
  const [step, setStep] = useState(0);
  const { status, analysis, completeAnalysis } = useAnalysis();
  const navigate = useNavigate();

  const steps = [
    "Subiendo vídeo del partido...",
    "Detectando puntos clave...",
    "Identificando errores repetidos...",
    "Analizando fortalezas del jugador...",
    "Generando recomendaciones personalizadas...",
    "Informe listo"
  ];

  useEffect(() => {
    if (status === "idle") {
      navigate("/upload");
      return;
    }

    if (status === "completed") {
      navigate("/report");
      return;
    }

    const timer = setTimeout(() => {
      if (step < steps.length - 1) {
        setStep(step + 1);
        return;
      }

      completeAnalysis(createAnalysisReport(analysis));
      navigate("/report");
    }, 900);

    return () => clearTimeout(timer);
  }, [step, status, analysis, completeAnalysis, navigate, steps.length]);

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <main className="app-screen processing-screen">
      <section className="processing-card">
        <div className="processing-orb">
          <span></span>
        </div>

        <p className="eyebrow">ANÁLISIS EN CURSO</p>
        <h1>PadelIQ está analizando tu partido</h1>
        <p className="processing-text">
          Estamos convirtiendo el vídeo en un informe táctico con momentos clave,
          errores repetidos y recomendaciones de mejora.
        </p>

        <div className="progress-wrapper">
          <div className="progress-bar">
            <span style={{ width: `${progress}%` }}></span>
          </div>
          <strong>{Math.round(progress)}%</strong>
        </div>

        <div className="processing-steps">
          {steps.map((item, index) => (
            <div
              key={item}
              className={index < step ? "done" : index === step ? "active" : ""}
            >
              <span>{index < step ? "✓" : index === step ? "●" : "○"}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ProcessingScreen;
