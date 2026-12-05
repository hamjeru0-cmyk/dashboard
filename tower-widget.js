// Agent Tower widget for Scriptable: shows the real tower picture. Use a LARGE or MEDIUM widget.
const BASE = "https://raw.githubusercontent.com/hamjeru0-cmyk/dashboard/main/";
const TOKEN = ""; // only if the dashboard repo is private
const TOWER = "https://claude.ai/artifact/EsScfqz1Hhw4ZLq1U2ziyn";

const r = new Request(BASE + "tower.png?t=" + Date.now());
if (TOKEN) r.headers = { Authorization: "token " + TOKEN };
const w = new ListWidget();
w.backgroundColor = new Color("#eef6f7");
w.url = TOWER;
w.setPadding(0, 0, 0, 0);
try {
  const img = await r.loadImage();
  const im = w.addImage(img);
  im.imageSize = new Size(338, 354);
  im.centerAlignImage();
  im.resizable = true;
  im.applyFillingContentMode();
} catch (e) {
  const t = w.addText("Can't load tower"); t.textColor = Color.black(); t.font = Font.systemFont(13);
}
w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
if (config.runsInWidget) Script.setWidget(w); else await w.presentLarge();
Script.complete();
