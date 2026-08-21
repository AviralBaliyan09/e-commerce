import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";

import type { ReactNode } from "react";


// ==================================================
// TYPES
// ==================================================

type FlashType =
    | "success"
    | "error"
    | "info"
    | "warning";


interface FlashMessage {
    message: string;
    type: FlashType;
}


interface FlashMessageContextType {

    flash: FlashMessage | null;

    showFlash: (
        message: string,
        type?: FlashType
    ) => void;

    clearFlash: () => void;

}


// ==================================================
// CONTEXT
// ==================================================

const FlashMessageContext =
    createContext<FlashMessageContextType | null>(null);


// ==================================================
// PROVIDER
// ==================================================

export const FlashMessageProvider = ({
    children,
}: {
    children: ReactNode;
}) => {

    const [flash, setFlash] =
        useState<FlashMessage | null>(null);


    const timerRef =
        useRef<number | null>(null);


    // ==================================================
    // CLEAR FLASH
    // ==================================================

    const clearFlash = useCallback(() => {

        if (timerRef.current !== null) {

            window.clearTimeout(
                timerRef.current
            );

            timerRef.current = null;

        }

        setFlash(null);

    }, []);


    // ==================================================
    // SHOW FLASH
    // ==================================================

    const showFlash = useCallback(
        (
            message: string,
            type: FlashType = "success"
        ) => {

            if (timerRef.current !== null) {

                window.clearTimeout(
                    timerRef.current
                );

            }


            setFlash({
                message,
                type,
            });


            timerRef.current =
                window.setTimeout(() => {

                    setFlash(null);

                    timerRef.current = null;

                }, 2500);

        },
        []
    );


    // ==================================================
    // CLEANUP
    // ==================================================

    useEffect(() => {

        return () => {

            if (timerRef.current !== null) {

                window.clearTimeout(
                    timerRef.current
                );

            }

        };

    }, []);


    return (

        <FlashMessageContext.Provider
            value={{
                flash,
                showFlash,
                clearFlash,
            }}
        >

            {children}


            {/* ==========================================
                GLOBAL FLASH MESSAGE
            ========================================== */}

            {flash && (

                <div
                    className="
                        fixed
                        right-5
                        top-5
                        z-[9999]
                        w-[calc(100%-2.5rem)]
                        max-w-sm
                        animate-[slideIn_.25s_ease-out]
                    "
                >

                    <div
                        className={`
                            flex
                            items-center
                            gap-3
                            rounded-2xl
                            border
                            px-5
                            py-4
                            shadow-2xl
                            backdrop-blur
                            ${
                                flash.type === "success"
                                    ? "border-green-500/30 bg-green-500/10 text-green-300"
                                    : ""
                            }
                            ${
                                flash.type === "error"
                                    ? "border-red-500/30 bg-red-500/10 text-red-300"
                                    : ""
                            }
                            ${
                                flash.type === "warning"
                                    ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-300"
                                    : ""
                            }
                            ${
                                flash.type === "info"
                                    ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                                    : ""
                            }
                        `}
                    >

                        {/* ICON */}

                        <div className="text-xl">

                            {flash.type === "success" && "✓"}

                            {flash.type === "error" && "✕"}

                            {flash.type === "warning" && "⚠"}

                            {flash.type === "info" && "ℹ"}

                        </div>


                        {/* MESSAGE */}

                        <p className="flex-1 text-sm font-semibold">

                            {flash.message}

                        </p>


                        {/* CLOSE */}

                        <button
                            type="button"
                            onClick={clearFlash}
                            className="
                                text-lg
                                opacity-60
                                transition
                                hover:opacity-100
                            "
                        >
                            ×
                        </button>

                    </div>

                </div>

            )}

        </FlashMessageContext.Provider>

    );

};


// ==================================================
// HOOK
// ==================================================

export const useFlashMessage = () => {

    const context =
        useContext(
            FlashMessageContext
        );


    if (!context) {

        throw new Error(
            "useFlashMessage must be used inside FlashMessageProvider"
        );

    }


    return context;

};