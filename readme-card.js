// Run from the repo root: node readme-card.js  (safe to run more than once)
const fs = require("fs");
const photo = fs.readFileSync("profile-card.js", "utf8").match(/data:image\/jpeg;base64,[A-Za-z0-9+/=]+/)[0];

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Segoe UI, Arial, sans-serif">${body}</svg>`;
const button = (x, fill, label) =>
  `<rect width="160" height="62" fill="#1a1a1a"/><rect x="${x}" y="4" width="137" height="44" rx="14" fill="${fill}" stroke="#444"/><text x="${x + 68.5}" y="31" fill="#fff" font-size="13" text-anchor="middle">${label}</text>`;

fs.mkdirSync("readme-card", { recursive: true });
const save = (name, content) => fs.writeFileSync(`readme-card/${name}.svg`, content);

save("top", svg(320, 118,
  `<path d="M0 118V28Q0 0 28 0H292Q320 0 320 28V118Z" fill="#1a1a1a"/>
   <circle cx="22" cy="24" r="3.5" fill="#A6F75A"/><text x="34" y="28" fill="#999" font-size="12">Available for work</text>
   <clipPath id="c"><circle cx="44" cy="76" r="26"/></clipPath>
   <image href="${photo}" x="18" y="50" width="52" height="52" clip-path="url(#c)"/>
   <text x="84" y="73" fill="#fff" font-size="18" font-weight="600">ASHIF RZA</text>
   <text x="84" y="93" fill="#999" font-size="13">Full Stack Developer</text>`));
save("portfolio", svg(160, 62, button(18, "#454545", "Visit Portfolio")));
save("message", svg(160, 62, button(5, "#303030", "Send Message")));
save("bottom", svg(320, 44,
  `<linearGradient id="g"><stop offset="30%" stop-color="#A6F75A"/><stop offset="100%" stop-color="#FF5B04"/></linearGradient>
   <path d="M0 0H320V16Q320 44 292 44H28Q0 44 0 16Z" fill="url(#g)"/>
   <path d="M0 0H320Q316 14 292 14H28Q4 14 0 0Z" fill="#1a1a1a"/>
   <text x="160" y="33" fill="#111" font-size="13" font-weight="600" text-anchor="middle">⚡ Currently building cool things</text>`));

const img = (name, w, alt) => `<img src="readme-card/${name}.svg" width="${w}" align="top" alt="${alt}">`;
const card = `<!-- profile-card -->
<p align="center">
${img("top", 320, "ASHIF RZA, Full Stack Developer, available for work")}<br>
<a href="https://www.ashifrza.in/">${img("portfolio", 160, "Visit Portfolio")}</a><a href="mailto:ashiffrza@gmail.com">${img("message", 160, "Send Message")}</a><br>
${img("bottom", 320, "Currently building cool things")}
</p>
`;

// remove any profile added earlier, then add exactly one
const readme = fs.readFileSync("README.md", "utf8")
  .split("<!-- profile-card -->")[0]
  .split(/<div align="center">\s*<img src="profile\.jpg"/)[0]
  .replace(/(\s|\n---)+$/, "");
fs.writeFileSync("README.md", `${readme}\n\n---\n\n${card}`);
console.log("README updated with one profile card");
