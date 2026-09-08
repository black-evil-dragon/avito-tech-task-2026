import { API, BOOKING_API, type PathParam } from "@shared/api";

export const bookingCancelAPI = API.injectEndpoints({

    endpoints: (builder) => ({

        cancelBooking: builder.mutation<void, PathParam>({
            query: (bookingId) => ({
                url: BOOKING_API.CANCEL_BY_ID(bookingId),
                method: "DELETE"
            }),
        }),



    })
})

export const {
    useCancelBookingMutation
} = bookingCancelAPI