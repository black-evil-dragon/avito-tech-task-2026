import { Button } from "@shared/ui/button"


export const BookingListError = ({ refetch }: { refetch: () => void }) => {
    return (<>
        <div>Не удалось загрузить данные</div>

        <div>
            <p>Произошла ошибка при загрузке ваших бронирований</p>
        </div>

        <Button onClick={() => refetch()}>Попробовать снова</Button>
    </>)
}


