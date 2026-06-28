import React from "react";
import { createRoot } from "react-dom/client";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Excalidraw
        langCode="ru"
        UIOptions={{
          canvasActions: {
            saveToActiveFile: true,
            loadScene: true,
            export: { saveFileToDisk: true },
          },
        }}
      />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
