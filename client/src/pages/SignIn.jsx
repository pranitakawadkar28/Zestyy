import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router";
import axiosInstance from "../api/axios";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function SignIn() {
  const primaryColor = "#ff4d2d";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()

  const handleSignIn = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.post(
        "/auth/signin",
        { email, password },
        { withCredentials: true }
      );
      dispatch(setUserData(res.data));
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error.response?.data || error.message);
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    // Redirect to backend Google OAuth route
    window.location.href = "http://localhost:8000/api/auth/google";
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-2"
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="bg-white rounded-lg shadow-md w-full max-w-sm p-6 border"
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1 className="text-2xl font-bold mb-1" style={{ color: primaryColor }}>
          ZESTY
        </h1>
        <p className="text-gray-600 mb-5 text-sm">
          Sign in to continue with delicious food deliveries
        </p>

        {/* Email */}
        <div className="mb-3">
          <label className="block text-gray-700 font-medium text-sm mb-1">
            Email
          </label>
          <input
            type="email"
            className="w-full border rounded-md px-3 py-1.5 focus:outline-none text-sm"
            placeholder="Enter your email"
            style={{ border: `1px solid ${borderColor}` }}
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="block text-gray-700 font-medium text-sm mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full border rounded-md px-3 py-1.5 focus:outline-none pr-10 text-sm"
              placeholder="Enter your password"
              style={{ border: `1px solid ${borderColor}` }}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
            <button
              className="absolute right-3 top-[9px] text-gray-500"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>
        </div>

        <div
          className="text-right mb-4 cursor-pointer text-[#ff4d2d] font-medium"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password
        </div>

        {/* Sign In Button */}
        <button
          className={`w-full font-semibold py-2 rounded-md transition duration-200 text-white text-sm`}
          style={{ backgroundColor: primaryColor }}
          onClick={handleSignIn}
          disabled={loading}
        >
          {loading ? <ClipLoader size={20} color="white" /> : "Sign In"}
        </button>
        {err && <p className="text-red-500 text-center my-[10px]">*{err}</p>}

        {/* Google Sign In */}
        <button
          className="w-full mt-3 flex items-center justify-center gap-2 border rounded-md px-3 py-1.5 text-sm transition duration-200 border-gray-300 hover:bg-gray-50"
          onClick={handleGoogleSignIn}
        >
          <FcGoogle size={18} />
          <span>Sign In with Google</span>
        </button>

        {/* Sign Up Redirect */}
        <p
          className="text-center mt-5 text-sm cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Don’t have an account?{" "}
          <span className="text-[#ff4d2d] font-medium">Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
