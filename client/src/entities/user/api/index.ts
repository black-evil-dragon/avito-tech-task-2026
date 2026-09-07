import { API, USER_API } from "@shared/api";
import type { User } from "../model/types";


export const userAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getMe: builder.query<User, void>({
            query: () => ({
                url: USER_API.GET_ME
            })
        })


    })
})

export const {
    useGetMeQuery
} = userAPI
