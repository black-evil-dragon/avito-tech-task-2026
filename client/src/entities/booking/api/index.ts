import { API, BOOKING_API, type ListResponse } from "@shared/api"
import type { Booking } from "../model/types"
import type { BookingsQueryParams } from "./types"

export const bookingAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        getBookings: builder.query<ListResponse<Booking>, BookingsQueryParams>({
            query: (params) => ({
                url: BOOKING_API.GET_MY_BOOKINGS,
                params: params
            }),


            providesTags: (result) =>
                result
                    ? [
                        ...result.items.map(({ id }) => ({ type: 'Booking' as const, id })),
                        { type: 'Booking' as const, id: 'Booking_list' },
                    ]
                    : [{ type: 'Booking' as const, id: 'Booking_list' }],
        }),



    })
})


export const {
    useGetBookingsQuery
} = bookingAPI