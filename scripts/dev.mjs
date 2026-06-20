import { spawn } from "child_process";
import net from "net";

const PREFERRED_PORT = Number(process.env.PORT) || 3456;

function isPortFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(false));
    server.once("listening", () => server.close(() => resolve(true)));
    server.listen(port);
  });
}

async function findPort(start = PREFERRED_PORT) {
  for (let port = start; port < start + 20; port++) {
    if (await isPortFree(port)) return port;
  }
  throw new Error(`No open port found starting at ${start}`);
}

function startDev(port) {
  return new Promise((resolve, reject) => {
    const child = spawn("npx", ["next", "dev", "-p", String(port)], {
      stdio: "inherit",
      shell: false,
    });
    child.on("error", reject);
    child.on("exit", (code) => resolve(code ?? 0));
  });
}

async function main() {
  let port = await findPort();

  for (let attempt = 0; attempt < 10; attempt++) {
    console.log("");
    console.log("  ╔══════════════════════════════════════════════════════╗");
    console.log("  ║  RoMustGo.com — local dev server                     ║");
    console.log(`  ║  → http://localhost:${port}                            ║`);
    console.log("  ║  (Do NOT use :3000 — other projects use that port)    ║");
    console.log("  ╚══════════════════════════════════════════════════════╝");
    console.log("");

    const code = await startDev(port);
    if (code === 0) return;

    port = await findPort(port + 1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
