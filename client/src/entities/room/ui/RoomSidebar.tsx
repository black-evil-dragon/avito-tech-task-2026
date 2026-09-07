import { Fragment } from "react/jsx-runtime";
import type { Room } from "../model/types";


interface RoomSidebarProps {
    room: Room
}

export const RoomSidebar = ({ room }: RoomSidebarProps) => {
    return (<>
        <div>
            <div>
                <div>{room.name}</div>
                <div>{room.office.name} * {room.office.address}</div>
            </div>

            <div></div>

            <div>
                {room.features.map(feature => (<Fragment key={feature.code}>
                    <div>{feature.code} {feature.name}</div>
                </Fragment>))}
            </div>
        </div>
    </>);
};