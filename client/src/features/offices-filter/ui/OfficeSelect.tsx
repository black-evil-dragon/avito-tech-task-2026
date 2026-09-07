import { useEffect, useState } from "react";


import type { Office } from "@entities/office";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";



interface OfficeSelectProps {
    offices: Office[],
    selectedId?: string | null,

    isLoading?: boolean

    onChange: (value: string | null) => void
}


export const OfficeSelect = ({
    offices,
    selectedId,
    isLoading,
    onChange,

}: OfficeSelectProps) => {

    const [localTime, setLocalTime] = useState<string>("---")

    // * Вообще подумал, что у компании не так может быть офисов,
    // * чтобы использовать useMemo
    // const officiesMap = useMemo(() => officies.reduce(
    //     (acc, val) => {
    //         acc[val.id] = val
    //         return acc
    //     }, {} as Record<string, Office>
    // ), [officies])


    // const currentOffice = !!selectedId ? officiesMap[selectedId] : null

    const currentOffice = offices.find(office => office.id === selectedId) || null
    const currentAddress = currentOffice?.address || "Адрес не выбран"



    useEffect(() => {
        if (!currentOffice?.timezone) {
            setLocalTime("---")
            return
        }

        const updateTime = () => {
            try {
                const timePart = new Date().toLocaleTimeString("ru-RU", {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: currentOffice.timezone,
                })

                setLocalTime(timePart)

            } catch (e) {
                setLocalTime("---")
            }
        }

        updateTime()
        const interval = setInterval(updateTime, 60 * 100)

        return () => clearInterval(interval)
    }, [currentOffice?.timezone])




    return <>
        <Select
            value={selectedId || ""}
            onValueChange={onChange}
            disabled={isLoading}
        >
            <SelectTrigger>
                <SelectValue placeholder={isLoading ? "Загрузка..." : "Выберите офис"} >
                    {currentOffice ? currentOffice.name : undefined}
                </SelectValue>
            </SelectTrigger>
            <SelectContent>
                {offices.map((office) => (
                    <SelectItem key={office.id} value={office.id}>
                        {office.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>

        <div>
            <span>{currentAddress}</span>
            *
            <span>Местное время: {localTime}</span>
        </div>
    </>
};