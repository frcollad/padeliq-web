import MetricCard from "./MetricCard.jsx";

function PerformanceScreen() {
  return (
    <main className="app-screen">
      <section className="screen-header">
        <p className="eyebrow">RENDIMIENTO</p>
        <h1>Evolución del jugador</h1>
        <p>Compara tus métricas y descubre dónde estás mejorando.</p>
      </section>

      <section className="performance-grid">
        <MetricCard title="Puntos ganados" value="72%" variation="+8%" />
        <MetricCard title="Puntos en red" value="65%" variation="+6%" />
        <MetricCard title="Errores no forzados" value="18" variation="-12%" />
        <MetricCard title="Toma de decisión" value="74%" variation="+9%" />
      </section>

      <section className="chart-card">
        <h2>Comparativa de últimos partidos</h2>

        <div className="fake-chart">
          <span style={{ height: "45%" }}></span>
          <span style={{ height: "58%" }}></span>
          <span style={{ height: "52%" }}></span>
          <span style={{ height: "70%" }}></span>
          <span style={{ height: "78%" }}></span>
          <span style={{ height: "72%" }}></span>
        </div>

        <p>
          Tu evolución mejora especialmente cuando subes a la red después de
          bola profunda. El área principal de mejora sigue siendo la defensa de
          fondo.
        </p>
      </section>
    </main>
  );
}

export default PerformanceScreen;
