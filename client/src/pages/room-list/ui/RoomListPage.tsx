import { OfficeSelect } from "@features/offices-filter";
import { RoomFilter } from "@features/rooms-filter";
import { useState } from "react";

export const RoomListPage = () => {

    const [v, setV] = useState<string>("")


    return (<>
        <OfficeSelect value={v} onChange={setV}/>

        <RoomFilter />
    </>);
};