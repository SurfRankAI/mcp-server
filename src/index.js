#!/usr/bin/env node
/**
 * SurfRank MCP server (stdio transport).
 *
 * Exposes the SurfRank public API as Model Context Protocol tools so any
 * MCP-compatible AI agent (Claude Desktop, Claude Code, Cursor, Windsurf,
 * ChatGPT MCP connectors) can call it.
 *
 * Configuration is entirely via environment variables — nothing is written
 * to disk and nothing persists between runs:
 *
 *   SURFRANK_API_KEY   (required) — your SurfRank API key (starts with `sr_`)
 *   SURFRANK_API_URL   (optional) — override the base URL (default: prod)
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { projectTools } from './tools/projects.js';
import { keywordTools } from './tools/keywords.js';
import { reportTools } from './tools/reports.js';
import { quickTestTools } from './tools/quickTest.js';
import { keywordResearchTools } from './tools/keywordResearch.js';
import { competitorTools } from './tools/competitors.js';
import { opportunityTools } from './tools/opportunities.js';

const ALL_TOOLS = [
  ...projectTools,
  ...keywordTools,
  ...reportTools,
  ...quickTestTools,
  ...keywordResearchTools,
  ...competitorTools,
  ...opportunityTools,
];

const toolByName = new Map(ALL_TOOLS.map((t) => [t.name, t]));

const server = new Server(
  {
    name: 'surfrank',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List tools — the schema strips the `handler` fn before sending over stdio.
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: ALL_TOOLS.map(({ name, description, inputSchema }) => ({
      name,
      description,
      inputSchema,
    })),
  };
});

// Execute a tool.
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;
  const tool = toolByName.get(name);
  if (!tool) {
    return {
      isError: true,
      content: [{ type: 'text', text: `Unknown tool: ${name}` }],
    };
  }

  try {
    const result = await tool.handler(args);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (err) {
    // Surface the SurfRank error message verbatim so the model can react
    // (e.g. "insufficient credits" → tell the user to top up).
    const message = err?.message || 'Unknown error';
    return {
      isError: true,
      content: [{ type: 'text', text: message }],
    };
  }
});

const transport = new StdioServerTransport();
server.connect(transport).catch((err) => {
  console.error('Failed to start SurfRank MCP server:', err);
  process.exit(1);
});
