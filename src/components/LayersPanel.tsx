import React from "react";
import { observer } from "mobx-react-lite";
import { canvasStore } from "../stores/CanvasStore";

const LayersPanel: React.FC = observer(() => {
  return (
    <div
      style={{
        width: "200px",
        padding: "10px",
        background: "#fafafa",
        borderLeft: "1px solid #ddd",
      }}
    >
      <h4>Layers</h4>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {canvasStore.layers.map((layer, index) => (
          <li key={index}>
            Layer {index + 1}: {layer.type} ({layer.color})
          </li>
        ))}
      </ul>
    </div>
  );
});

export default LayersPanel;
