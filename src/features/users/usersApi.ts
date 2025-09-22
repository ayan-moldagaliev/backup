import { baseApi } from 'api/baseApi';

import { type User } from 'features/users/usersSlice';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<User[], void>({
      query: () => '/users',
    }),
    getUser: build.query<User, string>({
      query: (id) => `/users/${id}`,
    }),
    changePassword: build.mutation<{ message: string }, { userId: string; oldPassword: string; newPassword: string }>({
      query: ({ userId, ...body }) => ({
        url: `/users/${userId}/password`,
        method: 'PATCH',
        body,
      }),
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useChangePasswordMutation,
} = usersApi;
