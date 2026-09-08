import { useEffect, useState } from "react";


import type { Office } from "@entities/office";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";



interface OfficeSelectProps {
    offices: Office[],
    selectedId?: string | null,
    placeholder?: string


    isLoading?: boolean
    isBlank?: boolean

    onChange: (value: string | null) => void
}


export const OfficeSelect = ({
    offices,
    selectedId,
    placeholder = "Выберите офис",
    isLoading,
    isBlank,
    onChange,

}: OfficeSelectProps) => {

    const currentOffice = offices.find(office => office.id === selectedId) || null


    return <>
        <Select
            value={selectedId || ""}
            onValueChange={onChange}
            disabled={isLoading}
        >
            <SelectTrigger>
                <SelectValue placeholder={isLoading ? "Загрузка..." : placeholder} >
                    {currentOffice ? currentOffice.name : undefined}
                </SelectValue>
            </SelectTrigger>
            <SelectContent>
                {offices.map((office) => (
                    <SelectItem key={office.id} value={office.id}>
                        {office.name}
                    </SelectItem>
                ))}

                {isBlank && <SelectItem key={'null'} value={null}>
                    {placeholder}
                </SelectItem>}
            </SelectContent>
        </Select>
    </>
};