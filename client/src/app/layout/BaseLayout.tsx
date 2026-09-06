import { NetworkStatus } from "@widgets/network-status";
import { Outlet } from "react-router-dom";

export const BaseLayout = () => {
    return (<>

        {/* App header */}

        <NetworkStatus />

        {/* App content */}
        <Outlet />

        {/* App footer */}
    </>);
};