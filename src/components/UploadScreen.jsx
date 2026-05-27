import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAnalysis } from "../context/useAnalysis.js";

function UploadScreen() {
  const navigate = useNavigate();
  const { startAnalysis } = useAnalysis();
  const [videoFile, setVideoFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [players, setPlayers] = useState({
    main: "Paco",
    partner: "Álex",
    opponent1: "Mario",
    opponent2: "Santi"
  });
  const [level, setLevel] = useState("Avanzado");
  const [matchType, setMatchType] = useState("Partido oficial");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setVideoFile(file);
    setFileName(file?.name || "");
  };

  const handleSubmit = () => {
    if (!videoFile) {
      alert("Selecciona un vídeo antes de procesar el análisis.");
      return;
    }

    startAnalysis({
      videoFile,
      fileName,
      players,
      level,
      matchType
    });

    navigate("/processing");
  };

  return (
    <main className="app-screen">
      <section className="screen-header">
        <p className="eyebrow">NUEVO ANÁLISIS</p>
        <h1>Sube tu partido</h1>
        <p>
          Añade el vídeo del partido y algunos datos básicos. PadelIQ generará
          un informe táctico con errores, fortalezas y recomendaciones.
        </p>
      </section>

      <section className="upload-layout">
        <div className="upload-box">
          <div className="upload-icon">⬆</div>
          <h2>Arrastra tu vídeo aquí</h2>
          <p>Formatos permitidos: MP4, MOV · Máx. 5GB · 90 min</p>
          <label className="upload-button">
            <input type="file" accept="video/*" onChange={handleFileChange} />
            Seleccionar vídeo
          </label>
          {fileName && <p className="file-name">Archivo: {fileName}</p>}
        </div>

        <form className="form-card" onSubmit={(event) => event.preventDefault()}>
          <label>
            Jugador principal
            <input
              type="text"
              value={players.main}
              onChange={(event) => setPlayers({ ...players, main: event.target.value })}
            />
          </label>

          <label>
            Pareja
            <input
              type="text"
              value={players.partner}
              onChange={(event) => setPlayers({ ...players, partner: event.target.value })}
            />
          </label>

          <label>
            Rival 1
            <input
              type="text"
              value={players.opponent1}
              onChange={(event) => setPlayers({ ...players, opponent1: event.target.value })}
            />
          </label>

          <label>
            Rival 2
            <input
              type="text"
              value={players.opponent2}
              onChange={(event) => setPlayers({ ...players, opponent2: event.target.value })}
            />
          </label>

          <label>
            Nivel
            <select value={level} onChange={(event) => setLevel(event.target.value)}>
              <option>Iniciación</option>
              <option>Intermedio</option>
              <option>Avanzado</option>
              <option>Competición</option>
            </select>
          </label>

          <label>
            Tipo de partido
            <select value={matchType} onChange={(event) => setMatchType(event.target.value)}>
              <option>Partido amistoso</option>
              <option>Partido oficial</option>
              <option>Entrenamiento</option>
            </select>
          </label>

          <button type="button" className="btn btn-primary full" onClick={handleSubmit}>
            Procesar análisis
          </button>
        </form>
      </section>
    </main>
  );
}

export default UploadScreen;
