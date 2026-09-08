import type { Office } from "@entities/office";


import { API, type ListResponse } from "@shared/api";
import { OFFICE_API } from "@shared/api/endpoints";




export const officeAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getOffices: builder.query<ListResponse<Office>, void>({
            query: () => OFFICE_API.GET_LIST,

            providesTags: (result) =>
                result
                    ? [
                        ...result.items.map(({ id }) => ({ type: 'Office' as const, id })),
                        { type: 'Office' as const, id: 'Office_list' },
                    ]
                    : [{ type: 'Office' as const, id: 'Office_list' }],

        }),


    })
})


export const {
    useGetOfficesQuery
} = officeAPI;
