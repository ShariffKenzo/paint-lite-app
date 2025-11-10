import React from "react";
import { observer } from "mobx-react-lite";
import { canvasStore } from "../../stores/CanvasStore";

const ShapeControls: React.FC = observer(() => {
  return (
    <div>
      <h4>Shape Options</h4>
      <label>Color:</label>
      <input
        type="color"
        value={canvasStore.selectedColor}
        onChange={(e) => canvasStore.setColor(e.target.value)}
      />
      <br />
      <label>Shape:</label>
      <select
        value={canvasStore.selectedShape}
        onChange={(e) =>
          canvasStore.setShape(e.target.value as "circle" | "square")
        }
      >
        <option value="circle">Circle</option>
        <option value="square">Square</option>
      </select>
    </div>
  );
});

export default ShapeControls;
