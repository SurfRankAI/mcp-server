import { api } from '../client.js';

export const keywordResearchTools = [
  {
    name: 'research_keyword',
    description:
      'Research a keyword across every configured AI engine. Returns volume, intent, related ' +
      'prompts, and competitor mentions. Cost: ~0.5 credits × engines. If the API key is scoped ' +
      'to a project, `websiteId` must be passed and must match that scope.',
    inputSchema: {
      type: 'object',
      properties: {
        keyword: { type: 'string', description: 'The keyword / prompt to research' },
        country: { type: 'string', description: 'ISO-2 country code (optional)' },
        websiteId: {
          type: 'string',
          description: 'Associate the research with a project (optional but recommended)',
        },
      },
      required: ['keyword'],
    },
    handler: async (input) => api.post('/keyword-research', input),
  },
  {
    name: 'list_keyword_research',
    description: 'List past keyword research runs, optionally filtered by project.',
    inputSchema: {
      type: 'object',
      properties: {
        websiteId: { type: 'string' },
        page: { type: 'number', description: '1-based page index' },
        limit: { type: 'number', description: 'Results per page (default 20)' },
      },
    },
    handler: async ({ websiteId, page, limit }) =>
      api.get('/keyword-research', { websiteId, page, limit }),
  },
  {
    name: 'get_keyword_research',
    description: 'Get a single keyword-research run by ID.',
    inputSchema: {
      type: 'object',
      properties: { researchId: { type: 'string' } },
      required: ['researchId'],
    },
    handler: async ({ researchId }) => api.get(`/keyword-research/${researchId}`),
  },
];
