



interface formatToIsoIntervalProps {
    date?: Date,
    time?: string,
    duration?: string
}

/**
 * Превращает дату, время начала и длительность в ISO 8601 интервал



 */
export const formatToIsoInterval = ({ date, time, duration }: formatToIsoIntervalProps) => {
    if (!date || !time || !duration) return null;

    const dateStr = date.toISOString().split('T')[0];

    const fromMs = Date.parse(`${dateStr}T${time}`);
    const durationMs = Number(duration) * 60 * 1000;

    return {
        from: new Date(fromMs).toISOString(),
        to: new Date(fromMs + durationMs).toISOString(),
    };
};