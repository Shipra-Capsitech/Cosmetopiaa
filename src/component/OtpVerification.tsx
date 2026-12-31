
import { useState } from "react";
import API from "../api/axios";

function OtpVerification() {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [verified, setVerified] = useState(false);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // SEND OTP
    const handleSendOtp = async () => {
        setError("");
        setMessage("");

        if (!email.trim()) {
            setError("Please enter your email address");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/Otp/send", {
                email: email.trim()
            });

            setOtpSent(true);
            setOtp("");

            setMessage(
                response.data.message || "OTP sent successfully"
            );

        } catch (err: any) {
            setError(
                err.response?.data?.message ||
                "Unable to send OTP. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // VERIFY OTP
    const handleVerifyOtp = async () => {
        setError("");
        setMessage("");

        if (!otp.trim()) {
            setError("Please enter OTP");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setError("OTP must contain exactly 6 digits");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/Otp/verify", {
                email: email.trim(),
                otp: otp.trim()
            });

            setVerified(true);

            setMessage(
                response.data.message ||
                "Email verified successfully"
            );

        } catch (err: any) {
            setError(
                err.response?.data?.message ||
                "Invalid or expired OTP"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#f7f1e5] px-4 py-10 sm:px-6"
            style={{
                backgroundImage:
                    "radial-gradient(#ded5c5 1px, transparent 1px)",
                backgroundSize: "18px 18px",
            }}
        >

            {/* DECORATIVE BACKGROUND */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#d9c7a4]/50" />

            <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-[#d9c7a4]/50" />

            {/* OTP CARD */}
            <div className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-[#e2d7c4] bg-[#faf7ef] p-6 shadow-[0px_12px_35px_rgba(80,60,30,0.09)] sm:p-9">

                {/* TOP DECORATION */}
                <div className="mb-7 flex items-center justify-center gap-3">
                    <span className="h-px w-10 bg-[#c7ad7c]" />

                    <span className="font-serif text-sm italic tracking-[0.2em] text-[#896a32]">
                        COSMETOPIA
                    </span>

                    <span className="h-px w-10 bg-[#c7ad7c]" />
                </div>

                {/* HEADING */}
                <div className="mb-8 text-center">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#d9c7a4] bg-[#eee4d0] text-3xl text-[#896a32] shadow-sm">
                        {verified ? "✓" : "✉"}
                    </div>

                    <span className="mt-5 block text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b7b3f]">
                        ✦ Account Security
                    </span>

                    <h1 className="mt-3 font-serif text-3xl italic text-[#211d17] sm:text-4xl">
                        {verified
                            ? "Email Verified!"
                            : "OTP Verification"}
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-[#786d5b]">
                        {verified
                            ? "Your email has been successfully verified."
                            : "Verify your email address to continue your Cosmetopia journey."}
                    </p>

                </div>

                {/* EMAIL INPUT */}
                <div className="mb-5">

                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#514735]">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setOtpSent(false);
                            setVerified(false);
                            setOtp("");
                            setMessage("");
                            setError("");
                        }}
                        placeholder="Enter your email"
                        disabled={verified || loading}
                        className="h-12 w-full rounded-xl border border-[#d9cdb8] bg-[#fffdf8] px-4 text-sm text-[#211d17] outline-none transition placeholder:text-[#a69b89] focus:border-[#9b7b3f] focus:ring-2 focus:ring-[#9b7b3f]/10 disabled:bg-[#f0ebdf]"
                    />

                </div>

                {/* SEND OTP */}
                {!verified && (
                    <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={loading}
                        className="min-h-12 w-full rounded-xl border border-[#896a32] bg-[#896a32] px-4 py-3 text-sm font-semibold tracking-wide text-white shadow-[3px_4px_0px_#d9c7a4] transition duration-300 hover:-translate-y-0.5 hover:bg-[#725522] hover:shadow-[4px_5px_0px_#d9c7a4] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading
                            ? "Please wait..."
                            : otpSent
                                ? "Resend OTP"
                                : "Send OTP"}
                    </button>
                )}

                {/* OTP INPUT */}
                {otpSent && !verified && (
                    <div className="mt-7 border-t border-[#e5dac7] pt-6">

                        <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[#514735]">
                            Enter 6-Digit OTP
                        </label>

                        <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={6}
                            value={otp}
                            onChange={(e) => {
                                setOtp(
                                    e.target.value.replace(/\D/g, "")
                                );
                                setError("");
                            }}
                            placeholder="000000"
                            className="h-14 w-full rounded-xl border border-[#d9cdb8] bg-[#fffdf8] px-4 text-center text-2xl font-bold tracking-[0.5em] text-[#896a32] outline-none transition placeholder:text-[#d1c6b4] focus:border-[#9b7b3f] focus:ring-2 focus:ring-[#9b7b3f]/10"
                        />

                        <button
                            type="button"
                            onClick={handleVerifyOtp}
                            disabled={loading}
                            className="mt-5 min-h-12 w-full rounded-xl border border-[#896a32] bg-[#eee4d0] px-4 py-3 text-sm font-bold text-[#725522] shadow-[3px_4px_0px_#d9c7a4] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e5d6b9] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading
                                ? "Verifying..."
                                : "Verify OTP"}
                        </button>

                    </div>
                )}

                {/* SUCCESS MESSAGE */}
                {message && (
                    <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-3 text-center text-sm font-medium text-green-700">
                        {message}
                    </div>
                )}

                {/* ERROR MESSAGE */}
                {error && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-center text-sm font-medium text-red-600">
                        {error}
                    </div>
                )}

                {/* VERIFIED STATUS */}
                {verified && (
                    <div className="mt-6 text-center">

                        <p className="text-sm font-semibold text-green-700">
                            ✓ Email verification completed
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                window.location.href = "/register";
                            }}
                            className="mt-5 min-h-12 w-full rounded-xl border border-[#896a32] bg-[#896a32] px-4 py-3 text-sm font-semibold text-white shadow-[3px_4px_0px_#d9c7a4] transition hover:bg-[#725522]"
                        >
                            Continue to Register →
                        </button>

                    </div>
                )}

                {/* FOOTER */}
                <div className="mt-9 border-t border-[#e5dac7] pt-5 text-center">

                    <span className="text-lg text-[#9b7b3f]">✦</span>

                    <p className="mt-2 text-xs tracking-wide text-[#978b78]">
                        © 2026 Cosmetopia. All rights reserved.
                    </p>

                    <p className="mt-2 font-serif text-xs italic text-[#896a32]">
                        Beauty Begins With You.
                    </p>

                </div>

            </div>
        </div>
    );
}

export default OtpVerification;
