import { Link } from "react-router-dom";

export const Header = () => {
    return (<>
        <header>
            <Link to="/">
                <span>Logo</span>
                BookRoom
            </Link>

            <nav>
                <Link to="/rooms">Переговорные</Link>
                <Link to="/bookings">Мои бронирования</Link>
            </nav>

            {/* User comp */}
        </header>
    </>);
};