import { API, type ListResponse } from "@shared/api";
import { ROOM_API } from "@shared/api";


import type { Room } from "../model/types";
import type { RoomRequestParams } from "./types";


export const roomAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getRooms: builder.query < ListResponse<Room>, Partial<RoomRequestParams>>({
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