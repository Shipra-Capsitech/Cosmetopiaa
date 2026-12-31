
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import API from "../api/axios";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // SEND OTP USING TANSTACK QUERY
  const sendOtpMutation = useMutation({
    mutationFn: async (userEmail: string) => {
      return await API.post("/Otp/send", {
        email: userEmail,
      });
    },

    // OTP SENT SUCCESSFULLY
    onSuccess: (_, userEmail) => {
      setMessage("OTP sent successfully to your email!");
      setError("");

      navigate("/verify-otp", {
        state: { email: userEmail },
      });
    },

    // ERROR HANDLING
    onError: (err: unknown) => {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          "Unable to send OTP. Please try again."
        );
      } else {
        setError("Something went wrong.");
      }
    },
  });

  // FORM SUBMIT
  const handleSendOtp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const userEmail = email.trim().toLowerCase();

    sendOtpMutation.mutate(userEmail);
  };

  const inputClass =
    "w-full px-4 py-3.5 bg-[#faf8f2] border border-[#e5ddcb] rounded-xl text-sm text-[#292319] outline-none transition focus:border-[#98753e] focus:ring-2 focus:ring-[#98753e]/10 placeholder:text-[#aaa398] disabled:bg-gray-100";

  return (
    <div className="min-h-screen w-full bg-[#f8f3e9] flex items-center justify-center px-4 py-10">

      {/* FORGOT PASSWORD CARD */}
      <div className="w-full max-w-md bg-[#fffdf8] border border-[#e9e1d1] rounded-2xl shadow-[0_10px_40px_rgba(75,55,25,0.08)] p-7 sm:p-10">

        {/* LOGO */}
        <div className="text-center mb-9">
          <Link to="/">
            <h1 className="text-4xl font-serif italic text-[#89672f]">
              Cosmetopia
            </h1>
          </Link>

          <p className="text-[#8a8173] text-sm mt-3">
            Your beauty space, always with you.
          </p>

          <div className="w-14 h-[2px] bg-[#98753e] mx-auto mt-5" />
        </div>

        {/* TITLE */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-[#f3ead9] flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔒</span>
          </div>

          <p className="text-[10px] tracking-[0.3em] uppercase text-[#98753e] mb-2">
            Account Recovery
          </p>

          <h2 className="text-3xl font-serif text-[#292319]">
            Forgot Password?
          </h2>

          <p className="text-xs text-[#999080] mt-3 leading-6">
            Don't worry! Enter your registered email address.
            We'll send you an OTP to reset your password.
          </p>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="text-red-600 bg-red-50 border border-red-200 rounded-lg text-center text-sm p-3 mb-5">
            {error}
          </div>
        )}

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="text-green-700 bg-green-50 border border-green-200 rounded-lg text-center text-sm p-3 mb-5">
            {message}
          </div>
        )}

        {/* EMAIL FORM */}
        <form onSubmit={handleSendOtp} className="space-y-5">

          <div>
            <label className="block text-[#51483a] text-xs font-semibold mb-2 tracking-wide">
              REGISTERED EMAIL ADDRESS
            </label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={sendOtpMutation.isPending}
              autoComplete="email"
              className={inputClass}
            />
          </div>

          {/* SEND OTP BUTTON */}
          <button
            type="submit"
            disabled={sendOtpMutation.isPending}
            className="w-full py-4 bg-[#89672f] text-white text-sm font-semibold tracking-wider rounded-full hover:bg-[#705124] active:scale-[0.98] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sendOtpMutation.isPending
              ? "SENDING OTP..."
              : "SEND OTP"}
          </button>

        </form>

        {/* BACK TO LOGIN */}
        <div className="text-center mt-7">
          <Link
            to="/login"
            className="text-[#89672f] text-sm font-semibold hover:underline"
          >
            ← Back to Login
          </Link>
        </div>

        {/* FOOTER */}
        <p className="text-center text-[#aaa398] text-[10px] tracking-wide mt-9">
          © 2026 Cosmetopia. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;
