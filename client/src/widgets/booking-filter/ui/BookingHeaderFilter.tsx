
import { OfficeSelect } from "@features/offices-filter";
import { RoomFilter } from "@features/rooms-filter";

import { useGetOfficesQuery } from "@entities/office";

import { useBookingFilter } from "../model/useBookingFilter";




export const BookingHeaderFilter = () => {
    const { data } = useGetOfficesQuery()
    const { officeId, setOfficeId, filterValues, setFilterValues } = useBookingFilter()

    const offices = data?.items || []

    return (<>
        <OfficeSelect
            selectedId={officeId}
            offices={offices}
            onChange={setOfficeId}
        />

        <RoomFilter values={filterValues} onChange={setFilterValues} />
    </>);
};