import { useEffect, useState } from "react";

import {
    deleteAdminUser,
    fetchAdminUsers,
    updateAdminUserRole,
    type AdminUser,
} from "../api/adminApi";


function AdminUsersPage() {

    const [users, setUsers] =
        useState<AdminUser[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    const [processingId, setProcessingId] =
        useState<number | null>(null);


    const loadUsers = async () => {

        try {

            setLoading(true);

            const data =
                await fetchAdminUsers();

            setUsers(data);

        }
        catch (error) {

            console.error(error);

            setError(
                "Failed to load users"
            );

        }
        finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadUsers();

    }, []);


    const handleRoleChange = async (
        id: number,
        role: "customer" | "admin"
    ) => {

        try {

            setProcessingId(id);

            const updatedUser =
                await updateAdminUserRole(
                    id,
                    role
                );

            setUsers(previous =>
                previous.map(user =>
                    user.id === id
                        ? {
                            ...user,
                            role: updatedUser.role,
                        }
                        : user
                )
            );

        }
        catch (error) {

            console.error(error);

            setError(
                "Failed to update user role"
            );

        }
        finally {

            setProcessingId(null);

        }

    };


    const handleDelete = async (
        id: number
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this user?"
            );


        if (!confirmed) {
            return;
        }


        try {

            setProcessingId(id);

            await deleteAdminUser(id);

            setUsers(previous =>
                previous.filter(
                    user => user.id !== id
                )
            );

        }
        catch (error) {

            console.error(error);

            setError(
                "Failed to delete user"
            );

        }
        finally {

            setProcessingId(null);

        }

    };


    return (

        <div className="mx-auto max-w-7xl px-6 py-10">

            {/* Header */}

            <div className="mb-8">

                <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                    MagicKart Admin
                </p>

                <h1 className="mt-1 text-3xl font-black text-white">
                    Users
                </h1>

                <p className="mt-2 text-slate-400">
                    Manage customers and administrator accounts.
                </p>

            </div>


            {error && (

                <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
                    {error}
                </div>

            )}


            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

                {loading ? (

                    <div className="flex min-h-64 items-center justify-center">

                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="border-b border-slate-800 bg-slate-950/50">

                                <tr>

                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        User
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Role
                                    </th>

                                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody className="divide-y divide-slate-800">

                                {users.map(user => (

                                    <tr
                                        key={user.id}
                                        className="transition hover:bg-slate-800/40"
                                    >

                                        <td className="px-6 py-5">

                                            <div className="flex items-center gap-4">

                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500/10 font-bold text-blue-400">
                                                    {user.name
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div>

                                                    <p className="font-semibold text-white">
                                                        {user.name}
                                                    </p>

                                                    <p className="text-sm text-slate-500">
                                                        {user.email}
                                                    </p>

                                                </div>

                                            </div>

                                        </td>


                                        <td className="px-6 py-5">

                                            <select
                                                value={user.role}
                                                disabled={
                                                    processingId === user.id
                                                }
                                                onChange={event =>
                                                    handleRoleChange(
                                                        user.id,
                                                        event.target.value as
                                                            | "customer"
                                                            | "admin"
                                                    )
                                                }
                                                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm font-semibold text-white outline-none focus:border-blue-500"
                                            >

                                                <option value="customer">
                                                    Customer
                                                </option>

                                                <option value="admin">
                                                    Admin
                                                </option>

                                            </select>

                                        </td>


                                        <td className="px-6 py-5">

                                            <div className="flex justify-end">

                                                <button
                                                    onClick={() =>
                                                        handleDelete(user.id)
                                                    }
                                                    disabled={
                                                        processingId === user.id
                                                    }
                                                    className="rounded-lg bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {processingId === user.id
                                                        ? "Processing..."
                                                        : "Delete"
                                                    }
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>


                        {users.length === 0 && (

                            <div className="py-16 text-center">

                                <p className="text-lg font-semibold text-white">
                                    No users found
                                </p>

                            </div>

                        )}

                    </div>

                )}

            </div>

        </div>

    );

}


export default AdminUsersPage;