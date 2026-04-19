import { api } from '../client.js';

export const keywordTools = [
  {
    name: 'list_keywords',
    description: 'List all tracked keywords (prompts) for a project.',
    inputSchema: {
      type: 'object',
      properties: { projectId: { type: 'string' } },
      required: ['projectId'],
    },
    handler: async ({ projectId }) => api.get(`/projects/${projectId}/keywords`),
  },
  {
    name: 'add_keyword',
    description:
      'Add a single keyword (prompt) to a project. SurfRank will query every configured AI ' +
      'engine with this prompt on the next report run.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        phrase: { type: 'string', description: 'The prompt text, e.g. "best crm software"' },
      },
      required: ['projectId', 'phrase'],
    },
    handler: async ({ projectId, phrase }) =>
      api.post(`/projects/${projectId}/keywords`, { phrase }),
  },
  {
    name: 'add_keywords_bulk',
    description: 'Add multiple keywords to a project in one call. Respects per-plan keyword caps.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        keywords: {
          type: 'array',
          items: {
            type: 'object',
            properties: { phrase: { type: 'string' } },
            required: ['phrase'],
          },
          minItems: 1,
        },
      },
      required: ['projectId', 'keywords'],
    },
    handler: async ({ projectId, keywords }) =>
      api.post(`/projects/${projectId}/keywords/bulk`, { keywords }),
  },
  {
    name: 'delete_keyword',
    description: 'Delete a single keyword from a project.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        keywordId: { type: 'string' },
      },
      required: ['projectId', 'keywordId'],
    },
    handler: async ({ projectId, keywordId }) =>
      api.delete(`/projects/${projectId}/keywords/${keywordId}`),
  },
];
