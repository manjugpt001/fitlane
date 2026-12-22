import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    UserRoundPlus,
    CreditCard,
    CalendarDays,
    CircleDollarSign,
    ChartNoAxesColumn,
    Settings,
    Zap,
} from "lucide-react";

const menuItems = [
    {
        label: "Dashboard",
        path: "/",
        icon: LayoutDashboard,
    },
    {
        label: "Leads",
        path: "/leads",
        icon: UserRoundPlus,
    },
    {
        label: "Members",
        path: "/members",
        icon: Users,
    },
    {
        label: "Plans",
        path: "/plans",
        icon: CreditCard,
    },
    {
        label: "Classes",
        path: "/classes",
        icon: CalendarDays,
    },
    {
        label: "Revenue",
        path: "/revenue",
        icon: CircleDollarSign,
    },
    {
        label: "Reporting",
        path: "/reporting",
        icon: ChartNoAxesColumn,
    },
    {
        label: "Settings",
        path: "/settings",
        icon: Settings,
    },
];

export const Sidebar = () => {
    return (
        <aside className="w-60 shrink-0 h-screen sticky top-0
                      bg-sidebar border-r border-border
                      flex flex-col p-4">

            {/* Logo */}
            <NavLink to="/">
                <div className="flex items-center gap-2 px-3 py-4">
                    <Zap size={30} className="text-primary fill-primary" />

                    <span className="text-heading text-xl font-semibold">
                        GymLane
                    </span>
                </div>
            </NavLink>

            {/* Navigation */}
            <nav aria-label="Main navigation" className="mt-8 space-y-2">
                {menuItems.map(({ label, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === "/"}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3
               rounded-lg transition-colors
               focus-visible:outline-2 focus-visible:outline-primary
               ${isActive
                                ? "bg-hover text-heading"
                                : "text-body hover:bg-hover hover:text-heading"
                            }`
                        }
                    >
                        <Icon size={20} aria-hidden="true" />
                        <span className="text-sm">{label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Footer Logo */}
            <div className="mt-auto">
                <NavLink to="/">
                    <div className="flex items-center gap-2 px-3 py-4">
                        <Zap size={26} className="text-primary fill-primary" />
                        <span className="text-heading font-semibold">
                            GymLane
                        </span>
                    </div>
                </NavLink>
            </div>


        </aside>
    );
};
