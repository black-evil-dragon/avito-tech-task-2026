import { useEffect, useState } from "react";
import { useHealthCheckQuery } from "../api";

export const NetworkStatus = () => {
    const [hasConnection, setConnection] = useState(true)


    const { isError, isSuccess, error, isFetching } = useHealthCheckQuery(undefined, {
        pollingInterval: 5000,
        refetchOnReconnect: true,
    });


    useEffect(() => {
        if (!isFetching) {
            if (isError || error) {
                setConnection(false);
            }

            if (isSuccess) {
                if (!hasConnection) {
                    setConnection(true);
                }
            }
        }
    }, [isSuccess, isError, error, hasConnection]);

    if(hasConnection) return null;

    return (
        <div className="w-full bg-[#FEF08A] text-[#854D0E] text-sm py-2.5 px-4 flex items-center justify-center gap-2 font-medium border-b border-amber-200/50">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-[#854D0E] text-[11px] font-bold select-none">
                i
            </span>
            <span>Соединение потеряно. Переподключение...</span>
        </div>
    );
};