import { Link } from "react-router-dom";

import { ROUTES } from "@shared/config";
import { buttonVariants } from "@shared/ui/button";
import { PageResult } from "@shared/ui/pageresult";
import { HugeiconsIcon } from "@hugeicons/react";
import { HomeIcon } from "@hugeicons/core-free-icons";


export const NoPage = () => {
    return (<>
        <PageResult
            visual={<span className="text-9xl">404</span>}
            title="Страница не найдена"
            description={
                <p>Запрашиваемая страница не существует, была удалена или перенесена на другой адрес.</p>
            }
            actions={
                <Link
                    to={ROUTES.ROOMS.PATH_LIST}
                    className={buttonVariants({ variant: "default", className: "gap-2" })}
                >
                    <HugeiconsIcon icon={HomeIcon} size={16} />
                    Вернуться к переговорным
                </Link>
            }
        />
    </>);
};