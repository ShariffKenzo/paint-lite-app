import React from "react";
import { observer } from "mobx-react-lite";
import { canvasStore } from "../../stores/CanvasStore";

const FillControls: React.FC = observer(() => {
  return (
    <div>
      <h4>Fill Options</h4>
      <input
        type="color"
        value={canvasStore.selectedColor}
        onChange={(e) => canvasStore.setColor(e.target.value)}
      />
    </div>
  );
});

export default FillControls;
