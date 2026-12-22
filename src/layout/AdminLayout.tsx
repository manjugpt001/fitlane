import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/members": "Members",
  "/leads": "Leads",
  "/plans": "Plans",
  "/classes": "Classes",
  "/revenue": "Revenue",
  "/reporting": "Reporting",
  "/settings": "Settings",
};

export const AdminLayout = () => {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen bg-background text-heading">

      <Sidebar />

      <div className="flex-1 min-w-0 flex flex-col">

        <Header title={pageTitles[pathname] ?? "GymLane"} />

        <main className="flex-1 bg-background p-6">
          <Outlet />
        </main>

      </div>

    </div>
  );
};
