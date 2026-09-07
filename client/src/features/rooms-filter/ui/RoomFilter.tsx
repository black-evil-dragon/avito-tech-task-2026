
import { format } from "date-fns";
import { ru } from "date-fns/locale/ru";
import { Calendar02Icon, Clock01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { useState, type ChangeEvent } from "react";


import { Calendar } from "@shared/ui/calendar";
import { Input } from "@shared/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";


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


    const updateField = <K extends keyof RoomFilterValues>(key: K, value: RoomFilterValues[K]) => {
        onChange((prev) => ({ ...prev, [key]: value }))
    }

    const handleTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value.replace(/\D/g, "")
        if (val.length > 4) val = val.slice(0, 4)
        if (val.length > 2) val = `${val.slice(0, 2)}:${val.slice(2)}`
        updateField("time", val)
    }

    const handleTimeBlur = () => {
        if (!time) return
        const [hours, minutes] = time.split(":").map(Number)
        if (time.length < 5 || hours > 23 || minutes > 59) {
            updateField("time", "")
        }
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
            <Input
                type="text"
                placeholder="-- : --"
                value={time}
                onChange={handleTimeChange}
                onBlur={handleTimeBlur}
            />
        </div>

        <div>
            <label>Длительность</label>
            <Select value={duration} onValueChange={(val) => updateField("duration", val)}>
                <SelectTrigger>
                    <SelectValue placeholder="Выберите длительность" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="15">15 мин</SelectItem>
                    <SelectItem value="30">30 мин</SelectItem>
                    <SelectItem value="45">45 мин</SelectItem>
                    <SelectItem value="60">1 час</SelectItem>
                    <SelectItem value="75">1 ч 15 мин</SelectItem>
                    <SelectItem value="90">1 ч 30 мин</SelectItem>
                    <SelectItem value="105">1 ч 45 мин</SelectItem>
                    <SelectItem value="120">2 часа</SelectItem>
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