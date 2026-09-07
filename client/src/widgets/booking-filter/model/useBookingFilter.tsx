import React, { createContext, useContext, useMemo, useState } from "react"

import type { RoomFilterValues } from "@features/rooms-filter"




interface BookingFilterContextType {
    officeId: string | null
    filterValues: RoomFilterValues
    setOfficeId: (id: string | null) => void
    setFilterValues: (updater: (prev: RoomFilterValues) => RoomFilterValues) => void
}

const BookingFilterContext = createContext<BookingFilterContextType | undefined>(undefined)


export const BookingFilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [officeId, setOfficeId] = useState<string | null>(null)
    const [filterValues, setFilterValues] = useState<RoomFilterValues>({
        time: "",
        duration: "",
        capacity: ""
    })


    const contextValue = useMemo(() => ({
        officeId,
        filterValues,
        setOfficeId,
        setFilterValues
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
