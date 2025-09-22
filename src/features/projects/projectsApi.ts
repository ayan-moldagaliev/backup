import { baseApi } from 'api/baseApi';

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface GetProjectsRequest {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
}

export interface GetProjectsResponse {
  projects: Project[];
  total: number;
}

export const projectsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProjects: build.query<GetProjectsResponse, GetProjectsRequest>({
      query: ({
        // eslint-disable-next-line no-magic-numbers
        page = 1, limit = 10, sort = 'name', search = '',
      } = {}) => {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          sort,
        });

        if (search.trim()) {
          params.append('search', search.trim());
        }

        return `/projects?${params.toString()}`;
      },
      providesTags: ['Projects'],
    }),

    getProject: build.query<Project, string>({
      query: (id) => `/projects/${id}`,
      providesTags: (r, e, id) => [{ type: 'Projects', id }],
    }),

    createProject: build.mutation<Project, { name: string; description?: string }>({
      query: (body) => ({
        url: '/projects',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Projects'],
    }),
  }),
});

export const {
  useGetProjectsQuery,
  useGetProjectQuery,
  useCreateProjectMutation,
} = projectsApi;
