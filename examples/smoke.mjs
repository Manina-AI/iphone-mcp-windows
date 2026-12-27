// Start the Manina MCP server, list its tools, then call `devices`.
// Usage: node examples/smoke.mjs   (no packages needed; Node.js 18+)
import { spawn } from "node:child_process";

// On Windows `manina` is a .cmd file, so it starts through cmd.exe (as in mcp.json).
const server = process.platform === "win32"
  ? spawn("cmd", ["/c", "manina", "mcp"])
  : spawn("manina", ["mcp"]);
const pending = new Map();
let buffer = "";

server.stdout.on("data", (chunk) => {
  buffer += chunk;
  let line;
  while ((line = buffer.indexOf("\n")) >= 0) {
    const msg = JSON.parse(buffer.slice(0, line));
    buffer = buffer.slice(line + 1);
    pending.get(msg.id)?.(msg);
  }
});
server.stderr.pipe(process.stderr);

let nextId = 1;
function call(method, params = {}) {
  const id = nextId++;
  server.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  return new Promise((resolve) => pending.set(id, resolve));
}

await call("initialize", {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "smoke", version: "1.0.0" },
});
server.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");

const { result: tools } = await call("tools/list");
console.log("tools:", tools.tools.map((t) => t.name).join(", "));

const { result: devices } = await call("tools/call", { name: "devices", arguments: {} });
console.log(devices.content.map((c) => c.text).join("\n"));

server.kill();
