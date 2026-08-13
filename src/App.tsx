import { useAppState } from "./hooks/useAppState";
import { Dashboard } from "./components/Dashboard";
import { Walkthrough } from "./components/Walkthrough";
import { SummaryScreen } from "./components/SummaryScreen";

function App() {
  const { state, setState, resetAll } = useAppState();

  return (
    <div className="min-h-screen bg-white">
      {state.screen === "dashboard" && (
        <Dashboard state={state} setState={setState} />
      )}
      {state.screen === "walkthrough" && (
        <Walkthrough state={state} setState={setState} />
      )}
      {state.screen === "summary" && (
        <SummaryScreen state={state} setState={setState} onRestart={resetAll} />
      )}
    </div>
  );
}

export default App;
