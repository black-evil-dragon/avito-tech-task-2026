import { useGetBookingsByRoomQuery } from "@entities/room";
import { useGetMeQuery } from "@entities/user";
import { Calendar } from "@shared/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui/popover";
import { useBookingFilter } from "@widgets/booking-filter";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

import { useMemo, useState } from "react";


const events = [
    { from: 11, to: 12, label: "Daily Sync / Команда разработки" },
    { from: 15, to: 16, label: "Занято" },
]



interface BookingTimetableProps {
    roomId: string
}

export const BookingTimetable = ({ roomId }: BookingTimetableProps) => {
    const { data: user } = useGetMeQuery();
    const {filterValues} = useBookingFilter()
    const [date, setDate] = useState<Date>(filterValues.date ?? new Date())

    const hours = Array.from({ length: 12 }, (_, i) => 9 + i)

    const bookingsQueryParams = useMemo(() => {

        const from = new Date(date)
        from.setHours(9, 0, 0, 0);

        const to = new Date(date)
        to.setHours(20, 0, 0, 0);

        return {
            roomId,
            to: to.toISOString(),
            from: from.toISOString(),
        }
    }, [date])


    const { data } = useGetBookingsByRoomQuery(bookingsQueryParams)


    const bookings = data?.items || []

    return (<>
        <div>
            <div className="flex items-start justify-between">
                <div>
                    <h2>Расписание на день</h2>
                    <p>
                        {format(date, "EEEE, d MMMM", { locale: ru })}
                    </p>
                </div>

                <Popover>
                    <PopoverTrigger>
                        <span>Выбрать дату</span>
                    </PopoverTrigger>
                    <PopoverContent align="end">
                        <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} />
                    </PopoverContent>
                </Popover>
            </div>

            <div className="relative">
                {hours.map((hour) => {
                    const currentEvent = bookings.find((b) => new Date(b.startsAt).getHours() === hour)

                    return (
                        <div key={hour} className="relative flex">
                            <div>
                                {hour}:00
                            </div>

                            <div className="flex-1 relative">
                                {currentEvent && (
                                    <div>
                                        {currentEvent.title} {currentEvent.userId}
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    </>);
};