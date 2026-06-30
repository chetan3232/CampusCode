import React from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Card, StatisticCard } from "../components/Card";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

export default function AdminDashboard() {
  const usersCount = {
    students: 1024,
    faculty: 42,
    projects: 512,
    online: 14
  };

  const recentLogs = [
    {
      id: "l1",
      user: "System Daemon",
      action: "Database Backup Completed",
      ip: "127.0.0.1",
      time: "2 hours ago"
    },
    {
      id: "l2",
      user: "Dr. Sanjay Mehta",
      action: "Project 'AI-Traffic' Status updated to APPROVED",
      ip: "192.168.1.15",
      time: "3 hours ago"
    },
    {
      id: "l3",
      user: "Priya Sharma",
      action: "Uploaded new source code ZIP file for 'AgriBot'",
      ip: "10.0.0.104",
      time: "5 hours ago"
    }
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Admin System Panel</h2>
          <p className="text-sm text-slate-500 mt-1">Monitor platform metrics, manage registered users, and audit system logs.</p>
        </div>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatisticCard
            title="Registered Students"
            value={usersCount.students}
            subtext="Active learners"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            }
          />
          <StatisticCard
            title="Registered Faculty"
            value={usersCount.faculty}
            subtext="Verified guides"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            }
          />
          <StatisticCard
            title="Total Projects"
            value={usersCount.projects}
            subtext="Preserved submissions"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
          />
          <StatisticCard
            title="Platform Health"
            value="99.9%"
            subtext="Services Operational"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 00-2 2z" />
              </svg>
            }
          />
        </section>

        {/* Audit Logs & Online users */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Audit Logs */}
          <Card className="lg:col-span-2 p-0 overflow-hidden">
            <div className="px-6 py-4.5 border-b border-slate-100 dark:border-slate-850">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent System Audit Logs</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="px-6 py-3.5">User</th>
                    <th className="px-6 py-3.5">Action Logged</th>
                    <th className="px-6 py-3.5">IP Address</th>
                    <th className="px-6 py-3.5">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                  {recentLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/10">
                      <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{log.user}</td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{log.action}</td>
                      <td className="px-6 py-4 text-slate-500 font-mono">{log.ip}</td>
                      <td className="px-6 py-4 text-slate-400">{log.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Quick Metrics */}
          <div className="flex flex-col gap-6">
            <Card className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Storage Usage</h3>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span className="text-slate-500">Local uploads/ directory:</span>
                  <span>42.8 GB / 100 GB</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-primary-600 h-full w-[42.8%]" />
                </div>
              </div>
            </Card>

            <Card className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Quick Actions</h3>
              <div className="flex flex-col gap-2">
                <Button variant="outline" className="w-full justify-start font-bold text-xs">
                  Generate NAAC Report
                </Button>
                <Button variant="outline" className="w-full justify-start font-bold text-xs">
                  Backup Database
                </Button>
                <Button variant="outline" className="w-full justify-start font-bold text-xs">
                  Configure Settings
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
