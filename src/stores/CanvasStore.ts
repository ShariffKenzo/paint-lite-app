import { makeAutoObservable } from "mobx";

export type Tool = "shape" | "fill" | "brush" | null;
export type ShapeType = "circle" | "square";

export interface Layer {
  type: Tool;
  color: string;
  shape?: ShapeType;
  x?: number;
  y?: number;
  points?: { x: number; y: number }[];
}

class CanvasStore {
  selectedTool: Tool = null;
  selectedColor: string = "#ff0000";
  selectedShape: ShapeType = "circle";
  layers: Layer[] = [];
  backgroundColor: string = "#ffffff";

  constructor() {
    makeAutoObservable(this);
  }

  // Tool selection
  setTool(tool: Tool) {
    this.selectedTool = tool;
  }

  setColor(color: string) {
    this.selectedColor = color;
  }

  setShape(shape: ShapeType) {
    this.selectedShape = shape;
  }

  // Layer
  addLayer(layer: Layer) {
    this.layers.push(layer);
  }

  // Background colour
  setBackground(color: string) {
    this.backgroundColor = color;
    this.addLayer({ type: "fill", color });
  }
}

export const canvasStore = new CanvasStore();
