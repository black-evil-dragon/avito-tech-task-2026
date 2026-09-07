import { useGetRoomsQuery } from "@entities/room";
import { BookingFilterProvider, BookingHeaderFilter, useBookingFilter } from "@widgets/booking-filter";




export const RoomListPage = () => {
    return (
        <BookingFilterProvider>
            <BookingHeaderFilter />
            <RoomListContent />
        </BookingFilterProvider>
    );
};


const RoomListContent = () => {
    const { officeId } = useBookingFilter()

    useGetRoomsQuery({
        officeId: officeId ?? undefined
    }, {skip: !officeId})



    return (<>
        <h1>Доступные переговорные в этом офисе</h1>
    </>)
}


