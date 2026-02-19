# Custom MCP Weather Server

A Model Context Protocol (MCP) server that provides weather information for various cities. Integrate with Cursor IDE to enable AI assistants to fetch weather data.

## Quick Start

### Installation

```bash
npm install
```

### Add to Cursor IDE

1. Open Cursor Settings (JSON): `Ctrl+Shift+P` → "Preferences: Open User Settings (JSON)"
2. Add this configuration:

```json
{
  "mcpServers": {
    "my-weather-server": {
      "command": "node",
      "args": ["D:\\Learnings\\AI Learning\\MCP Server\\node-tool\\index.js"],
      "env": {}
    }
  }
}
```

**Note:** Replace the path with your absolute path to `index.js` (use `\\` for Windows or `/` for Mac/Linux)

3. Restart Cursor IDE
4. Test by asking: "What's the weather in Delhi?"

## Usage

### Tool: `get_weather`

Get weather information for a city.

**Parameters:** `city` (string) - e.g., "Delhi", "Mumbai", "Bangalore"

**Supported Cities:**
- Delhi: 30°C, Sunny
- Mumbai: 28°C, Humid  
- Bangalore: 25°C, Cloudy
- Others: Default (27°C, Unknown)

## Customization

### Add More Cities

Edit `index.js` and add to the `weatherData` object:

```javascript
const weatherData = {
  Delhi: { temp: 30, condition: "Sunny" },
  // Add your city
  "New City": { temp: 22, condition: "Rainy" },
};
```

### Use Real Weather API

1. Install API client: `npm install axios`
2. Update `get_weather` handler in `index.js` to make API calls
3. Add API key to environment variables

## Troubleshooting

- **Server not starting**: Check Node.js is installed (`node --version`) and dependencies (`npm install`)
- **Tool not available**: Restart Cursor after configuration, check path separators
- **Permission issues**: Ensure Node.js can execute the script

## Resources

- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk/tree/v1.x) - Official SDK docs and examples

## License

ISC
