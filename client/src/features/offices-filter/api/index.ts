import type { Office } from "@entities/office";


import { API, type ListResponse } from "@shared/api";
import { OFFICE_API } from "@shared/api/endpoints";




export const officeSelectAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getOffices: builder.query<ListResponse<Office>, void>({
            query: () => OFFICE_API.GET_LIST,

        }),


    })
})


export const {
    useGetOfficesQuery
} = officeSelectAPI;
