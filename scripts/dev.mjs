import { spawn } from "child_process";
import net from "net";

function isPortFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(false));
    server.once("listening", () => server.close(() => resolve(true)));
    server.listen(port);
  });
}

async function findPort(start = 3000) {
  for (let port = start; port < start + 50; port++) {
    if (await isPortFree(port)) return port;
  }
  throw new Error("No open port found in range 3000–3049");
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
    console.log(`\n  ▶ RoMustGo dev server → http://localhost:${port}\n`);

    const code = await startDev(port);
    if (code === 0) return;

    // Port was claimed between check and bind — try the next one
    port = await findPort(port + 1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
