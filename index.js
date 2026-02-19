import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";


const server = new McpServer(
    { 
        name: 'my-server', 
        version: '1.0.0' 
    }
);

// Register tool
server.tool(
  "get_weather",
  {
    city: "string",
  },
  async ({ city }) => {
    // Mock weather logic
    const weatherData = {
      Delhi: { temp: 30, condition: "Sunny" },
      Mumbai: { temp: 28, condition: "Humid" },
      Bangalore: { temp: 25, condition: "Cloudy" },
    };

    const data = weatherData[city] || {
      temp: 27,
      condition: "Unknown",
    };

    return {
      content: [
        {
          type: "text",
          text: `Weather in ${city}: ${data.temp}°C, ${data.condition}`,
        },
      ],
    };
  }
);

// Start server
async function init() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.log("MCP Server running on port 3000");
}

init().catch((err) => {
    console.error("Error starting MCP Server:", err);
})