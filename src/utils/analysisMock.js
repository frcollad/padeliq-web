export function createAnalysisReport(analysis) {
  const us = `${analysis.players.main} / ${analysis.players.partner}`;
  const them = `${analysis.players.opponent1} / ${analysis.players.opponent2}`;

  return {
    matchDate: "24 de mayo",
    score: "6-4 | 3-6 | 6-3",
    teams: {
      us,
      them
    },
    level: analysis.level,
    matchType: analysis.matchType,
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
    metrics: {
      pointsWon: "72%",
      netPoints: "65%",
      errors: "18",
      decisionMaking: "74%"
    },
    moments: [
      "Mejor punto · 00:25",
      "Error repetido · 01:12",
      "Patrón ganador · 02:07"
    ],
    summary:
      "Tu evolución mejora especialmente cuando subes a la red después de bola profunda. El área principal de mejora sigue siendo la defensa de fondo."
  };
}
