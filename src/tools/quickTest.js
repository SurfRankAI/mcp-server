import { api } from '../client.js';

export const quickTestTools = [
  {
    name: 'run_quick_test',
    description:
      'Start a "quick test" — a low-cost (1 credit) AI-visibility snapshot for a domain. ' +
      'Returns immediately; the test runs asynchronously. Use `get_quick_test` to poll. ' +
      'If your API key is scoped to a project, `websiteId` must match that project.',
    inputSchema: {
      type: 'object',
      properties: {
        domain: { type: 'string', description: 'Root domain, e.g. "example.com"' },
        brandName: { type: 'string', description: 'Brand name (optional — auto-detected if omitted)' },
        country: { type: 'string', description: 'ISO-2 country code (e.g. "US")' },
        engines: {
          type: 'array',
          items: { type: 'string' },
          description: 'AI engines to query (e.g. ["chatgpt", "perplexity"]). Defaults to all available.',
        },
        websiteId: { type: 'string', description: 'Optional — link the test to an existing project.' },
      },
      required: ['domain'],
    },
    handler: async (input) => api.post('/quick-test', input),
  },
  {
    name: 'list_quick_tests',
    description: 'List quick tests, optionally filtered by project.',
    inputSchema: {
      type: 'object',
      properties: {
        websiteId: { type: 'string', description: 'Filter to a specific project (optional)' },
      },
    },
    handler: async ({ websiteId }) => api.get('/quick-test', { websiteId }),
  },
  {
    name: 'get_quick_test',
    description: 'Get a single quick test by ID, including status and results.',
    inputSchema: {
      type: 'object',
      properties: { testId: { type: 'string' } },
      required: ['testId'],
    },
    handler: async ({ testId }) => api.get(`/quick-test/${testId}`),
  },
  {
    name: 'select_quick_test_keywords',
    description:
      'After a quick test reaches `awaiting_keyword_selection`, pick 1–5 keywords to analyse ' +
      'in depth. This kicks off the main analysis pass.',
    inputSchema: {
      type: 'object',
      properties: {
        testId: { type: 'string' },
        keywords: {
          type: 'array',
          items: { type: 'string' },
          minItems: 1,
          maxItems: 5,
        },
      },
      required: ['testId', 'keywords'],
    },
    handler: async ({ testId, keywords }) =>
      api.post(`/quick-test/${testId}/select-keywords`, { keywords }),
  },
];
