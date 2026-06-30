import React, { useState } from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Card } from "../components/Card";
import { Input, Switch } from "../components/Input";
import { Button } from "../components/Button";
import { Alert } from "../components/Alert";

export default function Settings() {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // States
  const [name, setName] = useState("Chetan Patel");
  const [bio, setBio] = useState("Passionate full-stack developer focusing on web application architectures.");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess("Profile settings saved successfully!");
    }, 1000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (!currentPassword || !newPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h2>
          <p className="text-sm text-slate-500 mt-1">Configure profile details, security preferences, and dashboard settings.</p>
        </div>

        {success && <Alert type="success" message={success} className="mb-2" onClose={() => setSuccess("")} />}
        {error && <Alert type="error" message={error} className="mb-2" onClose={() => setError("")} />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile details settings */}
          <Card className="p-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Edit Profile</h3>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <Input
                id="set-name"
                type="text"
                label="Display Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className="flex flex-col gap-1.5 w-full">
                <label htmlFor="set-bio" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Bio Summary
                </label>
                <textarea
                  id="set-bio"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus-ring rounded-input px-3.5 py-2.5 transition-all outline-hidden min-h-[90px]"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
              <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>
                Save Profile
              </Button>
            </form>
          </Card>

          {/* Security details settings */}
          <Card className="p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Security Settings</h3>
              <form onSubmit={handleChangePassword} className="space-y-4">
                <Input
                  id="set-cur-pass"
                  type="password"
                  label="Current Password"
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <Input
                  id="set-new-pass"
                  type="password"
                  label="New Password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Button type="submit" variant="outline" className="w-full text-slate-800 dark:text-slate-100" isLoading={isLoading}>
                  Change Password
                </Button>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
