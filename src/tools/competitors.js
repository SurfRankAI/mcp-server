import { api } from '../client.js';

export const competitorTools = [
  {
    name: 'list_competitors',
    description: 'List all tracked competitors for a project.',
    inputSchema: {
      type: 'object',
      properties: { projectId: { type: 'string' } },
      required: ['projectId'],
    },
    handler: async ({ projectId }) => api.get(`/projects/${projectId}/competitors`),
  },
  {
    name: 'add_competitor',
    description: 'Add a competitor domain to a project for side-by-side visibility tracking.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        domain: { type: 'string', description: 'Competitor root domain' },
        name: { type: 'string', description: 'Display name (optional)' },
      },
      required: ['projectId', 'domain'],
    },
    handler: async ({ projectId, ...body }) =>
      api.post(`/projects/${projectId}/competitors`, body),
  },
  {
    name: 'delete_competitor',
    description: 'Remove a competitor from a project.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        competitorId: { type: 'string' },
      },
      required: ['projectId', 'competitorId'],
    },
    handler: async ({ projectId, competitorId }) =>
      api.delete(`/projects/${projectId}/competitors/${competitorId}`),
  },
];
