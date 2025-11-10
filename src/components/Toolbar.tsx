import React from "react";
import { observer } from "mobx-react-lite";
import { canvasStore } from "../stores/CanvasStore";

const Toolbar: React.FC = observer(() => {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        padding: "10px",
        background: "#f5f5f5",
        borderBottom: "1px solid #ddd",
      }}
    >
      <button onClick={() => canvasStore.setTool("shape")}>Shape</button>
      <button onClick={() => canvasStore.setTool("fill")}>Fill</button>
      <button onClick={() => canvasStore.setTool("brush")}>Brush</button>
      <button onClick={() => canvasStore.setTool(null)}>None</button>
    </div>
  );
});

export default Toolbar;
