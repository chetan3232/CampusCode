import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Alert } from "../components/Alert";

export default function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "your-email@college.edu";
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Auto-focus next input
    if (element.value !== "" && element.nextSibling) {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);

      // Focus previous input on backspace
      const target = e.target as HTMLInputElement;
      if (target.previousSibling) {
        (target.previousSibling as HTMLInputElement).focus();
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const otpCode = otp.join("");
    if (otpCode.length < 6) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess("Email verified successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }, 1200);
  };

  const handleResend = () => {
    setError("");
    setSuccess("A new 6-digit verification code has been sent to your email.");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Link to="/" className="text-3xl font-extrabold text-primary-600 dark:text-primary-500 tracking-tight flex items-center gap-1.5 mb-6">
          <span className="font-mono text-2xl">&lt;/&gt;</span> CampusCode
        </Link>
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
          Verify your email
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
          We sent a verification code to <span className="font-semibold text-slate-900 dark:text-white">{email}</span>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 border border-slate-200/60 dark:border-slate-800/80 shadow-md sm:rounded-card sm:px-10">
          {error && <Alert type="error" message={error} className="mb-5" onClose={() => setError("")} />}
          {success && <Alert type="success" message={success} className="mb-5" onClose={() => setSuccess("")} />}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 text-center mb-4">
                Enter 6-Digit OTP Code
              </label>
              <div className="flex justify-between gap-2 max-w-xs mx-auto">
                {otp.map((data, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    className="w-11 h-12 text-center text-lg font-bold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus-ring rounded-lg outline-hidden text-slate-950 dark:text-slate-100"
                    value={data}
                    onChange={(e) => handleChange(e.target, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onFocus={(e) => e.target.select()}
                  />
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full py-3" isLoading={isLoading}>
              Verify Code
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-between text-xs font-semibold">
            <button
              onClick={handleResend}
              className="text-primary-600 hover:text-primary-500 dark:text-primary-400 cursor-pointer"
            >
              Resend verification code
            </button>
            <Link to="/login" className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
