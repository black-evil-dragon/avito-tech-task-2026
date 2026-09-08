import { API, USER_API } from "@shared/api";
import type { User } from "../model/types";


export const userAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getMe: builder.query<User, void>({
            query: () => ({
                url: USER_API.GET_ME
            }),

            providesTags: (result) =>
                result
                    ? [
                        { type: 'User' as const, id: result.id },
                        { type: 'User' as const, id: 'CURRENT' }
                    ]
                    : [{ type: 'User' as const, id: 'CURRENT' }],
        })


    })
})

export const {
    useGetMeQuery
} = userAPI
