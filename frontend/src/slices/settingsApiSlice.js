import { apiSlice } from './apiSlice';

export const settingsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSettings: builder.query({
      query: () => '/api/settings',
      keepUnusedDataFor: 5,
    }),
    updateSetting: builder.mutation({
      query: (data) => ({
        url: '/api/settings',
        method: 'PUT',
        body: data,
      }),
    }),
  }),
});

export const { useGetSettingsQuery, useUpdateSettingMutation } = settingsApiSlice;
