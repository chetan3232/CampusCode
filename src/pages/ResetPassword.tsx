import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Alert } from "../components/Alert";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess("Your password has been successfully reset! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Link to="/" className="text-3xl font-extrabold text-primary-600 dark:text-primary-500 tracking-tight flex items-center gap-1.5 mb-6">
          <span className="font-mono text-2xl">&lt;/&gt;</span> CampusCode
        </Link>
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
          Enter new password
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
          Choose a secure, strong password for your account.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 border border-slate-200/60 dark:border-slate-800/80 shadow-md sm:rounded-card sm:px-10">
          {!token && (
            <Alert type="warning" message="Missing or invalid token. Make sure you opened the link from your email." className="mb-5" />
          )}
          {error && <Alert type="error" message={error} className="mb-5" onClose={() => setError("")} />}
          {success && <Alert type="success" message={success} className="mb-5" onClose={() => setSuccess("")} />}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="password"
              type="password"
              label="New Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={!token}
              required
            />

            <Input
              id="confirmPassword"
              type="password"
              label="Confirm New Password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={!token}
              required
            />

            <Button type="submit" variant="primary" className="w-full py-3" isLoading={isLoading} disabled={!token}>
              Update Password
            </Button>
          </form>

          <div className="mt-6 text-center text-xs font-semibold">
            <Link to="/login" className="text-primary-600 hover:text-primary-500 dark:text-primary-400">
              Return to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
