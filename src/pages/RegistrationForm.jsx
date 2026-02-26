import axios from "axios";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { UserContext } from "../components/userContext/Userprovider";
import Spinner from "../components/Spinner";
function RegistrationForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
  const { getUser } = useContext(UserContext);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      const data = new FormData();
      data.append("username", formData.username);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("role", formData.role);
      data.append("image", formData.image);

      console.log("Form Submitted", formData);

      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        data,
        { withCredentials: true },
      );
      toast.success(response.data.message);

      setTimeout(() => {
        navigate("/home");
      }, 1500);
      getUser();
      setLoading(false);
    } catch (err) {
      toast.error(err.response?.data?.message);
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800 flex items-center justify-center px-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 -left-28 h-80 w-80 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl" />
        <div className="absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-green-300/15 blur-3xl" />
        <div className="absolute top-16 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-white/15 blur-2xl" />
        <div className="absolute bottom-24 left-16 h-20 w-20 rounded-full bg-white/10 blur-xl" />
      </div>
      <div className="relative w-full max-w-md rounded-[2.25rem] border border-white/35 bg-white/10 p-8 shadow-[0_25px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
        <div className="pointer-events-none absolute -left-10 top-16 h-28 w-28 rounded-full border border-white/25 bg-white/10 shadow-[0_12px_40px_rgba(16,185,129,0.25)] backdrop-blur-md" />
        <div className="pointer-events-none absolute -right-8 bottom-16 h-20 w-20 rounded-full border border-white/25 bg-white/10 shadow-[0_10px_30px_rgba(16,185,129,0.2)] backdrop-blur-md" />

        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 shadow-[0_12px_30px_rgba(16,185,129,0.18)]">
            <svg
              viewBox="0 0 841.9 595.3"
              className="h-6 w-6 text-white [animation:spin_10s_linear_infinite]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g stroke="currentColor" strokeWidth="36">
                <path
                  d="M666.3 296.5c0-57.9-22.5-112.3-63.4-153.2-40.9-40.9-95.3-63.4-153.2-63.4-57.9 0-112.3 22.5-153.2 63.4-40.9 40.9-63.4 95.3-63.4 153.2 0 57.9 22.5 112.3 63.4 153.2 40.9 40.9 95.3 63.4 153.2 63.4 57.9 0 112.3-22.5 153.2-63.4 40.9-40.9 63.4-95.3 63.4-153.2Z"
                  opacity="0.35"
                />
                <path d="M476.1 256.3c-16.2-28-42.7-48.4-73.7-56.6-31-8.2-64.1-3.6-92 12.6-27.9 16.2-48.3 42.7-56.6 73.7-8.2 31-3.6 64.1 12.6 92 16.2 28 42.7 48.4 73.7 56.6 31 8.2 64.1 3.6 92-12.6 27.9-16.2 48.3-42.7 56.6-73.7 8.2-31 3.6-64.1-12.6-92Z" />
                <path
                  d="M632.8 120.6c-20.7 14.9-45.9 23.6-73.2 23.6-27.3 0-52.5-8.7-73.2-23.6"
                  opacity="0.35"
                />
                <path
                  d="M355.5 120.6c-20.7 14.9-45.9 23.6-73.2 23.6-27.3 0-52.5-8.7-73.2-23.6"
                  opacity="0.35"
                />
              </g>
              <circle cx="420.9" cy="296.5" r="45.7" fill="currentColor" />
            </svg>
          </span>
          <h2 className="text-3xl font-semibold tracking-wide text-white text-center">
            Create Account 🎵
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">
              Profile Image
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/70">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="w-full cursor-pointer rounded-2xl border border-white/25 bg-white/10 py-2 pl-10 pr-2 text-sm text-white/80 shadow-[0_14px_40px_rgba(0,0,0,0.25)] file:mr-3 file:rounded-xl file:border-0 file:bg-emerald-400/90 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-emerald-950 hover:file:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-200/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">
              Username
            </label>
            <div className="flex items-center gap-3 border-b border-white/40 focus-within:border-emerald-200">
              <input
                type="text"
                name="username"
                placeholder="Enter username"
                onChange={handleChange}
                required
                className="w-full bg-transparent py-2 text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">
              Email
            </label>
            <div className="flex items-center gap-3 border-b border-white/40 focus-within:border-emerald-200">
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                onChange={handleChange}
                required
                className="w-full bg-transparent py-2 text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">
              Password
            </label>
            <div className="flex items-center gap-3 border-b border-white/40 focus-within:border-emerald-200">
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                onChange={handleChange}
                required
                className="w-full bg-transparent py-2 text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">
              Role
            </label>
            <div className="flex items-center gap-3 border-b border-white/40 focus-within:border-emerald-200">
              <select
                name="role"
                onChange={handleChange}
                className="w-full bg-transparent py-2 text-white focus:outline-none"
              >
                <option value="user" className="text-slate-900">
                  User
                </option>
                <option value="artist" className="text-slate-900">
                  Artist
                </option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-white py-3 font-semibold text-emerald-800 shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition duration-300 hover:bg-white/90 focus:outline-none focus:ring-4 focus:ring-emerald-200/30"
          >
            {loading ? <Spinner /> : "Register"}
          </button>

          <p className="pt-2 text-center text-sm text-white/70">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-emerald-200 underline-offset-4 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
