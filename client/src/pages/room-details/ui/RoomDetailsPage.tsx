import { Link, useParams } from "react-router-dom";


import { NoPage } from "@pages/no-page";

import { RoomSidebar, useGetDetailsQuery, type Room } from "@entities/room";
import { ROUTES } from "@shared/config";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@shared/ui/breadcrumb";
import { BookingTimetable } from "@widgets/booking-timetable";




const RoomDetailsBreadcrumbs = ({ room }: { room: Room }) => (
    <Breadcrumb>
        <BreadcrumbList>
            <BreadcrumbItem>
                <Link
                    to={ROUTES.ROOMS.PATH_LIST}
                >
                    Переговорные
                </Link>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
                <Link
                    // TODO: THINK ABOUT BACK LINK
                    to={ROUTES.ROOMS.PATH_LIST}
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



    const { data: room, isLoading } = useGetDetailsQuery(roomId)



    if (isLoading)
        return "Загрузка"

    if (!room)
        return <NoPage />

    return (<>
        <div className="ml-10 mr-10">
            <RoomDetailsBreadcrumbs room={room} />

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
                <div>
                    <RoomSidebar room={room} />
                </div>

                <BookingTimetable roomId={roomId} />
            </div>
        </div>
    </>);
};