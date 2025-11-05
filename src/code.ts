// Plugin controller for Figma side
console.log("Plugin code.ts is loading...");

try {
  figma.showUI(__html__, { width: 420, height: 640 });
  console.log("UI shown successfully");
} catch (error) {
  console.error("Failed to show UI:", error);
}

// Handle messages from UI
figma.ui.onmessage = async (msg) => {
  console.log("Received message:", msg);

  switch (msg.type) {
    case "GET_SELECTION_SUMMARY":
      const nodes = figma.currentPage.selection;
      const summary = nodes.map(n => ({
        id: n.id,
        name: n.name,
        type: n.type
      }));
      figma.ui.postMessage({ type: "SELECTION_SUMMARY", summary });
      break;

    case "DUPLICATE_AND_ANNOTATE":
      const { findings } = msg;
      const selection = figma.currentPage.selection;
      
      if (!selection.length) {
        figma.ui.postMessage({ 
          type: "ERROR", 
          message: "Select at least one frame to annotate" 
        });
        return;
      }

      try {
        // Duplicate first selected frame
        const original = selection[0];
        const dup = original.clone();
        dup.x = original.x + original.width + 80;
        dup.name = `${original.name} — Review Notes`;

        // Create annotation group
        const annotations: SceneNode[] = [];
        
        findings.forEach((f: any, i: number) => {
          // Create a rectangle instead of sticky note for compatibility
          const rect = figma.createRectangle();
          rect.resize(200, 100);
          rect.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
          rect.strokes = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
          
          // Add text node
          const text = figma.createText();
          text.characters = `(${i + 1}) ${f.title}\n${f.description}\nFix: ${f.fix || "-"}`;
          text.fontSize = 12;
          
          // Color by severity
          if (f.severity === "high") {
            rect.fills = [{ type: 'SOLID', color: { r: 1, g: 0.6, b: 0.6 } }];
          } else if (f.severity === "medium") {
            rect.fills = [{ type: 'SOLID', color: { r: 1, g: 0.85, b: 0.6 } }];
          } else if (f.severity === "low") {
            rect.fills = [{ type: 'SOLID', color: { r: 0.8, g: 0.95, b: 0.8 } }];
          }
          
          rect.x = dup.x + dup.width + 40;
          rect.y = dup.y + i * 140;
          text.x = rect.x + 10;
          text.y = rect.y + 10;
          
          annotations.push(rect, text);
        });

        // Select the duplicated frame and annotations
        figma.currentPage.selection = [dup, ...annotations];
        figma.viewport.scrollAndZoomIntoView([dup, ...annotations]);
        
        figma.ui.postMessage({ type: "ANNOTATION_DONE", ok: true });
      } catch (error) {
        figma.ui.postMessage({ 
          type: "ERROR", 
          message: `Failed to create annotations: ${error}` 
        });
      }
      break;

    case "CLOSE_PLUGIN":
      figma.closePlugin();
      break;

    default:
      console.log("Unknown message type:", msg.type);
  }
};

// Plugin initialization
console.log("Context-Aware UX Review Plugin loaded");
