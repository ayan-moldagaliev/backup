import { baseApi } from 'api/baseApi';

export interface FileInterface {
  id: number;
  originalName: string;
  filename: string;
  size: number;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'To Do' | 'In Progress' | 'Done';
  assigneeId?: string;
  dueDate?: string;
  comments?: Comment[];
  files?: FileInterface[];
}

export const tasksApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTasks: build.query<Task[], string>({
      query: (projectId) => `projects/${projectId}/tasks`,
      providesTags: ['Tasks'],
    }),
    getTask: build.query<Task, string>({
      query: (id) => `/tasks/${id}`,
      providesTags: (r, e, id) => [{ type: 'Tasks', id }],
    }),
    createTask: build.mutation<Task, { projectId: string; title: string; status?: string; description: string }>({
      query: ({ projectId, ...body }) => ({
        url: `/projects/${projectId}/tasks`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Tasks'],
    }),
    updateTask: build
      .mutation<Task, { taskId: string; status?: string; assigneeId?: string; title?: string; description?: string }>({
      query: ({ taskId, ...body }) => ({ url: `tasks/${taskId}`, method: 'PATCH', body }),
      invalidatesTags: (r, e, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
    addComment: build.mutation<Comment, { taskId: string; text: string }>({
      query: ({ taskId, text }) => ({
        url: `/tasks/${taskId}/comments`,
        method: 'POST',
        body: { text },
      }),
      invalidatesTags: (r, e, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
    getTaskFiles: build.query<FileInterface[], string>({
      query: (taskId) => `/tasks/${taskId}/files`,
      transformResponse: (res: any) => res.files ?? res,
      providesTags: (r, e, taskId) => [{ type: 'Tasks', id: taskId }],
    }),
    uploadFile: build.mutation<FileInterface, { taskId: string; file: File }>({
      query: ({ taskId, file }) => {
        const formData = new FormData();

        formData.append('file', file);

        return {
          url: `/tasks/${taskId}/files`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: (r, e, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
    deleteFile: build.mutation<{ message: string }, { taskId: string; fileId: number | string }>({
      query: ({ taskId, fileId }) => ({
        url: `/tasks/${taskId}/files/${fileId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (r, e, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useAddCommentMutation,
  useGetTaskFilesQuery,
  useUploadFileMutation,
  useDeleteFileMutation,
} = tasksApi;
