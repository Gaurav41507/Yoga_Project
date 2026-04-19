import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiLogIn,
} from "react-icons/fi";
import Logo from "../../assets/image.jpg";
import { useLoginAdmin } from "../../Services/AdminapiHook";

export default function Login() {
  const navigate = useNavigate();
  const { mutate: loginAdmin, isPending, isError, error } =
    useLoginAdmin();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  /* ---------------- HANDLERS ---------------- */

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) return;

    loginAdmin(
      {
        email: form.email,
        password: form.password,
      },
      {
        onSuccess: () => {
          localStorage.setItem("loggedIn", "true");
          navigate("/", { replace: true });
        },
      }
    );
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT PANEL */}
        <div className="hidden lg:flex flex-col justify-between rounded-2xl p-8 text-white bg-black">
          <div>
            <img src={Logo} alt="Saamskriti" className="w-14 mb-6" />

            <h2 className="text-2xl font-semibold mb-2">
              Clinic operations,
              <br />
              simplified.
            </h2>

            <p className="text-sm text-white/70 mb-6">
              Manage appointments, patients, services and payments
              in one secure admin panel.
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                Secure admin-only access
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                Centralized clinic management
              </li>
            </ul>
          </div>

          <div className="text-xs text-white/60">
            System status:{" "}
            <span className="text-emerald-400">Operational</span>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h3 className="text-xl font-semibold mb-1">Admin Login</h3>
          <p className="text-sm text-gray-500 mb-6">
            Login using your admin credentials
          </p>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* EMAIL */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">
                Email
              </label>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200">
                <FiMail className="text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin email"
                  className="w-full bg-transparent outline-none text-sm"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs text-gray-500">
                  Password
                </label>

                {/* FORGOT PASSWORD LINK */}
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-xs text-emerald-600 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200">
                <FiLock className="text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="admin password"
                  className="w-full bg-transparent outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <FiEyeOff className="text-gray-400" />
                  ) : (
                    <FiEye className="text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {isError && (
              <p className="text-xs text-red-600">
                {error?.response?.data?.message ||
                  "Invalid email or password"}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full mt-2 flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-full hover:bg-emerald-700 transition disabled:opacity-60"
            >
              <FiLogIn />
              {isPending ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-xs text-gray-400 mt-6">
            Authorized admins only. All activities are monitored.
          </p>
        </div>
      </div>
    </div>
  );
}
