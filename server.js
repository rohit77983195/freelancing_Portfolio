import express from "express";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3e3;
app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  next();
});
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
express.static.mime.define({
  "application/javascript": ["mjs"],
  "font/woff2": ["woff2"],
  "image/webp": ["webp"],
  "video/mp4": ["mp4"]
});
const spaAliases = ["/home", "/work", "/my-story", "/about"];
for (const alias of spaAliases) {
  app.get(alias, (_req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
  });
}
app.use(
  express.static(__dirname, {
    extensions: ["html"],
    index: "index.html",
    setHeaders: (res, filePath) => {
      if (filePath.endsWith(".woff2")) {
        res.setHeader("Content-Type", "font/woff2");
      } else if (filePath.endsWith(".mjs")) {
        res.setHeader("Content-Type", "application/javascript");
      } else if (filePath.endsWith(".webp")) {
        res.setHeader("Content-Type", "image/webp");
      } else if (filePath.endsWith(".mp4")) {
        res.setHeader("Content-Type", "video/mp4");
      }
    }
  })
);
app.post("*", (_req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json({ ok: true, status: "received" });
});
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
