import { Clock01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@shared/ui/select"
import { cn } from "cn"


const generateTimeSlots = (step: number = 15) => {
    const slots = []
    for (let hour = 0; hour < 24; hour++) {
        for (let minute = 0; minute < 60; minute += step) {
            const formattedHour = hour.toString().padStart(2, "0")
            const formattedMinute = minute.toString().padStart(2, "0")
            slots.push(`${formattedHour}:${formattedMinute}`)
        }
    }
    return slots
}

interface TimePickerStepProps {
    step: number;
    value: string;
    onChange: (v: string | null) => void;
    className?: string;
    minTime?: string;
    maxTime?: string;
    showIcon?: boolean;
}

export function TimePickerStep({ step,
    value,
    onChange,
    className,
    minTime,
    maxTime,
    showIcon = false }: TimePickerStepProps) {
    const timeSlots = generateTimeSlots(step).filter((time) => {
        if (minTime && time < minTime) return false;
        if (maxTime && time > maxTime) return false;
        return true;
    });

    return (
        <Select value={value || undefined} onValueChange={(v) => onChange(v || null)}>
            <SelectTrigger
                className={cn(
                    "h-9 px-3 bg-white border-slate-200 rounded-lg text-sm gap-2 focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    className
                )}
            >
                {showIcon && <HugeiconsIcon icon={Clock01Icon} className="h-4 w-4 text-slate-500 shrink-0" />}
                <SelectValue placeholder="-- : --" />
            </SelectTrigger>
            <SelectContent className="max-h-60">
                {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                        {time}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}