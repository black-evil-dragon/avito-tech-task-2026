import { API, ROOM_API, type ListResponse, type PathParam } from "@shared/api";


import type { Room, RoomSummary } from "../model/types";

import type { RoomBookingsQueryParams, RoomQueryParams } from "./types";
import type { Booking } from "@entities/booking";


export const roomAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getRooms: builder.query<ListResponse<RoomSummary>, Partial<RoomQueryParams>>({
            query: (params) => ({
                url: ROOM_API.GET_LIST,
                params: params
            }),

        }),


        getDetails: builder.query<Room, PathParam>({
            query: (roomId) => ({
                url: ROOM_API.GET_BY_ID(roomId)
            })
        }),

        getBookingsByRoom: builder.query<ListResponse<Booking>, RoomBookingsQueryParams>({
            query: (queryParams) => ({
                url: ROOM_API.GET_BOOKINGS_BY_ID(queryParams.roomId),
                params: {
                    to: queryParams.to,
                    from: queryParams.from
                }
            })
        })


    })
})


export const {
    useGetRoomsQuery,
    useGetDetailsQuery,
    useGetBookingsByRoomQuery,
} = roomAPI