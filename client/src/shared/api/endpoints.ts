import type { PathParam } from "./types";


/*
| Метод    | Путь                             | Назначение                         |
| -------- | -------------------------------- | ---------------------------------- |
| `GET`    | `/health`                        | Проверка состояния сервиса         |
| `GET`    | `/api/v1/me`                     | Замоканный текущий пользователь    |
| `GET`    | `/api/v1/offices`                | Список офисов и timezone           |
| `GET`    | `/api/v1/rooms`                  | Комнаты выбранного офиса           |
| `GET`    | `/api/v1/rooms/:roomId`          | Информация и оснащение комнаты     |
| `GET`    | `/api/v1/rooms/:roomId/bookings` | Расписание за интервал             |
| `GET`    | `/api/v1/bookings`               | Бронирования текущего пользователя |
| `POST`   | `/api/v1/bookings`               | Создать бронирование               |
| `DELETE` | `/api/v1/bookings/:bookingId`    | Отменить бронирование              |
| `POST`   | `/api/v1/test/reset`             | Восстановить тестовые данные       |
| `GET`    | `/api/v1/ws`                     | Подключиться по WebSocket          |
*/



export const HEALTH_API = {
    CHECK: "/health",
} as const;


export const USER_API = {
    GET_ME: "/api/v1/me",
} as const;


export const OFFICE_API = {
    GET_LIST: "/api/v1/offices",
} as const;


export const ROOM_API = {
    GET_LIST: "/api/v1/rooms",
    GET_BY_ID: (roomId: PathParam) => `/api/v1/rooms/${roomId}`,
    GET_BOOKINGS_BY_ID: (roomId: PathParam) => `/api/v1/rooms/${roomId}/bookings`,
} as const;


export const BOOKING_API = {
    GET_MY_BOOKINGS: "/api/v1/bookings",
    CREATE: "/api/v1/bookings",
    CANCEL_BY_ID: (bookingId: PathParam) => `/api/v1/bookings/${bookingId}`,
} as const;


export const TEST_API = {
    RESET: "/api/v1/test/reset",
} as const;


export const WS_API = {
    CONNECT: "/api/v1/ws",
} as const;