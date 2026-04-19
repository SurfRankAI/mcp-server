import { api } from '../client.js';

export const reportTools = [
  {
    name: 'trigger_report',
    description:
      'Queue a new AI-visibility report for a project. Cost: 0.3 credits × keywords × engines. ' +
      'Returns immediately with a job ID (202). Poll `get_report` or `list_reports` to check status.',
    inputSchema: {
      type: 'object',
      properties: { projectId: { type: 'string' } },
      required: ['projectId'],
    },
    handler: async ({ projectId }) => api.post(`/projects/${projectId}/reports/trigger`),
  },
  {
    name: 'list_reports',
    description: 'List recent reports for a project (most recent first).',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        limit: { type: 'number', description: 'Max reports to return. Default 10.' },
      },
      required: ['projectId'],
    },
    handler: async ({ projectId, limit }) =>
      api.get(`/projects/${projectId}/reports`, { limit }),
  },
  {
    name: 'get_report',
    description: 'Get a single report by ID, including score, trends, and per-engine breakdowns.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        reportId: { type: 'string' },
      },
      required: ['projectId', 'reportId'],
    },
    handler: async ({ projectId, reportId }) =>
      api.get(`/projects/${projectId}/reports/${reportId}`),
  },
  {
    name: 'get_latest_analyses',
    description:
      "Get the per-keyword analyses from the project's most recent completed report. " +
      'Useful for inspecting which prompts mention the brand and which engines surfaced it.',
    inputSchema: {
      type: 'object',
      properties: { projectId: { type: 'string' } },
      required: ['projectId'],
    },
    handler: async ({ projectId }) =>
      api.get(`/projects/${projectId}/reports/latest/analyses`),
  },
];
