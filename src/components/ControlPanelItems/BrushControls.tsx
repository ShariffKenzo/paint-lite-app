import React from "react";
import { observer } from "mobx-react-lite";
import { canvasStore } from "../../stores/CanvasStore";

const BrushControls: React.FC = observer(() => {
  return (
    <div>
      <h4>Brush Options</h4>
      <label>Color:</label>
      <input
        type="color"
        value={canvasStore.selectedColor}
        onChange={(e) => canvasStore.setColor(e.target.value)}
      />
    </div>
  );
});

export default BrushControls;
