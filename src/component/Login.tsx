import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import API from "../api/axios";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/userSlice";

interface LoginResponse {
  token: string;
  role: string;
  id: string;
  name: string;
  email: string;
}

interface ApiResponse {
  result: LoginResponse;
}

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // LOGIN FUNCTION
  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post<ApiResponse>("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      const data = response.data.result;

      console.log("Login Response Data:", data);

      if (!data?.role || !data?.id) {
        setError("Invalid login response");
        return;
      }

      const role = data.role.toLowerCase();

      if (role !== "admin" && role !== "user") {
        setError("Invalid user role");
        return;
      }

      // REDUX STORE
      dispatch(
        setUser({
          id: data.id,
          name: data.name,
          email: data.email,
          role,
        })
      );

      // SAVE LOGIN DATA
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.id);
      localStorage.setItem("userName", data.name);
      localStorage.setItem("userEmail", data.email);

      // ROLE BASED NAVIGATION
      if (role === "admin") {
        navigate("/Dashboard", { replace: true });
      } else {
        navigate("/user", { replace: true });
      }

    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        console.error("Login Status:", err.response?.status);
        console.error("Login Error:", err.response?.data);

        const status = err.response?.status;

        if (status === 401) {
          setError("Invalid email or password");
        } else if (status === 400) {
          setError("Please enter valid login details");
        } else if (!err.response) {
          setError("Cannot connect to backend server");
        } else {
          setError(
            err.response?.data?.message || "Unable to login"
          );
        }
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3.5 bg-[#faf8f2] border border-[#e5ddcb] rounded-xl text-sm text-[#292319] outline-none transition focus:border-[#98753e] focus:ring-2 focus:ring-[#98753e]/10 placeholder:text-[#aaa398] disabled:bg-gray-100";

  return (
    <div className="min-h-screen w-full bg-[#f8f3e9] flex items-center justify-center px-4 py-10">

      {/* LOGIN CARD */}
      <div className="w-full max-w-md bg-[#fffdf8] border border-[#e9e1d1] rounded-2xl shadow-[0_10px_40px_rgba(75,55,25,0.08)] p-7 sm:p-10">

        {/* LOGO */}
        <div className="text-center mb-9">

          <Link to="/">
            <h1 className="text-4xl font-serif italic text-[#89672f]">
              Cosmetopia
            </h1>
          </Link>

          <p className="text-[#8a8173] text-sm mt-3">
            Welcome back to your beauty space.
          </p>

          <div className="w-14 h-[2px] bg-[#98753e] mx-auto mt-5" />

        </div>

        {/* TITLE */}
        <div className="text-center mb-7">

          <p className="text-[10px] tracking-[0.3em] uppercase text-[#98753e] mb-2">
            Welcome Back
          </p>

          <h2 className="text-3xl font-serif text-[#292319]">
            Login
          </h2>

          <p className="text-xs text-[#999080] mt-3">
            Sign in to continue your beauty journey.
          </p>

        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="text-red-600 bg-red-50 border border-red-200 rounded-lg text-center text-sm p-3 mb-5">
            {error}
          </div>
        )}

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin} className="space-y-5">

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
              autoComplete="email"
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              autoComplete="current-password"
              className={inputClass}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 mt-3 bg-[#89672f] text-white text-sm font-semibold tracking-wider rounded-full hover:bg-[#705124] active:scale-[0.98] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "LOGGING IN..." : "LOGIN TO YOUR ACCOUNT"}
          </button>

        </form>

        {/* FORGOT PASSWORD */}
        <div className="text-center mt-4">

          <Link
            to="/forgot-password"
            className="text-[#89672f] text-sm font-medium hover:underline transition"
          >
            Forgot password?
          </Link>

        </div>

        {/* REGISTER LINK */}
        <div className="text-center mt-7">

          <p className="text-[#8a8173] text-xs sm:text-sm">
            Don't have an account?{" "}

            <Link
              to="/Register"
              className="text-[#89672f] font-semibold hover:underline"
            >
              Create Account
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

export default Login;