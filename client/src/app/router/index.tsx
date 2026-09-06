
import { BrowserRouter, Route, Routes } from "react-router-dom";



import { HomePage } from "@pages/home";
import { NoPage } from "@pages/no-page";
import { BaseLayout } from "@app/layout/BaseLayout";



export function Routing() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BaseLayout />}>
                    <Route index element={<HomePage />}/>

                    <Route path="*" element={<NoPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
