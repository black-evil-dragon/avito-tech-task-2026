
import { format } from "date-fns";
import { ru } from "date-fns/locale/ru";
import { Calendar02Icon, Clock01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { useState } from "react";


import { Calendar } from "@shared/ui/calendar";
import { Input } from "@shared/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";



export const RoomFilter = () => {
    const [date, setDate] = useState<Date | undefined>(new Date(2024, 9, 24))
    const [time, setTime] = useState<string>("")
    const [duration, setDuration] = useState<string | null>("60")
    const [capacity, setCapacity] = useState<string | null>("4")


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
                        onSelect={setDate}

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
                onChange={(e) => setTime(e.target.value)}
            />
        </div>

        <div>
            <label>Длительность</label>
            <Select value={duration} onValueChange={setDuration}>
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
            <Select value={capacity} onValueChange={setCapacity}>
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