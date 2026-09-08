
import { Calendar02Icon, Clock01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { format } from "date-fns";
import { ru } from "date-fns/locale/ru";

import { type ChangeEvent } from "react";


import { Calendar } from "@shared/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";
import { TimePickerStep } from "@shared/ui/timepicker";
import { Button } from "@shared/ui/button";
import { cn } from "cn";



const DURATION_OPTIONS = [
    { value: "15", label: "15 мин" },
    { value: "30", label: "30 мин" },
    { value: "45", label: "45 мин" },
    { value: "60", label: "1 час" },
    { value: "75", label: "1 ч 15 мин" },
    { value: "90", label: "1 ч 30 мин" },
    { value: "105", label: "1 ч 45 мин" },
    { value: "120", label: "2 часа" },
];

interface RoomFilterProps {
    values: RoomFilterValues
    onChange: (updater: (prev: RoomFilterValues) => RoomFilterValues) => void
}

export interface RoomFilterValues {
    date?: Date
    time: string
    duration: string | null
    capacity: string | null
}

export const RoomFilter = ({ values, onChange }: RoomFilterProps) => {
    const { date, time, duration, capacity } = values

    const selectedOption = DURATION_OPTIONS.find(opt => opt.value === duration);


    const updateField = <K extends keyof RoomFilterValues>(key: K, value: RoomFilterValues[K] | null) => {
        onChange((prev) => ({ ...prev, [key]: value }))
    }



    return (<>
        <div className="flex flex-wrap items-center gap-4 border-t pt-5">

            {/* ДАТА */}
            <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground/70 uppercase">Дата</label>
                <Popover>
                    <PopoverTrigger className={cn(
                        "flex items-center h-9 px-3 justify-start text-left font-normal bg-white rounded-lg border border-slate-200 hover:bg-slate-50 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                        !date && "text-muted-foreground"
                    )}>
                        <HugeiconsIcon icon={Calendar02Icon} className="mr-2 h-4 w-4 text-slate-500 shrink-0" />
                        <span className="truncate">{date ? format(date, "d Октября, сс", { locale: ru }) : "Выберите дату"}</span>
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-auto p-0">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(newDate) => updateField("date", newDate)}
                            locale={ru}
                        />
                    </PopoverContent>
                </Popover>
            </div>

            {/* ВРЕМЯ НАЧАЛА */}
            <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground/70 uppercase">
                    Время начала
                </label>


                <TimePickerStep
                    step={15}
                    value={time}
                    onChange={(v) => updateField("time", v)}
                    showIcon={true}
                    minTime="08:00"
                    maxTime="22:00"
                    className="relative flex items-center h-9 px-3 rounded-lg min-w-27.5"
                />
            </div>

            {/* ДЛИТЕЛЬНОСТЬ */}
            <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Длительность</label>
                <Select value={duration} onValueChange={(val) => updateField("duration", val)}>
                    <SelectTrigger className="h-9 px-3 bg-white border-slate-200 rounded-lg text-sm w-25">
                        <SelectValue placeholder="1 час">{selectedOption?.label || "1 час"}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {DURATION_OPTIONS.map(({ label, value }) => (
                            <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* ВМЕСТИМОСТЬ */}
            <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Вместимость</label>
                <Select value={capacity} onValueChange={(val) => updateField("capacity", val)}>
                    <SelectTrigger className="h-9 px-3 bg-white border-slate-200 rounded-lg text-sm min-w-30 flex items-center gap-2">
                        <HugeiconsIcon icon={UserGroupIcon} className="h-4 w-4 text-slate-500 shrink-0" />
                        <SelectValue placeholder="Мин. 4 чел." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="2">Мин. 2 чел.</SelectItem>
                        <SelectItem value="4">Мин. 4 чел.</SelectItem>
                        <SelectItem value="6">Мин. 6 чел.</SelectItem>
                        <SelectItem value="8">Мин. 8 чел.</SelectItem>
                    </SelectContent>
                </Select>
            </div>

        </div>
    </>);
};