const { app, BrowserWindow, ipcMain, Menu, screen } = require("electron");
const path = require("path");

let petWindow;
let dragStart;

function createWindow() {
  petWindow = new BrowserWindow({
    width: 260,
    height: 290,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    hasShadow: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  petWindow.setAlwaysOnTop(true, "floating");
  petWindow.loadFile(path.join(__dirname, "index.html"));
}

function clampToWorkArea(x, y) {
  const display = screen.getDisplayNearestPoint({ x, y });
  const area = display.workArea;
  const [width, height] = petWindow.getSize();

  return [
    Math.min(Math.max(x, area.x), area.x + area.width - width),
    Math.min(Math.max(y, area.y), area.y + area.height - height)
  ];
}

app.whenReady().then(() => {
  createWindow();

  ipcMain.on("drag-start", (_event, pointer) => {
    const [windowX, windowY] = petWindow.getPosition();
    dragStart = { pointer, windowX, windowY };
  });

  ipcMain.on("drag-move", (_event, pointer) => {
    if (!dragStart || !petWindow) return;

    const nextX = dragStart.windowX + pointer.x - dragStart.pointer.x;
    const nextY = dragStart.windowY + pointer.y - dragStart.pointer.y;
    petWindow.setPosition(...clampToWorkArea(nextX, nextY));
  });

  ipcMain.on("drag-end", () => {
    dragStart = undefined;
  });

  ipcMain.on("show-context-menu", () => {
    const isAlwaysOnTop = petWindow.isAlwaysOnTop();
    const menu = Menu.buildFromTemplate([
      {
        label: isAlwaysOnTop ? "取消置顶" : "始终置顶",
        click: () => petWindow.setAlwaysOnTop(!isAlwaysOnTop, "floating")
      },
      {
        label: "隐藏气泡",
        click: () => petWindow.webContents.send("hide-bubble")
      },
      { type: "separator" },
      { label: "退出", click: () => app.quit() }
    ]);

    menu.popup({ window: petWindow });
  });
});

app.on("window-all-closed", () => app.quit());
