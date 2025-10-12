import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import axiosInstance, { serverUrl } from "../api/axios";

function SignUp() {
  const primaryColor = "#ff4d2d";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSignUp = async () => {
    setLoading(true);
    try {
      const result = await axiosInstance.post(
        "/auth/signup",
        { fullName, email, password, mobile, role },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data))
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error.response?.data || error.message);
      setLoading(false);
    }
  };

  const handleGoogleSignUp = () => {
    // Redirect user to backend Google OAuth
    window.location.href = `${serverUrl}/auth/google`;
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
          Create your account to get started with delicious food deliveries
        </p>

        {/* Full Name */}
        <div className="mb-3">
          <label className="block text-gray-700 font-medium text-sm mb-1">
            Full Name
          </label>
          <input
            type="text"
            className="w-full border rounded-md px-3 py-1.5 focus:outline-none text-sm"
            placeholder="Enter your full name"
            style={{ border: `1px solid ${borderColor}` }}
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
            required
          />
        </div>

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

        {/* Mobile */}
        <div className="mb-3">
          <label className="block text-gray-700 font-medium text-sm mb-1">
            Mobile
          </label>
          <input
            type="tel"
            className="w-full border rounded-md px-3 py-1.5 focus:outline-none text-sm"
            placeholder="Enter your mobile number"
            style={{ border: `1px solid ${borderColor}` }}
            onChange={(e) => setMobile(e.target.value)}
            value={mobile}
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
              className="w-full border rounded-md px-3 py-1.5 focus:outline-none pr-9 text-sm"
              placeholder="Enter your password"
              style={{ border: `1px solid ${borderColor}` }}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-[9px] text-gray-500"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>
        </div>

        {/* Role */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium text-sm mb-1">
            Role
          </label>
          <div className="flex gap-2">
            {["user", "owner", "deliveryBoy"].map((r) => (
              <button
                key={r}
                type="button"
                className="flex-1 border rounded-md px-3 py-1.5 text-center text-sm font-medium transition-colors"
                onClick={() => setRole(r)}
                style={
                  role === r
                    ? { backgroundColor: primaryColor, color: "white" }
                    : {
                        border: `1px solid ${primaryColor}`,
                        color: primaryColor,
                      }
                }
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          className="w-full font-semibold py-2 rounded-md transition duration-200 text-white text-sm"
          style={{ backgroundColor: primaryColor }}
          onClick={handleSignUp}
          disabled={loading}
        >
          {loading ? <ClipLoader size={20} color="white" /> : "Sign Up"}
        </button>
        {err && <p className="text-red-500 text-center my-[10px]">*{err}</p>}

        {/* Google Sign Up */}
        <button
          className="w-full mt-3 flex items-center justify-center gap-2 border rounded-md px-3 py-1.5 text-sm transition duration-200 border-gray-300 hover:bg-gray-50"
          onClick={handleGoogleSignUp}
        >
          <FcGoogle size={18} />
          <span>Sign Up with Google</span>
        </button>

        {/* Redirect to Sign In */}
        <p
          className="text-center mt-4 text-sm cursor-pointer"
          onClick={() => navigate("/signin")}
        >
          Already have an account?{" "}
          <span style={{ color: primaryColor }}>Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
