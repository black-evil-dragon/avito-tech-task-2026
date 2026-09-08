import { PageResult } from "@shared/ui/pageresult";

export const RoomListNoOffice = () => {
    return (<>
        <PageResult
            title="Выберите офис"
            description={<>

                <p>Для просмотра доступных переговорных сначала выберите офис из списка выше</p>
            </>}
        />
    </>)
};