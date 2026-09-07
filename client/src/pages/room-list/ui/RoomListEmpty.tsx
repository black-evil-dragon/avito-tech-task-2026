import { useBookingFilter } from "@widgets/booking-filter";

export const RoomListEmpty = () => {
    const { resetFilterValues } = useBookingFilter()

    return (<>
        Нет доступных переговорных
        Попробуйте изменить параметры фильтрации или выбрать другой офис
        <button onClick={() => resetFilterValues()}>Сбросить</button>
    </>)
};