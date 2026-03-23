import { build } from "esbuild";
import path from "path";

build({
  entryPoints: [
    path.join("src", "palace.ts"),
    path.join("src", "notebook.ts"),
    path.join("src", "challenge.ts"),
    path.join("src", "challenge_guardians.ts"),
    path.join("src", "discovery.ts"),
    path.join("src", "new_discovery.ts"),
    path.join("src", "load.ts"),
    path.join("src", "login.ts"),
    path.join("src", "learning.ts"),
    path.join("src", "register.ts"),
    path.join("src", "world.ts"),
    path.join("src", "dashboard.ts"),
    path.join("src", "choice.ts"),
    path.join("src", "environment.ts"),
    path.join("src/redux", "index.ts"),
  ],
  bundle: true,
  minify: false,
  sourcemap: true,
  outdir: path.join("public", "dist"),
  target: ["es6"],
  platform: "browser",
  loader: {
    ".png": "file",
    ".css": "file",
  },
}).catch(() => process.exit(1));
