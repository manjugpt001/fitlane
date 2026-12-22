import { createBrowserRouter } from "react-router-dom";
import { AdminLayout } from "./../layout/AdminLayout"
import { DashboardPage } from "../features/dashboard/pages/DashboardPage";
import { MembersPage } from "../features/members/pages/MembersPage";
import { ClassesPage } from "../features/classes/pages/ClassesPage";
import { LeadsPage } from "../features/leads/pages/LeadsPage";
import { PlansPage } from "../features/plans/pages/PlansPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "leads",
        element: <LeadsPage />,
      },
      {
        path: "members",
        element: <MembersPage />,
      },
      {
        path: "plans",
        element: <PlansPage />,
      },
      {
        path: "classes",
        element: <ClassesPage />,
      },
      {
        path: "revenue",
        element: <div>Revenue Content</div>,
      },
      {
        path: "reporting",
        element: <div>Reporting Content</div>,
      },
      {
        path: "settings",
        element: <div>Settings Content</div>,
      },
    ],
  },
]);
