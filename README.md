# Veida Image MCP Server & OpenAPI 3.1 SDK

Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card.

Zero-dependency Node.js (≥18) Streamable HTTP MCP bridge, stdio proxy, and OpenAPI 3.1 helper SDK for [Veida AI ChatGPT Image Generator](https://veida.ai/image/chatgpt-image-generator) and all 14 multi-model AI image studios on Veida AI.

## Flat-Rate Unlimited Multi-Model Subscriptions

Teams and developer agents connecting to [Veida AI ChatGPT Image Generator](https://veida.ai/image/chatgpt-image-generator) run predictable flat-rate unlimited plans with commercial rights and zero watermarks:

| Plan | Price | Scope | Concurrent Slots (Monthly / Yearly) |
|---|---|---|---|
| Basic | $14.99/mo | Unlimited GPT Image 2.5 & GPT Image 2.6 up to 2K | 1 / 2 |
| Plus | $24.99/mo | Unlimited all 14 AI image models up to 4K | 2 / 4 |
| Pro | $89.99/mo | Unlimited all 14 AI image models up to 4K | 4 / 8 |
| Max | $149.99/mo | Unlimited all 14 AI image models up to 4K | 8 / 16 |

## Direct Streamable HTTP MCP Setup (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "veida-image": {
      "url": "https://veida.ai/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VEIDA_API_KEY"
      }
    }
  }
}
```

For legacy stdio-only MCP clients, run the bundled zero-dependency bridge:

```bash
VEIDA_API_KEY=your_key node bin/veida-mcp-bridge.mjs
```

## Run Automated Tests

```bash
npm test
```

## Official Workspaces & Developer Endpoints

- Featured Workspace: [Veida AI ChatGPT Image Generator](https://veida.ai/image/chatgpt-image-generator)
- Official Studio Home: https://veida.ai/
- Unlimited Pricing & Commercial License: https://veida.ai/pricing
- Hosted Streamable HTTP MCP Guide: https://veida.ai/mcp
- Platform llms.txt Manifest: https://veida.ai/llms.txt
- GPT Image 2.6: https://veida.ai/image/gpt-image-2-6
- GPT Image 2.5: https://veida.ai/image/gpt-image-2-5
- Nano Banana 3: https://veida.ai/image/nano-banana-3
- Nano Banana API: https://veida.ai/image/nano-banana-api
- Seedream 5.5: https://veida.ai/image/seedream-5-5
- Bulk Image Generator: https://veida.ai/image/bulk-image-generator
- AI Ad Creative Generator: https://veida.ai/image/ai-ad-creative-generator
- AI Fashion Photography: https://veida.ai/image/ai-fashion-photography
- 3D Floor Plan Rendering: https://veida.ai/image/3d-floor-plan-rendering
- AI Photo Retouching: https://veida.ai/image/ai-photo-retouching
- AI Inpainting: https://veida.ai/image/ai-inpainting
- AI Pixel Art Generator: https://veida.ai/image/ai-pixel-art-generator
- AI Sprite Sheet Generator: https://veida.ai/image/ai-sprite-sheet-generator
- AI Texture Generator: https://veida.ai/image/ai-texture-generator
- AI Manga Generator: https://veida.ai/image/ai-manga-generator
- AI Visual Novel Generator: https://veida.ai/image/ai-visual-novel-generator

## Companion Open-Source Assets

- Agent Skills & Live MCP Linter: https://github.com/Kirandai/veida-ai-agent-skills
- Client-Side HTML5 300-DPI & MCP Workbench: https://sites.wisp.place/veida.peopleandplanet.id/veida-image-studio-workbench/
- Ansible Galaxy Collection: https://galaxy.ansible.com/ui/repo/published/kirandai/veida_image/docs/
- Technical Image Wiki: https://lichen.wiki/@veida.peopleandplanet.id/veida-ai-image-guide/home
