import { ROUTES } from "@shared/config";
import { buttonVariants } from "@shared/ui/button";
import { PageResult } from "@shared/ui/pageresult";
import { Link } from "react-router-dom";

export const BookingListEmpty = () => (<>

    <PageResult
        title="Нет бронирований"
        description={
            <>
                <p>У вас пока нет предстоящих бронирований.</p>
                <p>Перейдите в раздел переговорных, чтобы забронировать комнату.</p>
            </>
        }
        actions={
            <Link to={ROUTES.ROOMS.PATH_LIST} className={buttonVariants()}>
                Перейти в переговорные
            </Link>
        }
    />
</>)

