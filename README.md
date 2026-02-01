# 🌤️ Weather & Personal Assistant MCP Server

A local Model Context Protocol (MCP) server for Claude Desktop. This server equips Claude with the ability to fetch real-time weather data from the National Weather Service (NWS) and manage local notes on your computer.

## 🚀 Features

This server provides the following tools to Claude:

### 1. Weather Tool (`get-weather`)
* **Source:** National Weather Service (NWS) API.
* **Function:** Returns detailed forecast data (temperature, wind, precipitation).
* **Input:** Accepts a city name (defaults to San Francisco for demo purposes if geocoding is skipped).

### 2. Notes System (Optional)
* **`list_notes`**: See all files in your dedicated notes directory.
* **`read_note`**: Read the contents of a specific text file.
* **`write_note`**: Create or overwrite text files to save information permanently.

---

## 🛠️ Prerequisites

* **OS:** Windows 10/11 (or macOS/Linux with path adjustments).
* **Runtime:** [Node.js](https://nodejs.org/) (v18 or higher).
* **Application:** [Claude Desktop App](https://claude.ai/download).

---

## 📦 Installation

1.  **Clone or Download this repository** to your local documents folder.
    * *Example Path:* `C:\Users\YourName\Documents\MCP\my-mcp-server`

2.  **Install Dependencies:**
    Open PowerShell in the project folder and run:
    ```powershell
    npm install
    ```

3.  **Build the Project:**
    Ensure TypeScript is compiled (or use `tsx` to run directly as shown in configuration).

---

## ⚙️ Configuration (Claude Desktop)

To connect this server to Claude, you must edit the Claude Desktop configuration file.

1.  **Open the Config File:**
    * Press `Win + R`
    * Type `%APPDATA%\Claude\claude_desktop_config.json` and press Enter.

2.  **Add the Server Config:**
    * *Note: Replace `YOUR_USERNAME` with your actual Windows username.*
    * *We use absolute paths to prevent connection errors.*

```json
{
  "mcpServers": {
    "weather-server": {
      "command": "node",
      "args": [
        "C:\\Users\\YOUR_USERNAME\\Documents\\MCP\\my-mcp-server\\node_modules\\tsx\\dist\\cli.mjs",
        "C:\\Users\\YOUR_USERNAME\\Documents\\MCP\\my-mcp-server\\src\\index.ts"
      ]
    }
  }
}