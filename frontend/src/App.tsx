import {
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

// ============================
// Public Pages
// ============================

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// ============================
// Customer Pages
// ============================

import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";

// ============================
// Admin Pages
// ============================

import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import AdminAddProductPage from "./pages/AdminAddProductPage";
import AdminEditProductPage from "./pages/AdminEditProductPage.tsx";
import AdminUsersPage from "./pages/AdminUsersPage.tsx";

// ============================
// Components
// ============================

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Layout from "./components/Layout";
import AuthLayout from "./components/AuthLayout";
import AdminLayout from "./components/AdminLayout";
import CheckoutPage from "./pages/CheckoutPage";
import ContactPage from "./pages/ContactPage";
import OrdersPage from "./pages/OrdersPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import WishlistPage from "./pages/WishlistPage";


function App() {

    return (

        <Routes>

            {/* =========================
                Public Routes
            ========================= */}

            <Route
                path="/"
                element={
                    <Layout>
                        <HomePage />
                    </Layout>
                }
            />

            <Route
                path="/login"
                element={
                    <AuthLayout>
                        <LoginPage />
                    </AuthLayout>
                }
            />

            <Route
                path="/register"
                element={
                    <AuthLayout>
                        <RegisterPage />
                    </AuthLayout>
                }
            />


            {/* =========================
                Customer Routes
            ========================= */}

            <Route
                path="/products"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <ProductsPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/products/:id"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <ProductDetailsPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/cart"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <CartPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />

            <Route
            path="/checkout"
            element={
                <ProtectedRoute>
                    <Layout>
                        <CheckoutPage />
                    </Layout>
                </ProtectedRoute>
                }
            />

                <Route
                path="/orders"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <OrdersPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />


                <Route
                path="/orders/:id"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <OrderDetailsPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />

                <Route
                    path="/contact"
                    element={
                    <Layout>
                            <ContactPage />
                    </Layout>
                }
            />
            <Route
                path="/wishlist"
                    element={
        <ProtectedRoute>
            <Layout>
                <WishlistPage />
            </Layout>
        </ProtectedRoute>
    }
/>
            {/* =========================
                Admin Routes
            ========================= */}

            <Route
                path="/admin"
                element={
                    <AdminRoute>
                        <AdminLayout>
                            <AdminDashboardPage />
                        </AdminLayout>
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/products"
                element={
                    <AdminRoute>
                        <AdminLayout>
                            <AdminProductsPage />
                        </AdminLayout>
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/products/add"
                element={
                    <AdminRoute>
                        <AdminLayout>
                            <AdminAddProductPage />
                        </AdminLayout>
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/products/:id/edit"
                element={
                    <AdminRoute>
                        <AdminLayout>
                            <AdminEditProductPage />
                        </AdminLayout>
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/users"
                element={
                    <AdminRoute>
                        <AdminLayout>
                            <AdminUsersPage />
                        </AdminLayout>
                    </AdminRoute>
                }
            />
            <Route
    path="/admin/orders"
    element={
        <AdminRoute>
            <AdminLayout>
                <AdminOrdersPage />
            </AdminLayout>
        </AdminRoute>
    }
/>

            {/* =========================
                404 / Unknown Route
            ========================= */}

            <Route
                path="*"
                element={
                    <Navigate
                        to="/"
                        replace
                    />
                }
            />

        </Routes>

    );

}


export default App;