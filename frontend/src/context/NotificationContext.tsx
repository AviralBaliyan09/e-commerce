import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";

import type { ReactNode } from "react";


// ==================================================
// TYPES
// ==================================================

export type NotificationType =
    | "success"
    | "error"
    | "info"
    | "warning";


interface Notification {

    id: number;

    message: string;

    type: NotificationType;

}


interface NotificationContextType {

    showNotification: (
        message: string,
        type?: NotificationType
    ) => void;

    clearNotification: (
        id: number
    ) => void;

}


// ==================================================
// CONTEXT
// ==================================================

const NotificationContext =
    createContext<NotificationContextType | null>(null);


// ==================================================
// PROVIDER
// ==================================================

export const FlashMessageProvider = ({
    children,
}: {
    children: ReactNode;
}) => {

    const [
        notifications,
        setNotifications,
    ] = useState<Notification[]>([]);


    const timeoutRefs =
        useRef<Map<number, number>>(
            new Map()
        );


    // ==================================================
    // SHOW NOTIFICATION
    // ==================================================

    const showNotification = (
        message: string,
        type: NotificationType = "success"
    ) => {

        const id =
            Date.now() +
            Math.random();


        const notification: Notification = {
            id,
            message,
            type,
        };


        setNotifications((previous) => [

            ...previous,

            notification,

        ]);


        const timeout =
            window.setTimeout(() => {

                setNotifications(
                    (previous) =>
                        previous.filter(
                            (item) =>
                                item.id !== id
                        )
                );


                timeoutRefs.current.delete(id);

            }, 3000);


        timeoutRefs.current.set(
            id,
            timeout
        );

    };


    // ==================================================
    // CLEAR NOTIFICATION
    // ==================================================

    const clearNotification = (
        id: number
    ) => {

        setNotifications(
            (previous) =>
                previous.filter(
                    (item) =>
                        item.id !== id
                )
        );


        const timeout =
            timeoutRefs.current.get(id);


        if (timeout !== undefined) {

            window.clearTimeout(
                timeout
            );


            timeoutRefs.current.delete(id);

        }

    };


    // ==================================================
    // CLEANUP
    // ==================================================

    useEffect(() => {

        return () => {

            timeoutRefs.current.forEach(
                (timeout) => {

                    window.clearTimeout(
                        timeout
                    );

                }
            );


            timeoutRefs.current.clear();

        };

    }, []);


    // ==================================================
    // PROVIDER
    // ==================================================

    return (

        <NotificationContext.Provider
            value={{
                showNotification,
                clearNotification,
            }}
        >

            {children}


            {/* ==================================================
                FLASH NOTIFICATIONS
            ================================================== */}

            <div
                className="
                    fixed
                    right-5
                    top-5
                    z-[99999]
                    flex
                    w-[calc(100%-2.5rem)]
                    max-w-sm
                    flex-col
                    gap-3
                "
            >

                {notifications.map(
                    (notification) => {

                        const isSuccess =
                            notification.type === "success";

                        const isError =
                            notification.type === "error";

                        const isWarning =
                            notification.type === "warning";


                        const title =
                            isSuccess
                                ? "Success"
                                : isError
                                    ? "Error"
                                    : isWarning
                                        ? "Warning"
                                        : "Info";


                        const icon =
                            isSuccess
                                ? "✓"
                                : isError
                                    ? "!"
                                    : isWarning
                                        ? "⚠"
                                        : "ℹ";


                        const colors =
                            isSuccess
                                ? "border-green-500/30"
                                : isError
                                    ? "border-red-500/30"
                                    : isWarning
                                        ? "border-yellow-500/30"
                                        : "border-blue-500/30";


                        const iconColors =
                            isSuccess
                                ? "bg-green-500/15 text-green-400"
                                : isError
                                    ? "bg-red-500/15 text-red-400"
                                    : isWarning
                                        ? "bg-yellow-500/15 text-yellow-400"
                                        : "bg-blue-500/15 text-blue-400";


                        return (

                            <div
                                key={
                                    notification.id
                                }
                                className={`
                                    flex
                                    items-center
                                    gap-3
                                    rounded-2xl
                                    border
                                    bg-slate-900
                                    px-4
                                    py-4
                                    shadow-2xl
                                    shadow-black/50
                                    backdrop-blur-xl
                                    ${colors}
                                `}
                            >

                                {/* ICON */}

                                <div
                                    className={`
                                        flex
                                        h-10
                                        w-10
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-full
                                        text-lg
                                        font-bold
                                        ${iconColors}
                                    `}
                                >

                                    {icon}

                                </div>


                                {/* MESSAGE */}

                                <div
                                    className="
                                        min-w-0
                                        flex-1
                                    "
                                >

                                    <p
                                        className="
                                            text-sm
                                            font-semibold
                                            text-white
                                        "
                                    >
                                        {title}
                                    </p>


                                    <p
                                        className="
                                            mt-1
                                            break-words
                                            text-sm
                                            text-slate-400
                                        "
                                    >
                                        {
                                            notification.message
                                        }
                                    </p>

                                </div>


                                {/* CLOSE */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        clearNotification(
                                            notification.id
                                        )
                                    }
                                    className="
                                        flex
                                        h-7
                                        w-7
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-full
                                        text-lg
                                        text-slate-500
                                        transition
                                        hover:bg-slate-800
                                        hover:text-white
                                    "
                                >
                                    ×
                                </button>

                            </div>

                        );

                    }
                )}

            </div>

        </NotificationContext.Provider>

    );

};


// ==================================================
// HOOK
// ==================================================

export const useNotification = () => {

    const context =
        useContext(
            NotificationContext
        );


    if (!context) {

        throw new Error(
            "useNotification must be used inside FlashMessageProvider"
        );

    }


    return context;

};