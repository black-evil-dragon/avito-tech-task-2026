import { cn } from "cn";
import { format } from "date-fns";
import { ru } from "date-fns/locale";


import { Calendar02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";


import { useBookingFilter } from "@widgets/booking-filter";

import { useGetBookingsByRoomQuery } from "@entities/room";
import { useGetMeQuery } from "@entities/user";

import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui/popover";
import { Calendar } from "@shared/ui/calendar";


import { useMemo, useState } from "react";




interface BookingTimetableProps {
    roomId: string
}

export const BookingTimetable = ({ roomId }: BookingTimetableProps) => {
    const { data: user } = useGetMeQuery();
    const { filterValues } = useBookingFilter()
    const [date, setDate] = useState<Date>(filterValues.date ?? new Date())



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
    const hours = Array.from({ length: 12 }, (_, i) => 9 + i)

    return (<>
        <div className="max-w-210 rounded-[24px] border border-slate-100 bg-white p-8 shadow-sm font-sans antialiased text-slate-900">
            <div className="flex items-start justify-between mb-6">
                <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-bold tracking-tight text-slate-900">Расписание на день</h2>
                    <p className="text-[14px] text-slate-500 capitalize">
                        {format(date, "EEEE, d MMMM", { locale: ru })}
                    </p>
                </div>

                <Popover>
                    <PopoverTrigger>
                        <HugeiconsIcon icon={Calendar02Icon} className="h-4 w-4 text-slate-500" />
                        <span>Выбрать дату</span>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-auto p-0">
                        <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} locale={ru} />
                    </PopoverContent>
                </Popover>
            </div>


            <div className="flex flex-col">
                {hours.map((hour) => {
                    const formattedHour = `${String(hour).padStart(2, "0")}:00`
                    const currentEvent = bookings.find((b) => new Date(b.startsAt).getHours() === hour)


                    const isCurrentUser = currentEvent?.userId === user?.id

                    return (
                        <div key={hour} className="relative flex items-start group min-h-14">
                            <div className="w-16 text-[13px] font-normal text-slate-400 pt-3 select-none">
                                {formattedHour}
                            </div>
                            <div className="flex-1 relative border-t border-slate-100 pt-3 pb-3 min-h-14">
                                {currentEvent && (
                                    <div
                                        className={cn(
                                            "absolute inset-x-0 top-1.5 bottom-1.5 rounded-xl px-4 flex items-center text-[14px] font-medium transition-all",
                                            isCurrentUser
                                                ? "bg-teal-50 border border-teal-200 text-teal-800"
                                                : "bg-slate-50 text-slate-700"
                                        )}
                                    >
                                        {isCurrentUser ? (
                                            <span className="truncate">
                                                {currentEvent.title}
                                            </span>
                                        ) : (
                                            <span className="text-slate-900 font-semibold">Занято</span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}

                <div className="flex items-start">
                    <div className="w-16" />
                    <div className="flex-1 border-t border-slate-100" />
                </div>
            </div>
        </div>
    </>);
};