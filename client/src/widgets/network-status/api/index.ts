import { API, HEALTH_API } from "@shared/api";

let wasDisconnected = false;


export const networkStatusAPI = API.injectEndpoints({
    endpoints: (builder) => ({

        healthCheck: builder.query<any, void>({
            query: () => ({
                url: HEALTH_API.CHECK,
                timeout: 3000,
            }),

            async onQueryStarted(_arg, { queryFulfilled, dispatch }) {
                try {
                    await queryFulfilled;

                    if (wasDisconnected) {
                        wasDisconnected = false;
                        dispatch(
                            API.util.invalidateTags([
                                'Office',
                                'Room',
                                'Booking',
                                'User'
                            ])
                        );
                    }
                } catch (error) {
                    wasDisconnected = true;
                }
            },
        })
    })
})

export const {
    useHealthCheckQuery
} = networkStatusAPI