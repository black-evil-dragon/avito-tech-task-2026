import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@shared/ui/select"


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
    step: number
    value: string
    onChange: (value: string | null) => void
}

export function TimePickerStep({ step, value, onChange }: TimePickerStepProps) {
    const timeSlots = generateTimeSlots(step)

    return (
        <Select value={value} onValueChange={(v) => onChange(v)}>
            <SelectTrigger>
                <SelectValue placeholder="-- : --" />
            </SelectTrigger>
            <SelectContent>
                {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                        {time}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}