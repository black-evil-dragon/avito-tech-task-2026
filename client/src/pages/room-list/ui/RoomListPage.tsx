import { OfficeSelect } from "@features/offices-filter"
import { Button } from "@shared/ui/button";
import { useState } from "react";

export const RoomListPage = () => {

    const [v, setV] = useState<string>("")


    return (<>
        <OfficeSelect value={v} onChange={setV}/>
    </>);
};