import React, { useState, useCallback } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

const STORAGE_KEY = "excalidraw-board-state";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveState(elements, state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ elements, state }));
  } catch {}
}

export default function App() {
  const saved = loadState();
  const [initialData] = useState(
    saved ? { elements: saved.elements, appState: saved.state } : null
  );

  const onChange = useCallback((elements, state) => {
    saveState(elements, {
      viewBackgroundColor: state.viewBackgroundColor,
      zoom: state.zoom,
      scrollX: state.scrollX,
      scrollY: state.scrollY,
    });
  }, []);

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Excalidraw
        initialData={initialData}
        onChange={onChange}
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
