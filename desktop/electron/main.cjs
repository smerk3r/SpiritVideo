const { app, BrowserWindow } = require("electron");
const { spawn } = require("node:child_process");
const path = require("node:path");

let apiProcess;

function startApi() {
  const resources = process.resourcesPath;
  const apiPath = path.join(resources, "backend", "SpiritVideoAPI.exe");
  const ffmpegDir = path.join(resources, "ffmpeg");
  apiProcess = spawn(apiPath, [], {
    windowsHide: true,
    stdio: "ignore",
    env: { ...process.env, PATH: ffmpegDir + path.delimiter + process.env.PATH }
  });
  apiProcess.on("error", (error) => console.error("SpiritVideo API could not start:", error));
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 760,
    minWidth: 820,
    minHeight: 600,
    title: "SpiritVideo",
    backgroundColor: "#11121a",
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, "../dist/index.html"));
}

app.whenReady().then(() => {
  if (app.isPackaged) startApi();
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("before-quit", () => {
  if (apiProcess && !apiProcess.killed) apiProcess.kill();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});