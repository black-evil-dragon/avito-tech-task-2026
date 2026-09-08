import { Button } from "@shared/ui/button";
import { PageResult } from "@shared/ui/pageresult";

interface RoomListProps {
    onClick: () => void
}

export const RoomListError = ({ onClick }: RoomListProps) => {
    return (<>
        <PageResult
            title="Не удалось загрузить данные"
            description={<>
                <p>Произошла ошибка при загрузке списка переговорных</p>
            </>}

            actions={
                <Button onClick={onClick}>Попробовать еще раз</Button>
            }
        />
    </>)
};