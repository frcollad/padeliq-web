import { createContext, useReducer } from "react";

const initialState = {
  status: "idle",
  analysis: {
    videoFile: null,
    fileName: "",
    players: {
      main: "Paco",
      partner: "Álex",
      opponent1: "Mario",
      opponent2: "Santi"
    },
    level: "Avanzado",
    matchType: "Partido oficial",
    startedAt: null
  },
  report: null
};

function analysisReducer(state, action) {
  switch (action.type) {
    case "START_ANALYSIS":
      return {
        ...state,
        status: "processing",
        analysis: {
          ...action.payload,
          startedAt: new Date().toISOString()
        },
        report: null
      };
    case "COMPLETE_ANALYSIS":
      return {
        ...state,
        status: "completed",
        report: action.payload.report
      };
    case "RESET_ANALYSIS":
      return initialState;
    default:
      return state;
  }
}

const AnalysisContext = createContext(null);

export { AnalysisContext };

export function AnalysisProvider({ children }) {
  const [state, dispatch] = useReducer(analysisReducer, initialState);

  const startAnalysis = (payload) =>
    dispatch({ type: "START_ANALYSIS", payload });

  const completeAnalysis = (report) =>
    dispatch({ type: "COMPLETE_ANALYSIS", payload: { report } });

  const resetAnalysis = () => dispatch({ type: "RESET_ANALYSIS" });

  return (
    <AnalysisContext.Provider
      value={{
        ...state,
        startAnalysis,
        completeAnalysis,
        resetAnalysis
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}
