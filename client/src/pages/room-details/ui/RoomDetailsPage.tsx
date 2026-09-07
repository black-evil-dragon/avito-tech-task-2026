import { Link, useParams } from "react-router-dom";


import { NoPage } from "@pages/no-page";

import { RoomSidebar, useGetBookingsByRoomQuery, useGetDetailsQuery, type Room } from "@entities/room";
import { ROUTES } from "@shared/config";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@shared/ui/breadcrumb";
import { useMemo } from "react";




const RoomDetailsBreadcrumbs = ({ room }: { room: Room}) => (
    <Breadcrumb>
        <BreadcrumbList>
            <BreadcrumbItem>
                <Link
                    to={ROUTES.ROOMS.LINK_LIST()}
                >
                    Переговорные
                </Link>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
                <Link
                    // TODO: THINK ABOUT BACK LINK
                    to={ROUTES.ROOMS.LINK_LIST()}
                >
                    {room.office.name}
                </Link>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
                <BreadcrumbPage>{room.name}</BreadcrumbPage>
            </BreadcrumbItem>
        </BreadcrumbList>
    </Breadcrumb>
)



export const RoomDetailsPage = () => {

    const params = useParams()

    if (!params.roomId)
        return null


    const roomId = params.roomId
    const baseDateStr = "2026-09-08T00:00:00.000Z";

    const bookingsQueryParams = useMemo(() => {
        const from = new Date(baseDateStr)
        const to = new Date(baseDateStr)

        from.setHours(9, 0, 0, 0);
        to.setHours(20, 0, 0, 0);

        return {
            roomId,
            to: to.toISOString(),
            from: from.toISOString(),
        }
    }, [baseDateStr])


    const { data: room, isLoading } = useGetDetailsQuery(roomId)
    const { data: bookings } = useGetBookingsByRoomQuery(bookingsQueryParams)

    if (isLoading)
        return "Загрузка"

    if (!room)
        return <NoPage />

    return (<>
        <RoomDetailsBreadcrumbs room={room} />

        <RoomSidebar room={room} />
    </>);
};