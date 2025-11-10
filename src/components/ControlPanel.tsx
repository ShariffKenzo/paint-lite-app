import React from "react";
import { observer } from "mobx-react-lite";
import { canvasStore } from "../stores/CanvasStore";
import BrushControls from "./ControlPanelItems/BrushControls";
import FillControls from "./ControlPanelItems/FillControls";
import ShapeControls from "./ControlPanelItems/ShapeControls";

const ControlPanel: React.FC = observer(() => {
  const { selectedTool } = canvasStore;

  if (!selectedTool) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        left: 10,
        padding: "10px",
        borderRadius: "8px",
        background: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      }}
    >
      {selectedTool === "shape" && <ShapeControls />}
      {selectedTool === "fill" && <FillControls />}
      {selectedTool === "brush" && <BrushControls />}
    </div>
  );
});

export default ControlPanel;
