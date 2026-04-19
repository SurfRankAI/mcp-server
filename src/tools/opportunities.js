import { api } from '../client.js';

export const opportunityTools = [
  {
    name: 'list_opportunities',
    description:
      'List content / keyword opportunities flagged for a project — prompts where the brand ' +
      'is under-mentioned relative to competitors, ranked by expected impact.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        status: {
          type: 'string',
          description: 'Filter by status (e.g. "open", "addressed"). Optional.',
        },
        sortBy: { type: 'string', description: 'Sort field (optional)' },
        page: { type: 'number' },
        limit: { type: 'number' },
      },
      required: ['projectId'],
    },
    handler: async ({ projectId, ...query }) =>
      api.get(`/projects/${projectId}/opportunities`, query),
  },
];
