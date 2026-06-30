import React from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { StatisticCard, Card } from "../components/Card";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // Mock data for recent projects
  const recentProjects = [
    {
      id: "proj-1",
      title: "AI-Driven Traffic Management System",
      description: "Smart traffic light optimization using computer vision and real-time edge processing.",
      category: "Computer Vision",
      status: "APPROVED",
      semester: "Sem 7",
      technologies: ["React", "Python", "OpenCV"],
      author: "Rahul Mehta"
    },
    {
      id: "proj-2",
      title: "AgriBot: Soil Nutrient Analysis IoT",
      description: "IoT based hardware sensor system to measure pH, NPK levels and suggest suitable crops.",
      category: "Internet of Things",
      status: "PENDING",
      semester: "Sem 5",
      technologies: ["Node.js", "C++", "Arduino"],
      author: "Priya Sharma"
    },
    {
      id: "proj-3",
      title: "SecureDoc: Blockchain Certification",
      description: "Decentralized application for verified educational certificates using Ethereum network and IPFS.",
      category: "Blockchain",
      status: "APPROVED",
      semester: "Sem 8",
      technologies: ["Solidity", "React", "Ether.js"],
      author: "Amit Patel"
    }
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        {/* Welcome Section */}
        <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-r from-primary-600 to-indigo-700 p-6 rounded-card text-white shadow-sm">
          <div>
            <h2 className="text-2xl font-bold">Welcome back, Chetan!</h2>
            <p className="text-sm text-primary-100 mt-1">Manage and discover verified college projects all in one place.</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => navigate("/projects/new")}
              className="font-bold text-xs"
            >
              + Submit Project
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/explore")}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold text-xs"
            >
              Explore Repository
            </Button>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatisticCard
            title="Total Submissions"
            value="142"
            change={{ value: "8.2%", isPositive: true }}
            subtext="since last semester"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          />
          <StatisticCard
            title="Approved Projects"
            value="118"
            subtext="Active in repository"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatisticCard
            title="Downloads"
            value="2,481"
            change={{ value: "24.5%", isPositive: true }}
            subtext="monthly downloads"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            }
          />
          <StatisticCard
            title="Saves & Likes"
            value="680"
            subtext="User bookmarks"
            icon={
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            }
          />
        </section>

        {/* Dashboard Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Submissions */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Submissions</h3>
              <button
                onClick={() => navigate("/explore")}
                className="text-xs font-bold text-primary-600 hover:underline cursor-pointer"
              >
                View all projects
              </button>
            </div>
            
            <div className="flex flex-col gap-4">
              {recentProjects.map((proj) => (
                <Card
                  key={proj.id}
                  hoverable
                  onClick={() => navigate(`/projects/${proj.id}`)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold rounded-md">
                        {proj.category}
                      </span>
                      <span className="text-[10px] font-medium text-slate-500">{proj.semester}</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1.5 group-hover:text-primary-600">
                      {proj.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {proj.description}
                    </p>
                    <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                      {proj.technologies.map((tech) => (
                        <span key={tech} className="text-[9px] px-1.5 py-0.5 bg-slate-50 dark:bg-slate-800 border border-slate-200/40 text-slate-500 dark:text-slate-400 rounded-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-end gap-2 shrink-0 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                    <Badge status={proj.status} />
                    <span className="text-[10px] text-slate-400 font-medium">By {proj.author}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions & Recent Activity */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Actions</h3>
              <Card className="flex flex-col gap-3">
                <Button variant="primary" onClick={() => navigate("/projects/new")} className="w-full">
                  Create Project submission
                </Button>
                <Button variant="outline" onClick={() => navigate("/my-projects")} className="w-full">
                  My Projects Dashboard
                </Button>
                <Button variant="secondary" onClick={() => navigate("/explore")} className="w-full">
                  Apply Filters & Search
                </Button>
              </Card>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h3>
              <Card className="flex flex-col gap-4">
                <div className="flex gap-3 text-xs leading-normal">
                  <span className="text-base leading-none">📂</span>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Project "AI-Traffic" Approved</p>
                    <p className="text-slate-400 mt-0.5">Faculty Mehta verified your final submission files.</p>
                  </div>
                </div>
                <div className="flex gap-3 text-xs leading-normal">
                  <span className="text-base leading-none">💬</span>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">New comment on "AgriBot"</p>
                    <p className="text-slate-400 mt-0.5">Amit Patel: "Awesome hardware model, does it support wireless telemetry?"</p>
                  </div>
                </div>
                <div className="flex gap-3 text-xs leading-normal">
                  <span className="text-base leading-none">📥</span>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Downloads milestone</p>
                    <p className="text-slate-400 mt-0.5">Your project "SecureDoc" has hit 100 downloads this week.</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
