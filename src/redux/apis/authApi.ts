import { AuthTypes } from "@/types/authTypes";
import { api } from "../baseApi";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation<
      AuthTypes,
      { identifier: string; password: string }
    >({
      query: (body) => ({
        url: "/api/auth/local",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),

    // Register
    register: builder.mutation<
      AuthTypes,
      { username: string; email: string; password: string }
    >({
      query: (body) => ({
        url: "/api/auth/local/register",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
