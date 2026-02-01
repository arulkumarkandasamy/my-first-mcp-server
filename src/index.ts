import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fetch from "node-fetch";
import fs from "fs/promises";
import path from "path";


const server = new McpServer({
  name: "my-super-server",
  version: "1.0.0",
});

// --- HELPER FUNCTIONS ---

// Helper to ensure we only touch files in the safe directory
function getSafePath(filename: string) {
  const safeName = path.basename(filename);
  return path.join(NOTES_DIR, safeName);
}

// Helper to fetch data safely
async function fetchWeather(url: string) {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "weather-app/1.0" }
    });
    if (!response.ok) return null;
    return response.json();
  } catch (error) {
    return null;
  }
}

// --- TOOLS ---

// TOOL 1: Weather (Now Crash-Proof!)
server.tool(
  "get-weather",
  { city: z.string() },
  async ({ city }) => {
    try {
      // Note: NWS is US-only. We default to San Francisco for this demo
      // if we can't geocode the city.
      const lat = "37.7749";
      const lon = "-122.4194";

      // Get grid point
      const pointsUrl = `https://api.weather.gov/points/${lat},${lon}`;
      const pointsData: any = await fetchWeather(pointsUrl);
      
      if (!pointsData) {
        return { 
          content: [{ type: "text", text: "Error: Could not fetch location data from NWS (API might be down or blocked)." }],
          isError: true 
        };
      }

      // Get forecast
      const forecastUrl = pointsData.properties.forecast;
      const forecastData: any = await fetchWeather(forecastUrl);

      if (!forecastData) {
         return { 
          content: [{ type: "text", text: "Error: Could not fetch forecast data." }],
          isError: true 
        };
      }

      const current = forecastData.properties.periods[0];
      return {
        content: [{ 
          type: "text", 
          text: `Forecast for San Francisco (NWS Example): ${current.name} - ${current.detailedForecast}` 
        }],
      };
    } catch (error: any) {
      return { 
        content: [{ type: "text", text: `Detailed Error: ${error.message}` }],
        isError: true 
      };
    }
  }
);

// --- START SERVER ---
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});