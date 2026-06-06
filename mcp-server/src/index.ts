import { pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadRegistry, type Registry } from "./registry.js";
import { executeTool, toolDefinitions } from "./tools.js";

const serverName = "european-data-compliance";
const serverVersion = "0.1.0";

export function createServer(registry: Registry = loadRegistry()): McpServer {
  const server = new McpServer({
    name: serverName,
    version: serverVersion
  });

  for (const tool of toolDefinitions) {
    server.registerTool(
      tool.name,
      {
        title: tool.title,
        description: tool.description,
        inputSchema: tool.inputSchema,
        outputSchema: tool.outputSchema
      },
      async (args) => {
        const result = executeTool(tool.name, args, registry);
        return {
          structuredContent: result,
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2)
            }
          ]
        };
      }
    );
  }

  return server;
}

async function main(): Promise<void> {
  const registry = loadRegistry();
  const server = createServer(registry);
  await server.connect(new StdioServerTransport());
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`${serverName} failed to start: ${message}\n`);
    process.exit(1);
  });
}
