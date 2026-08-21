import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../api/authApi";

import { useNotification } from "../context/NotificationContext";

function RegisterPage() {
    const navigate = useNavigate();

    const { showNotification } = useNotification();

    // ============================
    // Form State
    // ============================

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    // ============================
    // UI State
    // ============================

    const [error, setError] = useState<string | null>(null);

    const [loading, setLoading] = useState(false);

    // ============================
    // Submit
    // ============================

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError(null);

        // ============================
        // PASSWORD VALIDATION
        // ============================

        if (password !== confirmPassword) {
            const message = "Passwords do not match.";

            setError(message);

            showNotification(message, "warning");

            return;
        }

        // ============================
        // PASSWORD LENGTH
        // ============================

        if (password.length < 8) {
            const message = "Password must be at least 8 characters.";

            setError(message);

            showNotification(message, "warning");

            return;
        }

        setLoading(true);

        try {
            await registerUser({
                name,
                email,
                password,
                confirmPassword,
            });

            // ============================
            // SUCCESS FLASH
            // ============================

            showNotification("Account created successfully! 🎉", "success");

            // ============================
            // GO TO LOGIN
            // ============================

            navigate("/login", { replace: true });
        } catch (error: unknown) {
            console.error("Registration failed:", error);

            // ============================
            // API ERROR
            // ============================

            const apiMessage = (
                error as {
                    response?: {
                        data?: {
                            message?: string;
                        };
                    };
                }
            )?.response?.data?.message;

            const message = apiMessage || "Registration failed. Please try again.";

            setError(message);

            showNotification(message, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen bg-[#140F1F] px-6 py-16 text-[#F4EFE1]">

            {/* Fonts + signature tokens — shared across the app. Move to index.css to de-duplicate. */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
                .font-ticket { font-family: 'Space Mono', monospace; }
                .font-body { font-family: 'Inter', system-ui, sans-serif; }

                .bulb {
                    background: #FFB020;
                    box-shadow: 0 0 6px 1px rgba(255,176,32,0.9);
                    animation: bulbGlow 2.4s ease-in-out infinite;
                }
                @keyframes bulbGlow {
                    0%, 100% { opacity: 0.25; transform: scale(0.85); }
                    50% { opacity: 1; transform: scale(1.1); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .bulb { animation: none !important; opacity: 1; }
                }
            `}</style>

            <div className="relative mx-auto max-w-md">

                {/* ============================
                    Decorative Background
                ============================ */}

                <div className="pointer-events-none absolute -left-24 -top-24 h-48 w-48 rounded-full bg-[#FFB020]/10 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-[#FF6B5B]/10 blur-3xl" />

                {/* ============================
                    Register Card — admission ticket
                ============================ */}

                <div className="relative overflow-hidden rounded-[1.8rem] border border-[#F4EFE1]/10 bg-[#1C1530] p-3 shadow-2xl shadow-black/40 sm:p-4">

                    {/* Bulb strip */}

                    <div className="flex justify-between px-2 pb-3">
                        {Array.from({ length: 14 }).map((_, i) => (
                            <span
                                key={i}
                                className="bulb h-[5px] w-[5px] rounded-full"
                                style={{ animationDelay: `${(i % 8) * 0.15}s` }}
                            />
                        ))}
                    </div>

                    <div className="px-3 pb-5 sm:px-5">

                        {/* ============================
                            Header
                        ============================ */}

                        <div className="mb-8 text-center">
                            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFB020]/10 ring-1 ring-[#FFB020]/25">
                                <span className="text-2xl">✨</span>
                            </div>

                            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#F4EFE1] sm:text-4xl">
                                Create your
                                <span className="text-[#FFB020]"> MagicKart</span> account
                            </h1>

                            <p className="font-body mt-3 text-sm leading-6 text-[#F4EFE1]/50">
                                Join thousands of shoppers and discover something amazing.
                            </p>
                        </div>

                        {/* ============================
                            Error
                        ============================ */}

                        {error && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#FF6B5B]/25 bg-[#FF6B5B]/10 px-4 py-3">
                                <span className="text-[#FF6B5B]">⚠</span>
                                <p className="font-body text-sm text-[#FF6B5B]">{error}</p>
                            </div>
                        )}

                        {/* ============================
                            FORM
                        ============================ */}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Name */}

                            <div>
                                <label htmlFor="name" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/55">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#F4EFE1]/35">👤</span>

                                    <input
                                        id="name"
                                        type="text"
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        placeholder="John Doe"
                                        autoComplete="name"
                                        className="font-body w-full rounded-xl border border-[#F4EFE1]/15 bg-[#140F1F]/70 py-3.5 pl-11 pr-4 text-[#F4EFE1] outline-none transition placeholder:text-[#F4EFE1]/25 focus:border-[#FFB020]/60 focus:bg-[#140F1F] focus:ring-4 focus:ring-[#FFB020]/10"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}

                            <div>
                                <label htmlFor="email" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/55">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#F4EFE1]/35">✉</span>

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        className="font-body w-full rounded-xl border border-[#F4EFE1]/15 bg-[#140F1F]/70 py-3.5 pl-11 pr-4 text-[#F4EFE1] outline-none transition placeholder:text-[#F4EFE1]/25 focus:border-[#FFB020]/60 focus:bg-[#140F1F] focus:ring-4 focus:ring-[#FFB020]/10"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}

                            <div>
                                <label htmlFor="password" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/55">
                                    Password
                                </label>

                                <div className="relative">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#F4EFE1]/35">🔒</span>

                                    <input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        placeholder="Create a strong password"
                                        autoComplete="new-password"
                                        className="font-body w-full rounded-xl border border-[#F4EFE1]/15 bg-[#140F1F]/70 py-3.5 pl-11 pr-4 text-[#F4EFE1] outline-none transition placeholder:text-[#F4EFE1]/25 focus:border-[#FFB020]/60 focus:bg-[#140F1F] focus:ring-4 focus:ring-[#FFB020]/10"
                                        required
                                    />
                                </div>

                                <p className="font-body mt-2 text-xs text-[#F4EFE1]/35">
                                    Use at least 8 characters for better security.
                                </p>
                            </div>

                            {/* Confirm Password */}

                            <div>
                                <label htmlFor="confirmPassword" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/55">
                                    Confirm Password
                                </label>

                                <div className="relative">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#F4EFE1]/35">🔐</span>

                                    <input
                                        id="confirmPassword"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(event) => setConfirmPassword(event.target.value)}
                                        placeholder="Confirm your password"
                                        autoComplete="new-password"
                                        className={`font-body w-full rounded-xl border bg-[#140F1F]/70 py-3.5 pl-11 pr-4 text-[#F4EFE1] outline-none transition placeholder:text-[#F4EFE1]/25 focus:bg-[#140F1F] focus:ring-4 ${
                                            confirmPassword && password !== confirmPassword
                                                ? "border-[#FF6B5B]/50 focus:border-[#FF6B5B] focus:ring-[#FF6B5B]/10"
                                                : "border-[#F4EFE1]/15 focus:border-[#FFB020]/60 focus:ring-[#FFB020]/10"
                                        }`}
                                        required
                                    />
                                </div>

                                {confirmPassword && (
                                    <p className={`font-body mt-2 text-xs ${password === confirmPassword ? "text-[#59E0A6]" : "text-[#FF6B5B]"}`}>
                                        {password === confirmPassword ? "✓ Passwords match" : "✕ Passwords do not match"}
                                    </p>
                                )}
                            </div>

                            {/* Submit */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="font-display group relative mt-2 w-full overflow-hidden rounded-xl bg-[#FFB020] py-3.5 font-bold text-[#140F1F] shadow-lg shadow-[#FFB020]/20 transition hover:bg-[#FFC04D] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <span className="relative z-10">
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#140F1F]/30 border-t-[#140F1F]" />
                                            Creating account...
                                        </span>
                                    ) : (
                                        "Create Account →"
                                    )}
                                </span>
                            </button>
                        </form>

                        {/* Login */}

                        <div className="mt-7 border-t border-dashed border-[#F4EFE1]/15 pt-6 text-center">
                            <p className="font-body text-sm text-[#F4EFE1]/45">
                                Already have an account?
                                <Link to="/login" className="ml-2 font-semibold text-[#FFB020] transition hover:text-[#FFC04D]">
                                    Login
                                </Link>
                            </p>
                        </div>

                        {/* Security */}

                        <div className="font-ticket mt-5 flex items-center justify-center gap-2 text-xs text-[#F4EFE1]/30">
                            <span>🔒</span>
                            <span>Your information is securely protected</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;