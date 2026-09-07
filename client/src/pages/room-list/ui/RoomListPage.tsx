
import { BookingFilterProvider, BookingHeaderFilter, useBookingFilter } from "@widgets/booking-filter";

import { RoomCard, useGetRoomsQuery } from "@entities/room";

import { formatToIsoInterval } from "@shared/lib/utils/formatToIsoInterval";


import { RoomListEmpty } from "./RoomListEmpty";
import { RoomListError } from "./RoomListError";
import { RoomListLoading } from "./RoomListLoading";
import { RoomListNoOffice } from "./RoomListNoOffice";
import { Button } from "@shared/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@shared/config";
import { useMemo } from "react";




export const RoomListPage = () => {
    return (
        <BookingFilterProvider>
            <BookingHeaderFilter />
            <RoomListContent />
        </BookingFilterProvider>
    );
};





export const RoomListContent = () => {
    const navigate = useNavigate()
    const { officeId, filterValues } = useBookingFilter()

    // TODO: выглядит костыльно
    const hasOffice = Boolean(officeId);
    // const hasValidTime = Boolean(filterValues.date && filterValues.time && filterValues.duration);


    const queryParams = useMemo(() => ({
        officeId: officeId ?? undefined,

        ...formatToIsoInterval({
            date: filterValues.date ?? undefined,
            time: filterValues.time,
            duration: filterValues.duration ?? undefined
        }),

        ...(filterValues.capacity && { minCapacity: filterValues.capacity })
    }), [officeId, filterValues.date, filterValues.time, filterValues.duration, filterValues.capacity])

    const { data, isLoading, isError, refetch } = useGetRoomsQuery({
        ...queryParams
    }, {
        skip: !hasOffice
    })


    const rooms = data?.items || []


    if (!hasOffice) {
        return <RoomListNoOffice />
    }

    if (isLoading) {
        return <RoomListLoading />
    }

    if (isError) {
        return <RoomListError onClick={() => refetch()} />
    }


    return (<>
        {!(rooms.length > 0) ? <RoomListEmpty />
            : <>

                <div className="grid grid-cols-3 gap-8">
                    {rooms.map(room => (

                        <RoomCard
                            key={room.id}
                            room={room}
                            actions={<div className="flex gap-3">
                                <Link to={ROUTES.ROOMS.LINK_DETAILS(room.id)} className="flex flex-1 items-center justify-center">Подробнее</Link>

                                {/* TODO FEATURE BOOKING-CREATE */}
                                <Button className="flex-1">Забронировать</Button>
                            </div>}
                        />


                    ))}
                </div>
            </>}
    </>)
}


