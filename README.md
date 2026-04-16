# Rhino MCP: Industrial Design NLP CLI

An industrial design concept building and Rhino 3D modeling assistance tool powered by the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/).

## Overview

This project provides a specialized CLI and MCP server to help industrial designers ideate, structure concepts, and plan their 3D modeling workflow in Rhino. It bridges the gap between high-level design thinking and technical execution.

## Features

### 🛠 Tools

-   **`generate_design_concept`**: Input a brief or keywords to receive structured design concepts, including materiality and form language.
-   **`suggest_rhino_modeling_strategy`**: Get tailored advice on how to model specific geometries in Rhino 3D (SubD, NURBS, Grasshopper).

### 📝 Prompts

-   **`industrial-design-ideation`**: A guided workflow to define target users, core functions, and aesthetic directions for new product concepts.

### 📚 Resources

-   **`industrial-design-principles`**: A curated list of foundational design principles (e.g., Dieter Rams' 10 Principles) for reference during the ideation process.

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or higher)
-   [npm](https://www.npmjs.com/)

### Installation

```bash
git clone <repository-url>
cd rhino-mcp-nlpcli
npm install
```

### Development

Start the development server with hot-reloading:

```bash
npm run dev
```

### Building

Build the project for production:

```bash
npm run build
```

## MCP Configuration

To use this with an MCP client (like Claude Desktop or Gemini), add the following to your configuration:

```json
{
  "mcpServers": {
    "rhino-mcp": {
      "command": "npx",
      "args": ["-y", "@xmcp/cli", "run", "path/to/rhino-mcp-nlpcli/dist/index.js"]
    }
  }
}
```

## License

MIT
