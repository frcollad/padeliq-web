function DashboardPreview() {
  return (
    <div className="dashboard-card">
      <div className="dashboard-header">
        <div>
          <p>Informe inteligente</p>
          <small>Partido del 24 de mayo</small>
        </div>
        <button>Compartir informe</button>
      </div>

      <div className="score-card">
        <div>
          <strong>Paco / Álex</strong>
        </div>
        <div className="score">
          6-4 | 3-6 | 6-3
          <span>Victoria</span>
        </div>
        <div>
          <strong>Mario / Santi</strong>
        </div>
      </div>

      <h3>Momentos clave</h3>
      <div className="clips">
        <div>▶ 00:25</div>
        <div>▶ 01:12</div>
        <div>▶ 02:07</div>
      </div>

      <div className="metrics">
        <article>
          <p>Puntos ganados</p>
          <strong>72%</strong>
          <span>+8%</span>
        </article>
        <article>
          <p>Puntos en red</p>
          <strong>65%</strong>
          <span>+6%</span>
        </article>
        <article>
          <p>Errores no forzados</p>
          <strong>18</strong>
          <span className="orange">-12%</span>
        </article>
      </div>
    </div>
  );
}

export default DashboardPreview;
