// Agent Tower widget for Scriptable (iPhone). Paste this whole script into a new Scriptable script.
const URL_JSON = "https://raw.githubusercontent.com/hamjeru0-cmyk/dashboard/main/tower.json";
const TOKEN = ""; // only needed if the dashboard repo is private (GitHub token with repo read)
const TOWER = "https://claude.ai/artifact/EsScfqz1Hhw4ZLq1U2ziyn";

async function load() {
  const r = new Request(URL_JSON + "?t=" + Date.now());
  if (TOKEN) r.headers = { Authorization: "token " + TOKEN };
  return await r.loadJSON();
}
let d;
try { d = await load(); } catch (e) { d = null; }

const w = new ListWidget();
w.backgroundColor = new Color("#14182b");
w.url = TOWER;
w.setPadding(12, 14, 12, 14);

const t = w.addText("AGENT TOWER");
t.font = Font.boldSystemFont(11); t.textColor = new Color("#9aa4d6");
w.addSpacer(6);

if (!d || !d.counts) {
  const e = w.addText("Can't load status"); e.textColor = Color.white(); e.font = Font.systemFont(13);
} else {
  const row = w.addStack(); row.centerAlignContent();
  function chip(n, label, hex) {
    const s = row.addStack(); s.layoutVertically(); s.centerAlignContent();
    const a = s.addText(String(n)); a.font = Font.boldSystemFont(26); a.textColor = new Color(hex);
    const b = s.addText(label); b.font = Font.systemFont(10); b.textColor = new Color("#9aa4d6");
    row.addSpacer(16);
  }
  chip(d.counts.waiting || 0, "waiting", "#ff5a5f");
  chip(d.counts.working || 0, "working", "#ffd166");
  chip(d.counts.done || 0, "done", "#5ee6a8");
  w.addSpacer(8);
  const list = (d.waiting || []).slice(0, config.widgetFamily === "small" ? 1 : 3);
  for (const a of list) {
    const x = w.addText("● " + a.name + ": " + a.task);
    x.font = Font.systemFont(11); x.textColor = new Color("#ffb3b6"); x.lineLimit = 1;
    x.url = a.link;
  }
  if (!list.length) {
    const x = w.addText("Nothing needs you"); x.font = Font.systemFont(12); x.textColor = new Color("#5ee6a8");
  }
  w.addSpacer();
  const u = w.addText("updated " + new Date(d.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  u.font = Font.systemFont(9); u.textColor = new Color("#6b7399");
}
w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
if (config.runsInWidget) Script.setWidget(w); else await w.presentMedium();
Script.complete();
