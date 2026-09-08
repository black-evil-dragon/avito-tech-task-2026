import { useMemo, useState } from "react";

import { BookingFilter } from "@features/booking-filter";


import type { Scope } from "@entities/booking";
import { BookingCard, useGetBookingsQuery } from "@entities/booking";
import { useGetOfficesQuery } from "@entities/office";
import { BookingCancelButton } from "@features/booking-delete";





export const BookingListPage = () => {

    const [scope, setScope] = useState<Scope>("upcoming")
    const [officeId, setOfficeId] = useState<string | null>(null)


    const queryParams = useMemo(() => ({
        scope: scope,
        officeId: officeId ?? undefined,
    }), [scope, officeId])


    const { data: offices } = useGetOfficesQuery()
    const { data: bookingsList } = useGetBookingsQuery(queryParams)

    const bookings = bookingsList?.items || []


    return (<>
        <BookingFilter offices={offices?.items || []} scope={scope} officeId={officeId} setScope={setScope} setOfficeId={setOfficeId} />


        <div>
            {bookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} actions={
                    <BookingCancelButton bookingId={booking.id} />}
                />
            ))}
        </div>
    </>);
};