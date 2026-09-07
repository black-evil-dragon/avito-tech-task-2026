import type { ReactNode } from "react";
import type { RoomSummary } from "../model/types";

interface RoomCardProps {
    room: RoomSummary,
    actions?: ReactNode
}

export const RoomCard = ({ room, actions }: RoomCardProps) => {
    return (<>
        <div className="flex flex-col gap-4">
            <div>{room.name}</div>
            <div>{room.floor} этаж</div>

            <div>
                <div>Вместимость: до {room.capacity} человек</div>
                {/* <div>Занята до </div> */}
            </div>

            <div>
                {room.available ? "Доступно на выбранное время" : "Недоступно на выбранное время"}
            </div>

            {actions && <div>
                {actions}
            </div>}
        </div>
    </>);
};