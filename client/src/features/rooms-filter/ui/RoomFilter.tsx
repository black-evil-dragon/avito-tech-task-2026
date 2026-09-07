
import { Calendar02Icon, Clock01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { format } from "date-fns";
import { ru } from "date-fns/locale/ru";

import { type ChangeEvent } from "react";


import { Calendar } from "@shared/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";
import { TimePickerStep } from "@shared/ui/timepicker";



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


    const updateField = <K extends keyof RoomFilterValues>(key: K, value: RoomFilterValues[K]) => {
        onChange((prev) => ({ ...prev, [key]: value }))
    }


    // TODO: ADD DEBOUNCE
    const handleTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value.replace(/\D/g, "")
        if (val.length > 4) val = val.slice(0, 4)
        if (val.length > 2) val = `${val.slice(0, 2)}:${val.slice(2)}`
        updateField("time", val)
    }

    return (<>
        <div>
            <label>Дата</label>
            <Popover>
                <PopoverTrigger>
                    <HugeiconsIcon icon={Calendar02Icon} />
                    {date ? format(date, "P", { locale: ru }) : "Выберите дату"}
                </PopoverTrigger>
                <PopoverContent align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(newDate) => updateField("date", newDate)}

                        locale={ru}
                    />
                </PopoverContent>
            </Popover>
        </div>


        <div>
            <label>Время начала</label>
            <HugeiconsIcon icon={Clock01Icon} />
            <TimePickerStep
                step={15}
                value={time}
                onChange={(v) => v !== null && updateField("time", v)}
            />
        </div>

        <div>
            <label>Длительность</label>
            <Select value={duration} onValueChange={(val) => updateField("duration", val)}>
                <SelectTrigger>
                    <SelectValue placeholder="Выберите длительность">{selectedOption?.label}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                    {DURATION_OPTIONS.map(({ label, value }) =>
                        <SelectItem key={value} value={value}>{label}</SelectItem>
                    )}
                </SelectContent>
            </Select>
        </div>


        <div>
            <label>Вместимость</label>
            <Select value={capacity} onValueChange={(val) => updateField("capacity", val)}>
                <SelectTrigger>
                    <HugeiconsIcon icon={UserGroupIcon} />
                    <SelectValue placeholder="Мин. количество" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="2">2 чел.</SelectItem>
                    <SelectItem value="4">4 чел.</SelectItem>
                    <SelectItem value="6">6 чел.</SelectItem>
                    <SelectItem value="8">8 чел.</SelectItem>
                    <SelectItem value="10">10 чел.</SelectItem>
                    <SelectItem value="12">12 чел.</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </>);
};