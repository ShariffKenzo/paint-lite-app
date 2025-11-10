import React, { useRef, useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { canvasStore } from "../stores/CanvasStore";

const CanvasArea: React.FC = observer(() => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushPoints, setBrushPoints] = useState<{ x: number; y: number }[]>([]);

  // Draw all static layers 
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctxRef.current = ctx;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = canvasStore.backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    canvasStore.layers.forEach((layer) => {
      if (layer.type === "fill") {
        ctx.fillStyle = layer.color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (layer.type === "shape" && layer.x && layer.y) {
        ctx.fillStyle = layer.color;
        if (layer.shape === "circle") {
          ctx.beginPath();
          ctx.arc(layer.x, layer.y, 25, 0, Math.PI * 2);
          ctx.fill();
        } else if (layer.shape === "square") {
          ctx.fillRect(layer.x - 25, layer.y - 25, 50, 50);
        }
      } else if (layer.type === "brush" && layer.points) {
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.beginPath();
        layer.points.forEach((p, i) => {
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
      }
    });
  }, [canvasStore.layers.length, canvasStore.backgroundColor]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (canvasStore.selectedTool === "brush") {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ctx = ctxRef.current;
      if (!ctx) return;
      ctx.strokeStyle = canvasStore.selectedColor;
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
      setBrushPoints([{ x, y }]);
      setIsDrawing(true);
    } else if (canvasStore.selectedTool === "shape") {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      canvasStore.addLayer({
        type: "shape",
        color: canvasStore.selectedColor,
        shape: canvasStore.selectedShape,
        x,
        y,
      });
    } else if (canvasStore.selectedTool === "fill") {
      canvasStore.setBackground(canvasStore.selectedColor);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || canvasStore.selectedTool !== "brush") return;
    const ctx = ctxRef.current;
    const canvas = canvasRef.current;
    if (!ctx || !canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    setBrushPoints((prev) => [...prev, { x, y }]);
  };

  const stopDrawing = () => {
    if (isDrawing && canvasStore.selectedTool === "brush") {
      setIsDrawing(false);
      if (brushPoints.length > 0) {
        canvasStore.addLayer({
          type: "brush",
          color: canvasStore.selectedColor,
          points: brushPoints,
        });
      }
      setBrushPoints([]);
    }
  };

  return (
    <div style={{ flex: 1, padding: "10px" }}>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        style={{
          border: "1px solid #ccc",
          backgroundColor: canvasStore.backgroundColor,
          borderRadius: "8px",
          cursor: canvasStore.selectedTool === "brush" ? "crosshair" : "pointer",
        }}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />
    </div>
  );
});

export default CanvasArea;
