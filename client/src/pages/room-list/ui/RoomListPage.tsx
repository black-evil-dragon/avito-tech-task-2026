import { useGetRoomsQuery } from "@entities/room";
import { formatToIsoInterval } from "@shared/lib/utils/formatToIsoInterval";
import { BookingFilterProvider, BookingHeaderFilter, useBookingFilter } from "@widgets/booking-filter";




export const RoomListPage = () => {
    return (
        <BookingFilterProvider>
            <BookingHeaderFilter />
            <RoomListContent />
        </BookingFilterProvider>
    );
};


const RoomListNoOffice = () => {

    return (<>
        Выберите офис
        Для просмотра доступных переговорных сначала выберите офис из списка выше
    </>)
}


const RoomListEmpty = () => {
    const { resetFilterValues } = useBookingFilter()

    return (<>
        Нет доступных переговорных
        Попробуйте изменить параметры фильтрации или выбрать другой офис
        <button onClick={() => resetFilterValues()}>Сбросить</button>
    </>)
}


const RoomListSkeleton = () => {

    return (<>
        Загрузка
    </>)
}





const RoomListContent = () => {
    const { officeId, filterValues } = useBookingFilter()

    // TODO: выглядит костыльно
    const hasOffice = Boolean(officeId);
    // const hasValidTime = Boolean(filterValues.date && filterValues.time && filterValues.duration);


    const { data, isLoading, isError, refetch } = useGetRoomsQuery({
        officeId: officeId ?? undefined,

        ...formatToIsoInterval({
            date: filterValues.date ?? undefined,
            time: filterValues.time,
            duration: filterValues.duration ?? undefined
        }),

        ...(filterValues.capacity && { minCapacity: filterValues.capacity })
    }, {
        skip: !hasOffice
    })


    const rooms = data?.items || []


    if (!hasOffice) {
        return <RoomListNoOffice />
    }

    if (isLoading) {
        return <RoomListSkeleton />
    }

    if (isError) {
        return (<>
            Не удалось загрузить данные
            Произошла ошибка при загрузке списка переговорных
            <button onClick={() => refetch()}>Попробовать еще раз</button>
        </>)
    }


    return (
        <>
            {rooms.length > 0 ? (
                "КОНТЕНТ"
            ) : (
                <RoomListEmpty />
            )}
        </>
    )
}


