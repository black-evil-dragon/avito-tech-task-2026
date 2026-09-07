
import { OfficeSelect } from "@features/offices-filter";
import { RoomFilter } from "@features/rooms-filter";

import { useGetOfficesQuery } from "@entities/office";

import { useBookingFilter } from "../model/useBookingFilter";




export const BookingHeaderFilter = () => {
    const { data: offices } = useGetOfficesQuery()
    const { officeId, setOfficeId, filterValues, setFilterValues } = useBookingFilter()


    return (<>
        <OfficeSelect
            selectedId={officeId}
            offices={offices?.items || []}
            onChange={setOfficeId}
        />

        <RoomFilter values={filterValues} onChange={setFilterValues} />
    </>);
};