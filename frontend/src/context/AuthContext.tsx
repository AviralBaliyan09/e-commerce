import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    fetchCurrentUser,
    loginUser,
    logoutUser,
    type User,
} from "../api/authApi";

import {
    useNotification,
} from "./NotificationContext";


// ==================================================
// AUTH CONTEXT TYPE
// ==================================================

interface AuthContextType {

    user: User | null;

    loading: boolean;

    login: (
        email: string,
        password: string
    ) => Promise<User>;

    logout: () => Promise<void>;

}


// ==================================================
// CREATE CONTEXT
// ==================================================

const AuthContext =
    createContext<AuthContextType | null>(null);


// ==================================================
// PROVIDER
// ==================================================

export const AuthProvider = ({
    children,
}: {
    children: ReactNode;
}) => {

    const [user, setUser] =
        useState<User | null>(null);


    const [loading, setLoading] =
        useState(true);


    const {
        showNotification,
    } = useNotification();


    // ==================================================
    // CHECK CURRENT USER
    // ==================================================

    useEffect(() => {

        const checkAuth = async () => {

            try {

                const currentUser =
                    await fetchCurrentUser();


                setUser(currentUser);

            }
            catch (error) {

                console.error(
                    "Authentication check failed:",
                    error
                );


                setUser(null);

            }
            finally {

                setLoading(false);

            }

        };


        checkAuth();

    }, []);


    // ==================================================
    // LOGIN
    // ==================================================

    const login = async (
        email: string,
        password: string
    ) => {

        try {

            const loggedInUser =
                await loginUser(
                    email,
                    password
                );


            setUser(loggedInUser);


            showNotification(
                `Welcome back, ${loggedInUser.name}!`,
                "success"
            );


            return loggedInUser;

        }
        catch (error) {

            console.error(
                "Login failed:",
                error
            );


            const apiMessage =
                (
                    error as {
                        response?: {
                            data?: {
                                message?: string;
                            };
                        };
                    }
                )
                    ?.response
                    ?.data
                    ?.message;


            showNotification(
                apiMessage ||
                "Login failed. Please check your credentials.",
                "error"
            );


            throw error;

        }

    };


    // ==================================================
    // LOGOUT
    // ==================================================

    const logout = async () => {

        try {

            await logoutUser();


            setUser(null);


            showNotification(
                "You have been logged out successfully.",
                "success"
            );

        }
        catch (error) {

            console.error(
                "Logout failed:",
                error
            );


            showNotification(
                "Logout failed. Please try again.",
                "error"
            );


            throw error;

        }

    };


    // ==================================================
    // PROVIDER
    // ==================================================

    return (

        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};


// ==================================================
// HOOK
// ==================================================

export const useAuth = () => {

    const context =
        useContext(AuthContext);


    if (!context) {

        throw new Error(
            "useAuth must be used inside AuthProvider"
        );

    }


    return context;

};