import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

import { useAuth } from "../context/AuthContext";


interface AdminRouteProps {
    children: ReactNode;
}


function AdminRoute({
    children,
}: AdminRouteProps) {

    const {
        user,
        loading,
    } = useAuth();


    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950">

                <div className="text-center">

                    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />

                    <p className="text-slate-400">
                        Checking admin access...
                    </p>

                </div>

            </div>
        );

    }


    if (!user) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    if (user.role !== "admin") {

        return (
            <Navigate
                to="/products"
                replace
            />
        );

    }


    return children;

}


export default AdminRoute;