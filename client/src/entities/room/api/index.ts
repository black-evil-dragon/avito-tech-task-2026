import { API, ROOM_API, type ListResponse } from "@shared/api";


import type { Room } from "../model/types";
import type { RoomQueryParams } from "./types";


export const roomAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getRooms: builder.query < ListResponse<Room>, Partial<RoomQueryParams>>({
            query: (params) => ({
                url: ROOM_API.GET_LIST,
                params: params
            }),

        }),


    })
})


export const {
    useGetRoomsQuery
} = roomAPI