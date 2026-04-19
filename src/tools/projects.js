import { api } from '../client.js';

/**
 * Projects (websites) — CRUD on the top-level resource in SurfRank.
 * A "project" is a tracked domain + brand + industry triple.
 */
export const projectTools = [
  {
    name: 'list_projects',
    description:
      'List every SurfRank project (tracked website) the caller has access to. ' +
      'If the API key is scoped to a single project, only that one is returned.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    handler: async () => api.get('/projects'),
  },
  {
    name: 'get_project',
    description: 'Get a single project by its ID. Returns domain, brand, industry, and config.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string', description: 'Project (website) ID' },
      },
      required: ['projectId'],
    },
    handler: async ({ projectId }) => api.get(`/projects/${projectId}`),
  },
  {
    name: 'create_project',
    description:
      'Create a new tracked project. Requires `domain` (the root URL without scheme) and ' +
      '`brandName`. `industry` and `country` are optional but improve analysis quality.',
    inputSchema: {
      type: 'object',
      properties: {
        domain: { type: 'string', description: 'Root domain, e.g. "example.com"' },
        brandName: { type: 'string', description: 'Human-readable brand name' },
        industry: { type: 'string', description: 'Industry vertical (optional)' },
        country: { type: 'string', description: 'Primary country (ISO-2), optional' },
      },
      required: ['domain', 'brandName'],
    },
    handler: async (input) => api.post('/projects', input),
  },
  {
    name: 'update_project',
    description: 'Update an existing project. Pass only the fields you want to change.',
    inputSchema: {
      type: 'object',
      properties: {
        projectId: { type: 'string' },
        brandName: { type: 'string' },
        industry: { type: 'string' },
        country: { type: 'string' },
      },
      required: ['projectId'],
    },
    handler: async ({ projectId, ...patch }) => api.patch(`/projects/${projectId}`, patch),
  },
  {
    name: 'delete_project',
    description: 'Permanently delete a project and all of its keywords, reports, and analyses.',
    inputSchema: {
      type: 'object',
      properties: { projectId: { type: 'string' } },
      required: ['projectId'],
    },
    handler: async ({ projectId }) => api.delete(`/projects/${projectId}`),
  },
];
