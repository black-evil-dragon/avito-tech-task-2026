import { useMemo } from "react";


import type { Office } from "@entities/office";

import { useGetOfficesQuery } from "../api";



interface OfficeSelectProps {
    value: string,
    onChange: (value: string) => void
}


export const OfficeSelect = ({
    value,
    onChange
}: OfficeSelectProps) => {
    const { data, isLoading } = useGetOfficesQuery()
    const officies = data?.items || []


    const officiesMap = useMemo(() => officies.reduce(
        (acc, val) => {
            acc[val.id] = val
            return acc
        }, {} as Record<string, Office>
    ), [officies])



    const currentOffice = officiesMap[value]
    const currentAddress = currentOffice?.address || "Адрес не выбран"
    const currentTimezone = currentOffice?.timezone || "---"



    if (isLoading) return <div>Загрузка</div>




    return <>
        <select name="office-select" value={value} onChange={e => onChange(e.target.value)}>
            <option value="">Выберите офис</option>
            {officies.length > 0 &&
                officies.map(office =>
                    <option key={office.id} value={office.id}>{office.name}</option>
                )
            }
        </select>

        <div>
            <span>{currentAddress}</span> * <span>Местное время: {currentTimezone}</span>
        </div>
    </>
};