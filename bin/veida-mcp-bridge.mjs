#!/usr/bin/env node
import readline from "node:readline";
import { VEIDA_MCP_ENDPOINT } from "../src/client.mjs";

const endpoint = process.env.VEIDA_MCP_URL || VEIDA_MCP_ENDPOINT;
const apiKey = process.env.VEIDA_API_KEY || "";

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log("veida-mcp-bridge — stdio-to-Streamable-HTTP proxy for https://veida.ai/api/mcp");
  process.exit(0);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const headers = { "Content-Type": "application/json", "Accept": "application/json, text/event-stream" };
    if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;
    const res = await fetch(endpoint, { method: "POST", headers, body: trimmed });
    const text = await res.text();
    const dataLine = text.split("\n").find((l) => l.startsWith("data:"));
    process.stdout.write((dataLine ? dataLine.slice(5).trim() : text.trim()) + "\n");
  } catch (err) {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32000, message: err.message } }) + "\n");
  }
});
