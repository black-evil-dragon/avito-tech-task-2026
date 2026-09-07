import { API } from "@shared/api";


export const networkStatusAPI = API.injectEndpoints({
    endpoints: (builder) => ({

        healthCheck: builder.query<any, void>({
            query: () => "/health",
        })
    })
})

export const {
    useHealthCheckQuery
} = networkStatusAPI