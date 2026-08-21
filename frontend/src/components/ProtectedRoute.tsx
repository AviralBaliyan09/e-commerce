import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";


interface ProtectedRouteProps {

    children: React.ReactNode;

}


function ProtectedRoute({
    children,
}: ProtectedRouteProps) {

    const {
        user,
        loading,
    } = useAuth();


    // ============================
    // Checking Authentication
    // ============================

    if (loading) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-gray-950">

                <h1 className="text-xl font-semibold text-white">
                    Checking authentication...
                </h1>

            </div>

        );

    }


    // ============================
    // Not Logged In
    // ============================

    if (!user) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    // ============================
    // Logged In
    // ============================

    return children;

}


export default ProtectedRoute;