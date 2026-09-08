import { Button } from "@shared/ui/button"
import { PageResult } from "@shared/ui/pageresult"


export const BookingListError = ({ refetch }: { refetch: () => void }) => {
    return (<>
        <PageResult
            title="Не удалось загрузить данные"
            description={
                <p>Произошла ошибка при загрузке ваших бронирований</p>
            }
            actions={
                <Button onClick={() => refetch()}>
                    Попробовать снова
                </Button>
            }
        />
    </>)
}


