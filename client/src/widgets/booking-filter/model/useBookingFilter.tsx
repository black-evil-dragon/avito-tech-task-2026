import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"



import type { RoomFilterValues } from "@features/rooms-filter"
import { formatDateToYYYYMMDD, parseUrlDate } from "@shared/lib/utils/date-formatters"




interface BookingFilterContextType {
    officeId: string | null
    filterValues: RoomFilterValues
    setOfficeId: (id: string | null) => void
    setFilterValues: (updater: (prev: RoomFilterValues) => RoomFilterValues) => void
    resetFilterValues: (defaultValues?: RoomFilterValues) => void
}

const BookingFilterContext = createContext<BookingFilterContextType | undefined>(undefined)



const DEFAULT_VALUES = {
    time: "",
    duration: "",
    capacity: ""
}

export const BookingFilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [searchParams, setSearchParams] = useSearchParams()

    const [officeId, setOfficeId] = useState<string | null>(() => {
        const dateParam = searchParams.get("officeId")

        return dateParam || null
    })


    const [filterValues, setFilterValues] = useState<RoomFilterValues>(() => {
        const dateParam = searchParams.get("date")
        const durationParam = searchParams.get("duration")
        const capacityParam = searchParams.get("capacity")

        return {
            ...DEFAULT_VALUES,
            date: parseUrlDate(dateParam),
            time: searchParams.get("time") || "",
            duration: durationParam ? durationParam : "",
            capacity: capacityParam ? capacityParam : ""
        }
    })



    const resetFilterValues = (defaultValues: RoomFilterValues = DEFAULT_VALUES) => {
        setFilterValues(defaultValues)
    }



    useEffect(() => {
        const newParams = new URLSearchParams()


        if (officeId) {
            newParams.set("officeId", officeId)
        }
        if (filterValues.date) {
            newParams.set("date", formatDateToYYYYMMDD(filterValues.date))
        }
        if (filterValues.time) {
            newParams.set("time", filterValues.time)
        }
        if (filterValues.duration) {
            newParams.set("duration", String(filterValues.duration))
        }
        if (filterValues.capacity) {
            newParams.set("capacity", String(filterValues.capacity))
        }


        setSearchParams(newParams, { replace: true })

    }, [officeId, filterValues, setSearchParams])



    const contextValue = useMemo(() => ({
        officeId,
        filterValues,
        setOfficeId,
        setFilterValues,
        resetFilterValues
    }), [officeId, filterValues]);

    return (
        <BookingFilterContext.Provider value={contextValue}>
            {children}
        </BookingFilterContext.Provider>
    )
}


export const useBookingFilter = () => {
    const context = useContext(BookingFilterContext)
    if (!context) {
        throw new Error("useBookingFilter должен использоваться внутри BookingFilterProvider")
    }
    return context
}
