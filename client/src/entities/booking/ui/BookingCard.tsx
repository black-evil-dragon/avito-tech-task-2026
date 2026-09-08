import type { ReactNode } from "react";
import type { Booking } from "../model/types";


interface BookingCardProps {
    booking: Booking
    actions?: ReactNode
}

export const BookingCard = ({ booking, actions }: BookingCardProps) => {
    return (<>
        <div>
            <div>{booking.startsAt}</div>

            <div>
                <div>{booking.title}</div>
                <div>{booking.room.name} * {booking.room.floor} * {booking.startsAt} - {booking.endsAt}</div>
            </div>

            {actions && <div>
                {actions}
            </div>}
        </div>
    </>);
};