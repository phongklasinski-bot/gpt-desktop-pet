const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("petAPI", {
  startDrag: (pointer) => ipcRenderer.send("drag-start", pointer),
  moveDrag: (pointer) => ipcRenderer.send("drag-move", pointer),
  endDrag: () => ipcRenderer.send("drag-end"),
  showContextMenu: () => ipcRenderer.send("show-context-menu"),
  onHideBubble: (callback) => ipcRenderer.on("hide-bubble", callback)
});
