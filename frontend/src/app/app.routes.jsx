import { createBrowserRouter } from "react-router-dom";
import Dashboard from '../features/chat/pages/Dashboard';
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import Protected from "../features/auth/components/Protected";

export const router = createBrowserRouter([

    {
        "path": "/login",
        element: <Login />
    },
    {
        "path": "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <Protected>
            <Dashboard />
        </Protected>

    },

])