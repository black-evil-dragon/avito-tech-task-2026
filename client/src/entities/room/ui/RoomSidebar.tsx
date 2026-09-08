import { Fragment } from "react/jsx-runtime";
import type { Room } from "../model/types";
import { featuresIcons } from "../model/features";
import { HugeiconsIcon } from "@hugeicons/react";



interface RoomSidebarProps {
    room: Room
}


export const RoomSidebar = ({ room }: RoomSidebarProps) => {
    return (<>
        <div className="max-w-110 rounded-[24px] border border-slate-100 bg-white p-6 shadow-sm font-sans antialiased text-slate-900">
            <div className="flex flex-col gap-1.5 pb-5 border-b border-slate-100">
                <h3 className="text-2xl font-bold tracking-tight">{room.name}</h3>
                <p className="text-[14px] text-slate-500 font-normal">
                    {room.office.name} · {room.office.address}
                </p>
            </div>


            <div className="flex flex-col gap-4 mt-5">
                {room.features.map((feature) => {
                    const currentIcon = featuresIcons[feature.code] || featuresIcons.display

                    return (
                        <Fragment key={feature.code}>
                            <div className="flex items-center gap-3.5 text-[15px] font-medium text-slate-700">
                                <HugeiconsIcon icon={currentIcon} className="h-5 w-5 text-teal-600 shrink-0 stroke-[1.75]" />
                                <span>{feature.name}</span>
                            </div>
                        </Fragment>
                    )
                })}
            </div>
        </div>
    </>);
};