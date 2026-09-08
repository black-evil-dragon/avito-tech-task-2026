import { useState } from "react";
import { useCancelBookingMutation } from "../api";
import { Button } from "@shared/ui/button";
import { BookingCancelDialog } from "./BookingCancelDialog";


interface BookingCancelButtonProps {
    bookingId: string
    onSuccess?: () => void
}

export const BookingCancelButton = ({
    bookingId,
    onSuccess
}: BookingCancelButtonProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const [cancelBooking, { isLoading }] = useCancelBookingMutation()

    const handleConfirmCancel = async () => {
        try {
            await cancelBooking(bookingId).unwrap()
            setIsOpen(false)
            onSuccess?.()
        } catch (error) {
            console.error("Ошибка при отмене бронирования:", error)
        }
    }

    return (<>
        <Button
            variant="outline"
            onClick={() => setIsOpen(true)}
        >
            Отменить
        </Button>

        <BookingCancelDialog
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            onConfirm={handleConfirmCancel}
            isLoading={isLoading}
        />
    </>);
};