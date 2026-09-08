import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { BaseLayout } from "@app/layout/BaseLayout";
import { BookingLayout } from "@app/layout/BookingLayout";


import { NoPage } from "@pages/no-page";
import { PageLoader } from "@shared/ui/pageloader";




const RoomListPage = lazy(() =>
    import("@pages/room-list").then(module => ({ default: module.RoomListPage }))
);
const RoomDetailsPage = lazy(() =>
    import("@pages/room-details").then(module => ({ default: module.RoomDetailsPage }))
);
const BookingListPage = lazy(() =>
    import("@pages/booking-list").then(module => ({ default: module.BookingListPage }))
);





export function Routing() {
    return (
        <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<BaseLayout />}>

                        <Route index element={<Navigate to="/rooms" replace />} />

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
            </Suspense>
        </BrowserRouter>
    );
}
