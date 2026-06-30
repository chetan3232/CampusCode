import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input, Select } from "../components/Input";
import { Button } from "../components/Button";
import { Alert } from "../components/Alert";

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [branch, setBranch] = useState("Computer Engineering");
  const [semester, setSemester] = useState("5");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const branches = [
    { value: "Computer Engineering", label: "Computer Engineering" },
    { value: "Information Technology", label: "Information Technology" },
    { value: "Electronics & Communication", label: "Electronics & Communication" },
    { value: "Mechanical Engineering", label: "Mechanical Engineering" },
    { value: "Civil Engineering", label: "Civil Engineering" }
  ];

  const semesters = [
    { value: "1", label: "Semester 1" },
    { value: "2", label: "Semester 2" },
    { value: "3", label: "Semester 3" },
    { value: "4", label: "Semester 4" },
    { value: "5", label: "Semester 5" },
    { value: "6", label: "Semester 6" },
    { value: "7", label: "Semester 7" },
    { value: "8", label: "Semester 8" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!fullName || !email || !password || !enrollmentNo) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(true);
      // Route to verify OTP email screen
      navigate("/verify-email", { state: { email } });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Link to="/" className="text-3xl font-extrabold text-primary-600 dark:text-primary-500 tracking-tight flex items-center gap-1.5 mb-6">
          <span className="font-mono text-2xl">&lt;/&gt;</span> CampusCode
        </Link>
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
          Create student account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300">
            Sign in here
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 border border-slate-200/60 dark:border-slate-800/80 shadow-md sm:rounded-card sm:px-10">
          {error && <Alert type="error" message={error} className="mb-5" onClose={() => setError("")} />}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="fullName"
              type="text"
              label="Full Name *"
              placeholder="Chetan Patel"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <Input
              id="email"
              type="email"
              label="College Email Address *"
              placeholder="chetan.ce@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              id="enrollmentNo"
              type="text"
              label="Enrollment Number *"
              placeholder="190010116001"
              value={enrollmentNo}
              onChange={(e) => setEnrollmentNo(e.target.value)}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Select
                id="branch"
                label="Branch"
                options={branches}
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              />

              <Select
                id="semester"
                label="Semester"
                options={semesters}
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
              />
            </div>

            <Input
              id="password"
              type="password"
              label="Password *"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="primary" className="w-full py-3 mt-2" isLoading={isLoading}>
              Register Account
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
