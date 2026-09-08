import { OfficeSelect } from "@features/offices-filter"

import type { Scope } from "@entities/booking"
import type { Office } from "@entities/office"

import { Tabs, TabsList, TabsTrigger } from "@shared/ui/tabs"




interface BookingFilterProps {
    offices: Office[]
    scope: Scope,
    setScope: (value: Scope) => void,
    officeId: string | null,
    setOfficeId: (value: string | null) => void
}


export const BookingFilter = ({
    offices,
    scope, officeId,
    setScope, setOfficeId
}: BookingFilterProps) => {


    return (<>
        <OfficeSelect
            selectedId={officeId}
            offices={offices}
            placeholder="Все офисы"
            isBlank

            onChange={setOfficeId}
        />

        <Tabs value={scope} onValueChange={setScope}>
            <TabsList>
                <TabsTrigger value="upcoming">Предстоящие</TabsTrigger>
                <TabsTrigger value="past">Прошедшие</TabsTrigger>
            </TabsList>
        </Tabs>
    </>)
}