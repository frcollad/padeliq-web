import { useNavigate } from "react-router-dom";
import DashboardPreview from "./DashboardPreview.jsx";

function HomeScreen() {
  const navigate = useNavigate();

  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">TU ENTRENADOR DE PÁDEL CON IA</p>
            <h1>
              Analiza tus partidos <br />
              de pádel con <span>IA</span>
            </h1>
            <p className="hero-text">
              Sube un vídeo y recibe un informe con errores, fortalezas,
              momentos clave y recomendaciones para mejorar tu juego.
            </p>

            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => navigate("/upload")}>Subir partido</button>
              <button className="btn btn-dark" onClick={() => navigate("/report")}>Ver demo</button>
            </div>

            <div className="rating">
              <div className="avatars">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <strong>★★★★★ 4,9/5</strong>
              <p>Más de 1.200 jugadores ya mejoran con PadelIQ</p>
            </div>
          </div>

          <DashboardPreview />
        </section>

        <section className="steps">
          <p className="section-label">CÓMO FUNCIONA</p>
          <h2>Tres pasos para mejorar tu juego</h2>

          <div className="cards three">
            <article>
              <div className="icon blue">1</div>
              <h3>Sube tu vídeo</h3>
              <p>Carga el vídeo de tu partido desde el móvil o la cámara.</p>
            </article>

            <article>
              <div className="icon green">2</div>
              <h3>La IA analiza el partido</h3>
              <p>Detectamos patrones, errores, fortalezas y puntos clave.</p>
            </article>

            <article>
              <div className="icon orange">3</div>
              <h3>Recibe tu informe</h3>
              <p>Obtén métricas, recomendaciones y plan de mejora.</p>
            </article>
          </div>
        </section>

        <section className="features">
          <p className="section-label">FUNCIONES</p>
          <h2>Funciones que marcan la diferencia</h2>

          <div className="cards six">
            <article>
              <h3>Resumen del partido</h3>
              <p>Vista clara del rendimiento general.</p>
            </article>
            <article>
              <h3>Errores frecuentes</h3>
              <p>Identifica qué te está costando puntos.</p>
            </article>
            <article>
              <h3>Momentos clave</h3>
              <p>Clips automáticos de los puntos importantes.</p>
            </article>
            <article>
              <h3>Plan de mejora</h3>
              <p>Recomendaciones personalizadas por nivel.</p>
            </article>
            <article>
              <h3>Comparativa</h3>
              <p>Mide tu evolución partido a partido.</p>
            </article>
            <article>
              <h3>Entrenadores</h3>
              <p>Informes para alumnos y academias.</p>
            </article>
          </div>
        </section>

        <section className="pricing">
          <p className="section-label">ELIGE TU PLAN</p>
          <h2>Planes para cada jugador y entrenador</h2>

          <div className="cards three">
            <article>
              <h3>Free</h3>
              <strong>0 €</strong>
              <p>1 análisis básico al mes.</p>
              <button className="btn btn-outline-light" onClick={() => navigate("/upload")}>Empezar gratis</button>
            </article>

            <article className="highlight">
              <span className="badge">MÁS POPULAR</span>
              <h3>Player</h3>
              <strong>9,99 €/mes</strong>
              <p>5 análisis, informes completos y comparativas.</p>
              <button className="btn btn-primary" onClick={() => navigate("/upload")}>Probar 7 días</button>
            </article>

            <article>
              <h3>Coach</h3>
              <strong>29 €/mes</strong>
              <p>Análisis para alumnos, informes y seguimiento.</p>
              <button className="btn btn-outline-light" onClick={() => navigate("/upload")}>Probar gratis</button>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <div className="logo">
          <span className="logo-mark">◆</span>
          <span>
            Padel<span>IQ</span>
          </span>
        </div>
        <p>La plataforma de análisis de partidos de pádel con inteligencia artificial.</p>
      </footer>
    </>
  );
}

export default HomeScreen;
