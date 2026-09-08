import { useMemo, useState } from "react";

import { BookingFilter } from "@features/booking-filter";
import { BookingCancelButton } from "@features/booking-delete";

import type { BookingsQueryParams, Scope } from "@entities/booking";
import { BookingCard, useGetBookingsQuery } from "@entities/booking";
import { useGetOfficesQuery } from "@entities/office";



import { BookingListEmpty } from "./BookingListEmpty";
import { BookingListError } from "./BookingListError";
import { BookingListLoading } from "./BookingListLoading";
import { PageLoader } from "@shared/ui/pageloader";




export const BookingListPage = () => {

    const { data: offices } = useGetOfficesQuery()

    const [scope, setScope] = useState<Scope>("upcoming")
    const [officeId, setOfficeId] = useState<string | null>(null)


    const queryParams = useMemo(() => ({
        scope: scope,
        officeId: officeId ?? undefined,
    }), [scope, officeId])


    return (<>
        <BookingFilter offices={offices?.items || []} scope={scope} officeId={officeId} setScope={setScope} setOfficeId={setOfficeId} />

        <BookingListContent query={queryParams} />

    </>);
};



interface BookingListContentProps {
    query: BookingsQueryParams
}

const BookingListContent = ({ query }: BookingListContentProps) => {
    const { data, isLoading, isError, refetch } = useGetBookingsQuery(query)

    const bookings = data?.items || []

    if (isLoading) {
        return <BookingListLoading />
    }

    if (isError) {
        return <BookingListError refetch={() => refetch()} />
    }


    if (!(bookings.length > 0)) {
        return <BookingListEmpty />
    }

    return (<>
        <div>
            {bookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} actions={
                    <BookingCancelButton bookingId={booking.id} />}
                />
            ))}
        </div>
    </>)
}
