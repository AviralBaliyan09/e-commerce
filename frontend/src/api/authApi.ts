import axios from "axios";

export interface RegisterData{
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

// ============================
// User Type
// ============================

export interface User {

    id: number;

    name: string;

    email: string;

    role: "customer" | "admin";

}

export const registerUser = async (
    data: RegisterData
): Promise<User> => {
    const response =
        await axios.post<{ user: User }>(
            "/api/auth/register/",
            data
        );

    return response.data.user;
};

// ============================
// Get Current User
// ============================

export const fetchCurrentUser =
    async (): Promise<User | null> => {

        try {

            const response =
                await axios.get<{ user: User }>(
                    "/api/auth/me"
                );

            return response.data.user;

        } catch (error) {

            if (
                axios.isAxiosError(error) &&
                error.response?.status === 401
            ) {

                return null;

            }

            throw error;

        }

    };


// ============================
// Login
// ============================

export const loginUser = async (
    email: string,
    password: string
): Promise<User> => {

    await axios.post(
        "/api/auth/login",
        {
            email,
            password,
        }
    );


    const user =
        await fetchCurrentUser();


    if (!user) {

        throw new Error(
            "Login failed"
        );

    }


    return user;

};

export const logoutUser = async (): Promise<void> => {

    await axios.post(
        "/api/auth/logout"
    );

};