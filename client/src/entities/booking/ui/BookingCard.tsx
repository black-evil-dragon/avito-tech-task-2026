import type { ReactNode } from "react";
import type { Booking } from "../model/types";
import { MapPin } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";


interface BookingCardProps {
    booking: Booking
    actions?: ReactNode
}

export const BookingCard = ({ booking, actions }: BookingCardProps) => {
    const startDate = new Date(booking.startsAt)
    const endDate = new Date(booking.endsAt)

    const month = new Intl.DateTimeFormat("ru-RU", { month: "long" })
        .format(startDate)
        .toUpperCase()


    const day = startDate.getDate()


    const formatTime = (date: Date) =>
        new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(date)

    const startTimeStr = formatTime(startDate)
    const endTimeStr = formatTime(endDate)

    return (
        <article>
            <div>
                <time dateTime={booking.startsAt}>
                    <span>{month}</span>
                    <span>{day}</span>
                </time>
            </div>


            <div>
                <h3>{booking.title}</h3>

                <div>
                    <span>
                        <HugeiconsIcon icon={MapPin} size={16}/>
                        {booking.room.name}
                    </span>

                    <span>*</span>

                    <span>{booking.room.floor} этаж</span>

                    <span>*</span>

                    <span>
                        {startTimeStr} - {endTimeStr} MSK
                    </span>
                </div>
            </div>


            {actions && (
                <div>
                    {actions}
                </div>
            )}
        </article>
    )
};