import type { ReactNode } from "react";

import Header from "./Header";
import Footer from "./Footer";


interface AuthLayoutProps {

    children: ReactNode;

}


function AuthLayout({
    children,
}: AuthLayoutProps) {

    return (

        <div className="flex min-h-screen flex-col bg-gray-950">

            <Header />

            <main className="flex flex-1 items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    {children}

                </div>

            </main>

            <Footer />

        </div>

    );

}


export default AuthLayout;