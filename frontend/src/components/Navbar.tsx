import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";


function Navbar() {

    const {
        user,
        logout,
    } = useAuth();

    const {
        cart,
    } = useCart();

    const navigate = useNavigate();


    const handleLogout = async () => {

        try {

            await logout();

            navigate("/login", {
                replace: true,
            });

        } catch (error) {

            console.error(
                "Logout failed:",
                error
            );

        }

    };


    return (

        <nav className="border-b border-gray-800 bg-gray-900">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                {/* Logo */}

                <button
                    onClick={() => navigate("/products")}
                    className="text-xl font-bold text-white"
                >
                    E-Commerce
                </button>


                {/* Right Side */}

                <div className="flex items-center gap-6">

                    {/* User */}

                    {user && (

                        <div className="hidden text-right sm:block">

                            <p className="text-sm font-semibold text-white">
                                {user.name}
                            </p>

                            <p className="text-xs text-gray-400">
                                {user.role}
                            </p>

                        </div>

                    )}


                    {/* Cart */}

                    <button
                        onClick={() => navigate("/cart")}
                        className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-700"
                    >

                        🛒 {cart.length}

                    </button>


                    {/* Logout */}

                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500 active:scale-95"
                    >

                        Logout

                    </button>

                </div>

            </div>

        </nav>

    );

}


export default Navbar;