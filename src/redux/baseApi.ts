import { getAuthCookie } from "@/utils/cookies";
import { createApi, fetchBaseQuery,  } from "@reduxjs/toolkit/query/react";

const baseApi = process.env.NEXT_PUBLIC_API_URL

export const api = createApi
({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: baseApi,
        prepareHeaders: (headers) => {
            const token = getAuthCookie()
            if (token) headers.set("Authorization", `Bearer ${token}`)
                return headers
        }
    }),
    tagTypes: ['Auth'],
    refetchOnFocus: false,
    refetchOnReconnect: false,
    refetchOnMountOrArgChange:true,
    endpoints: () => ({})
})