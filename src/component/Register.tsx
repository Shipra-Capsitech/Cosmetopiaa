
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../api/axios";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/register", {
        Name: name.trim(),
        Email: email.trim().toLowerCase(),
        Password: password,
      });

      alert(response.data?.message || "Registration successful!");

      setName("");
      setEmail("");
      setPassword("");

      navigate("/login");

    } catch (err) {
      console.log("Registration Error:", err);

      if (axios.isAxiosError(err)) {
        const backendMessage =
          err.response?.data?.message ||
          err.response?.data?.title ||
          err.response?.data?.detail;

        if (err.response?.status === 400) {
          setError(
            backendMessage ||
            "Invalid registration details or email already exists."
          );
        } else if (err.response?.status === 409) {
          setError("This email is already registered.");
        } else if (err.response?.status === 500) {
          setError("Server error. Please try again later.");
        } else if (!err.response) {
          setError("Cannot connect to server. Check your backend.");
        } else {
          setError(backendMessage || "Registration failed.");
        }
      } else {
        setError("Something went wrong. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3.5 bg-[#faf8f2] border border-[#e5ddcb] rounded-xl text-sm text-[#292319] outline-none transition focus:border-[#98753e] focus:ring-2 focus:ring-[#98753e]/10 placeholder:text-[#aaa398] disabled:bg-gray-100";

  return (
    <div className="min-h-screen w-full bg-[#f8f3e9] flex items-center justify-center px-4 py-10">

      {/* REGISTER CARD */}
      <div className="w-full max-w-md bg-[#fffdf8] border border-[#e9e1d1] rounded-2xl shadow-[0_10px_40px_rgba(75,55,25,0.08)] p-7 sm:p-10">

        {/* LOGO */}
        <div className="text-center mb-9">

          <Link to="/">
            <h1 className="text-4xl font-serif italic text-[#89672f]">
              Cosmetopia
            </h1>
          </Link>

          <p className="text-[#8a8173] text-sm mt-3">
            Your beauty journey begins here.
          </p>

          <div className="w-14 h-[2px] bg-[#98753e] mx-auto mt-5" />

        </div>

        {/* TITLE */}
        <div className="text-center mb-7">

          <p className="text-[10px] tracking-[0.3em] uppercase text-[#98753e] mb-2">
            Welcome to Cosmetopia
          </p>

          <h2 className="text-3xl font-serif text-[#292319]">
            Create Account
          </h2>

          <p className="text-xs text-[#999080] mt-3">
            Join us and discover your beauty essentials.
          </p>

        </div>

        {/* ERROR */}
        {error && (
          <div className="text-red-600 bg-red-50 border border-red-200 rounded-lg text-center text-sm p-3 mb-5 break-words">
            {error}
          </div>
        )}

        {/* REGISTER FORM */}
        <form onSubmit={handleRegister} className="space-y-5">

          {/* NAME */}
          <div>
            <label className="block text-[#51483a] text-xs font-semibold mb-2 tracking-wide">
              FULL NAME
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
              className={inputClass}
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-[#51483a] text-xs font-semibold mb-2 tracking-wide">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className={inputClass}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-[#51483a] text-xs font-semibold mb-2 tracking-wide">
              PASSWORD
            </label>

            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
              disabled={loading}
              className={inputClass}
            />

            <p className="text-[11px] text-[#999080] mt-2">
              Password must contain at least 6 characters.
            </p>
          </div>

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 mt-3 bg-[#89672f] text-white text-sm font-semibold tracking-wider rounded-full hover:bg-[#705124] active:scale-[0.98] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
          </button>

        </form>

        {/* LOGIN LINK */}
        <div className="text-center mt-7">

          <p className="text-[#8a8173] text-xs sm:text-sm">
            Already have an account?{" "}

            <Link
              to="/login"
              className="text-[#89672f] font-semibold hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

        {/* FOOTER */}
        <p className="text-center text-[#aaa398] text-[10px] tracking-wide mt-9">
          © 2026 Cosmetopia. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Register;
