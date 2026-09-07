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
    const data = useBookingFilter()

    console.log(data);

    return (<>
        <h1>Доступные переговорные в этом офисе</h1>
    </>)
}


