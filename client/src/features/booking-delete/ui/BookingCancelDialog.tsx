import { Button } from "@shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shared/ui/dialog";

interface BookingCancelDialogProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    isLoading: boolean
}


export const BookingCancelDialog = ({
    isOpen,
    onClose,
    onConfirm,
    isLoading,
}: BookingCancelDialogProps) => {
    return (<>
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Отменить бронирование?</DialogTitle>
                    <DialogDescription>
                        Это действие нельзя будет отменить. Освободившееся время станет доступно другим сотрудникам.
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={isLoading}>
                        Назад
                    </Button>

                    <Button variant="destructive" onClick={onConfirm} disabled={isLoading}>
                        Да, отменить
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </>);
};