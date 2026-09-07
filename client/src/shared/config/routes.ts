import type { PathParam } from "@shared/api";

export const ROUTES = {
    HOME: '/',

    ROOMS: {
        PATH_LIST: '/rooms',
        PATH_DETAILS: '/rooms/:roomId',

        LINK_LIST: () => '/rooms',
        LINK_DETAILS: (roomId: PathParam) => `/rooms/${roomId}`,

    },

    BOOKINGS: {
        PATH_LIST: '/bookings',
        LINK_LIST: () => '/bookings',
    },

    NOT_FOUND: '*',
} as const;