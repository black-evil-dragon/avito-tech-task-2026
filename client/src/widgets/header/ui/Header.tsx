import { useGetMeQuery } from "@entities/user";
import { CalendarCheck2 } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ROUTES } from "@shared/config";
import { Avatar, AvatarFallback, AvatarImage } from "@shared/ui/avatar";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@shared/ui/navigation-menu";
import { cn } from "cn";
import { Link, NavLink } from "react-router-dom";

export const Header = () => {
    const { data: user } = useGetMeQuery()

    return (<>
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-8">

                <Link to="/" className="flex items-center space-x-2 font-bold text-xl text-[#0d3b36]">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00a88e] text-white">
                        <HugeiconsIcon icon={CalendarCheck2} className="h-5 w-5" />
                    </div>
                    <span>BookRoom</span>
                </Link>

                <NavigationMenu>
                    <NavigationMenuList className="flex space-x-6">
                        <NavigationMenuItem>
                            <NavLink
                                to={ROUTES.ROOMS.PATH_LIST}
                                className={({isActive}) => cn(
                                    "relative pb-5 pt-5 text-sm font-medium transition-colors hover:text-primary",
                                    isActive
                                        ? "text-[#00a88e] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#00a88e]"
                                        : "text-muted-foreground"
                                )}
                            >
                                Переговорные
                            </NavLink>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavLink
                                to={ROUTES.BOOKINGS.PATH_LIST}
                                className={({isActive}) => cn(
                                    "relative pb-5 pt-5 text-sm font-medium transition-colors hover:text-primary",
                                    isActive
                                        ? "text-[#00a88e] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#00a88e]"
                                        : "text-muted-foreground"
                                )}
                            >
                                Мои бронирования
                            </NavLink>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>


                {user && <div className="flex items-center space-x-3">
                    <span className="hidden text-sm font-medium text-foreground md:inline-block">
                        {user.displayName}
                    </span>
                    <Avatar className="h-9 w-9 bg-blue-600 text-white font-semibold">
                        <AvatarImage src={user.displayName} alt={user.displayName} />
                        <AvatarFallback className="bg-blue-600 text-white">
                            {user.displayName}
                        </AvatarFallback>
                    </Avatar>
                </div>}

            </div>
        </header>
    </>);
};