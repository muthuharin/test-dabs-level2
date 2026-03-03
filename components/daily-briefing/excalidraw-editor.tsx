"use client";

import dynamic from "next/dynamic";
import "@excalidraw/excalidraw/index.css";

const ExcalidrawComponent = dynamic(
  async () => {
    const { Excalidraw } = await import("@excalidraw/excalidraw");
    return Excalidraw;
  },
  {
    ssr: false,
    loading: () => (
      <div style={{ height: "100%", width: "100%" }} className="flex items-center justify-center bg-muted/10">
        <p className="text-muted-foreground text-sm">Loading canvas...</p>
      </div>
    ),
  }
);

export function ExcalidrawEditor() {
  return (
    <div style={{ height: "100%", width: "100%" }}>
      <ExcalidrawComponent />
    </div>
  );
}
