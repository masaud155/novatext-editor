const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const source = path.join(root, "src", "package", "styles.css");
const target = path.join(root, "dist", "styles.css");

fs.mkdirSync(path.dirname(target), { recursive: true });
fs.copyFileSync(source, target);
