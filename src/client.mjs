export const VEIDA_MCP_ENDPOINT = "https://veida.ai/api/mcp";

export const SUPPORTED_RATIOS = {
  "1:1": [1, 1],
  "16:9": [16, 9],
  "9:16": [9, 16],
  "4:3": [4, 3],
  "3:2": [3, 2],
  "2:3": [2, 3],
  "21:9": [21, 9]
};

export function computePrintDimensions({ basePx = 2048, aspectRatio = "16:9", dpi = 300 } = {}) {
  const pair = SUPPORTED_RATIOS[aspectRatio];
  if (!pair) throw new Error(`Unsupported aspect ratio: ${aspectRatio}`);
  const [rw, rh] = pair;
  const width = rw >= rh ? basePx : Math.round((basePx * rw) / rh / 8) * 8;
  const height = rh >= rw ? basePx : Math.round((basePx * rh) / rw / 8) * 8;
  return {
    width,
    height,
    megapixels: Number(((width * height) / 1e6).toFixed(2)),
    inches: { width: Number((width / dpi).toFixed(2)), height: Number((height / dpi).toFixed(2)) },
    cm: { width: Number(((width / dpi) * 2.54).toFixed(1)), height: Number(((height / dpi) * 2.54).toFixed(1)) }
  };
}

export function buildMcpRequest(method, params = {}, id = 1) {
  if (!method || typeof method !== "string") throw new Error("MCP method is required");
  return { jsonrpc: "2.0", id, method, params };
}

export async function callVeidaMcp(method, params = {}, { endpoint = VEIDA_MCP_ENDPOINT, apiKey = process.env.VEIDA_API_KEY, id = 1, fetchImpl = fetch } = {}) {
  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream"
  };
  if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;
  const res = await fetchImpl(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify(buildMcpRequest(method, params, id))
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Veida MCP HTTP ${res.status}: ${text.slice(0, 200)}`);
  const dataLine = text.split("\n").find((l) => l.startsWith("data:"));
  return JSON.parse(dataLine ? dataLine.slice(5).trim() : text);
}
