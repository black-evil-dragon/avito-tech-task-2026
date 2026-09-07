
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { BaseLayout } from "@app/layout/BaseLayout";
import { BookingLayout } from "@app/layout/BookingLayout";

import { BookingListPage } from "@pages/booking-list";
import { NoPage } from "@pages/no-page";
import { RoomDetailsPage } from "@pages/room-details";
import { RoomListPage } from "@pages/room-list";




export function Routing() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BaseLayout />}>

                    <Route index element={<Navigate to="/rooms" replace />}/>

                    <Route path="rooms" element={<BookingLayout />}>
                        <Route index element={<RoomListPage />} />
                        <Route path=":roomId" element={<RoomDetailsPage />} />
                    </Route>

                    <Route path="bookings">
                        <Route index element={<BookingListPage />} />
                    </Route>


                    <Route path="*" element={<NoPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
