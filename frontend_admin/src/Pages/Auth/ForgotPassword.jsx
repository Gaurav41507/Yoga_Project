import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPhone, FiLock, FiEye, FiEyeOff, FiShield } from "react-icons/fi";
import Logo from "../../assets/image.jpg";
import {
  useSendForgotOtp,
  useVerifyForgotOtp,
  useResetPassword,
} from "../../Services/AdminapiHook";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [success, setSuccess] = useState(false);

  const { mutate: sendOtp, isPending: sendingOtp } = useSendForgotOtp();
  const { mutate: verifyOtp, isPending: verifyingOtp } =
    useVerifyForgotOtp();
  const { mutate: resetPwd, isPending: resettingPwd } =
    useResetPassword();

  /* ---------------- HANDLERS ---------------- */

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phone) return;

    sendOtp(
      { phone },
      {
        onSuccess: () => setStep("otp"),
      }
    );
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!otp) return;

    verifyOtp(
      { phone, otp },
      {
        onSuccess: () => setStep("password"),
      }
    );
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!password || password !== confirm) return;

    resetPwd(
      { phone, password },
      {
        onSuccess: () => {
          setSuccess(true);
          setTimeout(() => navigate("/login"), 1500);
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
            <h2 className="text-2xl font-semibold mb-2">Account recovery</h2>
            <p className="text-sm text-white/70 mb-6">
              Secure verification to regain admin access.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">

          {/* PHONE */}
          {step === "phone" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <h3 className="text-xl font-semibold">Forgot password</h3>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-50 border">
                <FiPhone />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-transparent outline-none"
                />
              </div>

              <button className="w-full bg-emerald-600 text-white py-2.5 rounded-full">
                {sendingOtp ? "Sending..." : "Send OTP"}
              </button>
            </form>
          )}

          {/* OTP */}
          {step === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <h3 className="text-xl font-semibold">Verify OTP</h3>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-50 border">
                <FiLock />
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="w-full bg-transparent outline-none"
                />
              </div>

              <button className="w-full bg-emerald-600 text-white py-2.5 rounded-full">
                {verifyingOtp ? "Verifying..." : "Verify OTP"}
              </button>
            </form>
          )}

          {/* PASSWORD */}
          {step === "password" && (
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <h3 className="text-xl font-semibold">Create new password</h3>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-50 border">
                <FiLock />
                <input
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="New password"
                  className="w-full bg-transparent outline-none"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 border">
                <FiLock />
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Confirm password"
                  className="w-full bg-transparent outline-none"
                />
              </div>

              {success && (
                <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg">
                  Password updated successfully.
                </div>
              )}

              <button className="w-full bg-emerald-600 text-white py-2.5 rounded-full">
                {resettingPwd ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
