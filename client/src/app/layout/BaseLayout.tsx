import { useGetMeQuery } from "@entities/user";
import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";
import { NetworkStatus } from "@widgets/network-status";
import { Outlet } from "react-router-dom";

export const BaseLayout = () => {

    useGetMeQuery();

    return (<>

        {/* App header */}
        <Header />

        <br />

        <NetworkStatus />

        {/* App content */}
        <Outlet />

        {/* App footer */}
        <Footer />
    </>);
};