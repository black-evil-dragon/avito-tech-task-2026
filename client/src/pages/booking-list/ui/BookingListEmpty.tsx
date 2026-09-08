import { ROUTES } from "@shared/config";
import { Link } from "react-router-dom";

export const BookingListEmpty = () => (<>

    <div>Нет бронирований</div>

    <div>
        <p>У вас пока нет предстоящих бронирований.</p>
        <p>Перейдите в раздел переговорных, чтобы забронировать комнату.</p>
    </div>

    <Link to={ROUTES.ROOMS.PATH_LIST}>Перейти в переговорные</Link>
</>)

