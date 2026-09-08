import { API, BOOKING_API, type PathParam } from "@shared/api";

export const bookingCancelAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        cancelBooking: builder.mutation<void, PathParam>({
            query: (bookingId) => ({
                url: BOOKING_API.CANCEL_BY_ID(bookingId),
                method: "DELETE"
            }),

            invalidatesTags: (_result, _error, bookingId) => [
                { type: 'Booking' as const, id: bookingId }
            ]
        }),



    })
})

export const {
    useCancelBookingMutation
} = bookingCancelAPI