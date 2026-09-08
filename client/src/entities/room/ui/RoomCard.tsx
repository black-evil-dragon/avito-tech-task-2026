import { cn } from "cn";
import type { ReactNode } from "react";

import { UserGroupIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";


import { Card } from "@shared/ui/card";

import type { RoomSummary } from "../model/types";



interface RoomCardProps {
    room: RoomSummary,
    actions?: ReactNode
    untilTime?: string;
}

export const RoomCard = ({ room, actions }: RoomCardProps) => {
    return (<>
        <Card className="w-full rounded-4 border border-slate-100 bg-white p-5 shadow-sm">
            <div className="space-y-0.5">
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    {room.name}
                </h3>
                <p className="text-xs text-muted-foreground/80 font-medium">
                    {room.floor} этаж
                </p>
            </div>

            <div className="space-y-0.5 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-2">
                    <HugeiconsIcon icon={UserGroupIcon} className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>Вместимость: до {room.capacity} человек</span>
                </div>


                <div className="flex items-center gap-2">
                    {/* <HugeiconsIcon icon={Clock01Icon} className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>Занята до {room.untilTime}</span> */}
                </div>
            </div>


            <div
                className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium select-none",
                    room.available
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-[#eef2f6] text-slate-600"
                )}
            >
                <span
                    className={cn(
                        "h-1.5 w-1.5 rounded-full shrink-0",
                        room.available ? "bg-emerald-500" : "bg-slate-400"
                    )}
                />
                <span>
                    {room.available ? "Доступно на выбранное время" : "Недоступно на выбранное время"}
                </span>
            </div>


            <div className="grid grid-cols-2 gap-3 pt-1">
                {actions}
            </div>

        </Card>
    </>);
};