
import { BookingFilterProvider, BookingHeaderFilter, useBookingFilter } from "@widgets/booking-filter";

import { RoomCard, useGetRoomsQuery } from "@entities/room";

import { formatDateToYYYYMMDD, formatToIsoInterval } from "@shared/lib/utils/date-formatters";


import { RoomListEmpty } from "./RoomListEmpty";
import { RoomListError } from "./RoomListError";
import { RoomListLoading } from "./RoomListLoading";
import { RoomListNoOffice } from "./RoomListNoOffice";
import { Button } from "@shared/ui/button";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ROUTES } from "@shared/config";
import { useEffect, useMemo, useState } from "react";




export const RoomListPage = () => {
    return (
        <BookingFilterProvider>
            <BookingHeaderFilter />
            <RoomListContent />
        </BookingFilterProvider>
    );
};





export const RoomListContent = () => {
    const { officeId, filterValues } = useBookingFilter()



    const queryParams = useMemo(() => {
        if (!officeId) return null;

        return {
            officeId,
            ...formatToIsoInterval({
                date: filterValues.date ?? undefined,
                time: filterValues.time,
                duration: filterValues.duration ?? undefined,
            }),
            ...(filterValues.capacity && { minCapacity: filterValues.capacity }),
        };
    }, [officeId, filterValues.date, filterValues.time, filterValues.duration, filterValues.capacity]);



    const { data, isLoading, isError, refetch } = useGetRoomsQuery(queryParams!, {
        skip: !queryParams
    })



    const rooms = data?.items || []


    if (!officeId) {
        return <RoomListNoOffice />
    }

    if (isLoading) {
        return <RoomListLoading />
    }

    if (isError) {
        return <RoomListError onClick={() => refetch()} />
    }

    if (rooms.length === 0) {
        return <RoomListEmpty />;
    }

    return (<>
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
    </>)
}


