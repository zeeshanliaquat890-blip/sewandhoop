// `npm start`: serve the static export if there is one (out/), otherwise run the Next.js server.
import { spawn } from "node:child_process";
import fs from "node:fs";

const port = process.env.PORT || "3000";
const [cmd, args] = fs.existsSync("out/index.html")
  ? ["npx", ["serve", "out", "-l", port, "--no-clipboard"]]
  : ["npx", ["next", "start", "-p", port]];
console.log(`start: ${cmd} ${args.join(" ")}`);
const child = spawn(cmd, args, { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));
