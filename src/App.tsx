import React from "react";
import Toolbar from "./components/Toolbar";
import ControlPanel from "./components/ControlPanel";
import CanvasArea from "./components/CanvasArea";
import LayersPanel from "./components/LayersPanel";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Toolbar />
      <div style={{ display: "flex", flex: 1, position: "relative" }}>
        <CanvasArea />
        <ControlPanel />
        <LayersPanel />
      </div>
    </div>
  );
}

export default App;
