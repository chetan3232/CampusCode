import React, { useState } from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Card, StatisticCard } from "../components/Card";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function FacultyDashboard() {
  const navigate = useNavigate();

  // Mock stats
  const stats = {
    pending: 3,
    approved: 28,
    rejected: 4,
    avgRating: 4.2
  };

  // Mock pending project reviews
  const [pendingProjects, setPendingProjects] = useState([
    {
      id: "proj-2",
      title: "AgriBot: Soil Nutrient Analysis IoT",
      student: "Priya Sharma",
      branch: "Computer Engineering",
      semester: "Sem 5",
      date: "2026-06-30"
    },
    {
      id: "proj-4",
      title: "Smart Attendance using Face Recognition",
      student: "Sneha G.",
      branch: "Computer Engineering",
      semester: "Sem 5",
      date: "2026-06-29"
    }
  ]);

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Faculty Dashboard</h2>
          <p className="text-sm text-slate-500 mt-1">Review student project submissions and coordinate department evaluations.</p>
        </div>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatisticCard
            title="Pending Reviews"
            value={stats.pending}
            subtext="Needs evaluation"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatisticCard
            title="Approved Submissions"
            value={stats.approved}
            subtext="Verified in database"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatisticCard
            title="Rejected Submissions"
            value={stats.rejected}
            subtext="Needs correction"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatisticCard
            title="Average Rating"
            value={stats.avgRating}
            subtext="Graded quality"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.248.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.178 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118l-3.97-2.883c-.772-.562-.373-1.81.588-1.81h4.907a1 1 0 00.95-.69l1.519-4.674z" />
              </svg>
            }
          />
        </section>

        {/* Pending Submissions Table */}
        <Card className="p-0 overflow-hidden">
          <div className="px-6 py-4.5 border-b border-slate-100 dark:border-slate-850">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Submissions Awaiting Review</h3>
          </div>
          {pendingProjects.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              ✓ All submissions reviewed and updated.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Project Title</th>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Semester</th>
                    <th className="px-6 py-4">Submission Date</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                  {pendingProjects.map((proj) => (
                    <tr key={proj.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/10">
                      <td className="px-6 py-4.5 font-bold text-slate-900 dark:text-white">{proj.title}</td>
                      <td className="px-6 py-4.5 text-slate-600 dark:text-slate-300">{proj.student}</td>
                      <td className="px-6 py-4.5 text-slate-600 dark:text-slate-300">{proj.branch}</td>
                      <td className="px-6 py-4.5 text-slate-500 text-xs">{proj.semester}</td>
                      <td className="px-6 py-4.5 text-slate-500 text-xs">{proj.date}</td>
                      <td className="px-6 py-4.5 text-right">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => navigate(`/faculty/reviews/${proj.id}`)}
                          className="font-bold text-xs"
                        >
                          Review Project
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
