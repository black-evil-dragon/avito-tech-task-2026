import { ChevronDownIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import type { Office } from "@entities/office";


import { Select, SelectContent, SelectItem, SelectTrigger } from "@shared/ui/select";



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
            value={selectedId || "all-offices"}
            onValueChange={(val) => onChange(val === "all-offices" ? "" : val)}
            disabled={isLoading}
        >
            <SelectTrigger className="w-auto h-auto p-0 border-0 bg-transparent shadow-none hover:bg-transparent focus:ring-0 group flex items-center gap-2">
                <span className="text-2xl font-bold tracking-tight text-slate-900">
                    {currentOffice ? currentOffice.name : (isLoading ? "Загрузка..." : placeholder)}
                </span>
                <HugeiconsIcon icon={ChevronDownIcon} className="h-5 w-5 text-slate-800 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </SelectTrigger>
            <SelectContent>
                {isBlank && (
                    <SelectItem key="null" value="all-offices">
                        {placeholder}
                    </SelectItem>
                )}
                {offices.map((office) => (
                    <SelectItem key={office.id} value={office.id}>
                        {office.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    </>
};