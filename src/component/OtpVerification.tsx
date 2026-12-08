import { useState } from "react";
import API from "../api/axios";

function OtpVerification()  {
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

        try {
            setLoading(true);

            const response = await API.post(
                "/Otp/send",
                {
                    email: email.trim()
                }
            );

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

            const response = await API.post(
                "/Otp/verify",
                {
                    email: email.trim(),
                    otp: otp.trim()
                }
            );

            setVerified(true);
            setMessage(
                response.data.message || "Email verified successfully"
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
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-white to-purple-100 px-4">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/* HEADING */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 mx-auto rounded-full bg-pink-100 flex items-center justify-center text-3xl">
                        {verified ? "✓" : "✉"}
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800 mt-4">
                        {verified
                            ? "Email Verified!"
                            : "OTP Verification"}
                    </h1>

                    <p className="text-gray-500 mt-2">
                        {verified
                            ? "Your email has been successfully verified."
                            : "Verify your email to continue with Cosmetopia."}
                    </p>

                </div>

                {/* EMAIL INPUT */}
                <div className="mb-5">

                    <label className="block text-gray-700 font-medium mb-2">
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
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400 disabled:bg-gray-100"
                    />

                </div>

                {/* SEND / RESEND OTP BUTTON */}
                {!verified && (
                    <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={loading}
                        className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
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
                    <div className="mt-6">

                        <label className="block text-gray-700 font-medium mb-2">
                            Enter 6-Digit OTP
                        </label>

                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            value={otp}
                            onChange={(e) => {
                                setOtp(
                                    e.target.value.replace(/\D/g, "")
                                );
                                setError("");
                            }}
                            placeholder="Enter OTP"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-center text-xl tracking-widest outline-none focus:ring-2 focus:ring-pink-400"
                        />

                        <button
                            type="button"
                            onClick={handleVerifyOtp}
                            disabled={loading}
                            className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
                        >
                            {loading
                                ? "Verifying..."
                                : "Verify OTP"}
                        </button>

                    </div>
                )}

                {/* SUCCESS MESSAGE */}
                {message && (
                    <div className="mt-5 p-3 rounded-lg bg-green-100 text-green-700 text-center">
                        {message}
                    </div>
                )}

                {/* ERROR MESSAGE */}
                {error && (
                    <div className="mt-5 p-3 rounded-lg bg-red-100 text-red-600 text-center">
                        {error}
                    </div>
                )}

                {/* VERIFIED STATUS */}
                {verified && (
                    <div className="mt-5 text-center">

                        <p className="text-green-600 font-semibold">
                            ✓ Email verification completed
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                window.location.href = "/register";
                            }}
                            className="w-full mt-4 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-lg"
                        >
                            Continue to Register
                        </button>

                    </div>
                )}

                <p className="text-center text-gray-400 text-sm mt-8">
                    © 2026 Cosmetopia. All rights reserved.
                </p>

            </div>
        </div>
    );
};

export default OtpVerification;
