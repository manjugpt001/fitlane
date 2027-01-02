import { createBrowserRouter } from "react-router";
import { Login } from './features/auth/pages/Login';
import Register from "./features/auth/pages/Register";
import { Dashboard } from "./features/auth/pages/dashboard/pages/dashboard";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Login />
    },
    {
        path: 'register',
        element: <Register />
    },
    {
        path: '/dashboard',
        element: <Dashboard />
    }
], {
    basename: import.meta.env.BASE_URL
})


