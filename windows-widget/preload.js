"use strict";
const { contextBridge, ipcRenderer } = require("electron");

const invoke = async (channel, ...args) => {
  const r = await ipcRenderer.invoke(channel, ...args);
  if (r.error === undefined) return r.ok;
  throw new Error(r.error);
};
const on = (channel) => (fn) => { ipcRenderer.on(channel, (e, data) => fn(data)); };

contextBridge.exposeInMainWorld("widgetApi", {
  snapshot: () => invoke("snapshot"),
  ws: (msg) => invoke("ws", msg),
  height: (h) => invoke("height", h),
  toggleTop: () => invoke("toggle-top"),
  openSettings: () => invoke("open-settings"),
  openLink: (link) => invoke("open-link", link),
  settings: () => invoke("settings"),
  connect: (c) => invoke("connect", c),
  saveCard: (id, c) => invoke("save-card", id, c),
  addWidget: () => invoke("add-widget"),
  removeWidget: (id) => invoke("remove-widget", id),
  onSnapshot: on("snapshot"), onStatus: on("status"), onStates: on("states"), onSettings: on("settings"),
});
