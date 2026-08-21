
import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import "./index.css";

import App from "./App";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import {
    FlashMessageProvider,
} from "./context/NotificationContext";


createRoot(
    document.getElementById("root")!
).render(

    

        <BrowserRouter>

            <FlashMessageProvider>

                <AuthProvider>

                    <CartProvider>

                        <App />

                    </CartProvider>

                </AuthProvider>

            </FlashMessageProvider>

        </BrowserRouter>



);