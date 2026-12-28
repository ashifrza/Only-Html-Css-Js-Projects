// Run once from the repo root: node add-card.js
const fs = require("fs");
const path = require("path");

function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (item.name.startsWith(".") || item.name === "node_modules") continue;
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full);
    else if (item.name.endsWith(".html")) {
      const html = fs.readFileSync(full, "utf8");
      if (html.includes("profile-card.js") || !/<\/body>/i.test(html)) {
        console.log("Skipped:", full);
        continue;
      }
      const src = path.relative(dir, "profile-card.js").split(path.sep).join("/");
      fs.writeFileSync(full, html.replace(/<\/body>/i, (tag) => `  <script src="${src}"></script>\n${tag}`));
      console.log("Added:", full);
    }
  }
}
walk(".");
