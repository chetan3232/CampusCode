import React, { useState } from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Card, ProjectCard } from "../components/Card";
import { SearchInput } from "../components/Input";
import { Button } from "../components/Button";

import { useNavigate } from "react-router-dom";

export default function Explore() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [selectedSem, setSelectedSem] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const branches = ["All", "Computer Engineering", "Information Technology", "Electronics"];
  const semesters = ["All", "3", "5", "7", "8"];
  const categories = ["All", "Web Development", "Computer Vision", "Internet of Things", "Blockchain"];

  // Mock projects data
  const allProjects = [
    {
      id: "proj-1",
      title: "AI-Driven Traffic Management System",
      description: "Smart traffic light optimization using computer vision and real-time edge processing.",
      category: "Computer Vision",
      branch: "Computer Engineering",
      semester: "7",
      technologies: ["React", "Python", "OpenCV"],
      author: "Rahul Mehta",
      downloads: 48,
      views: 310,
      rating: 4.5
    },
    {
      id: "proj-2",
      title: "AgriBot: Soil Nutrient Analysis IoT",
      description: "IoT based hardware sensor system to measure pH, NPK levels and suggest suitable crops.",
      category: "Internet of Things",
      branch: "Computer Engineering",
      semester: "5",
      technologies: ["Node.js", "C++", "Arduino"],
      author: "Priya Sharma",
      downloads: 0,
      views: 12,
      rating: 0
    },
    {
      id: "proj-3",
      title: "SecureDoc: Blockchain Certification",
      description: "Decentralized application for verified certificates using Ethereum network and IPFS.",
      category: "Blockchain",
      branch: "Information Technology",
      semester: "8",
      technologies: ["Solidity", "React", "IPFS"],
      author: "Amit Patel",
      downloads: 104,
      views: 520,
      rating: 4.8
    },
    {
      id: "proj-4",
      title: "Smart Attendance using Face Recognition",
      description: "Automated attendance marking using facial signature hashing and SQLite logs.",
      category: "Computer Vision",
      branch: "Computer Engineering",
      semester: "5",
      technologies: ["Python", "FastAPI", "TensorFlow"],
      author: "Sneha G.",
      downloads: 32,
      views: 180,
      rating: 4.2
    }
  ];

  // Filters logic
  const filteredProjects = allProjects.filter((proj) => {
    const matchesSearch =
      proj.title.toLowerCase().includes(search.toLowerCase()) ||
      proj.description.toLowerCase().includes(search.toLowerCase()) ||
      proj.author.toLowerCase().includes(search.toLowerCase());

    const matchesBranch = selectedBranch === "All" || proj.branch === selectedBranch;
    const matchesSem = selectedSem === "All" || proj.semester === selectedSem;
    const matchesCat = selectedCategory === "All" || proj.category === selectedCategory;

    return matchesSearch && matchesBranch && matchesSem && matchesCat;
  });

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Explore Project Repository</h2>
          <p className="text-sm text-slate-500 mt-1">Discover, study, and clone verified student projects across college departments.</p>
        </div>

        {/* Top Search Bar */}
        <section className="w-full">
          <SearchInput
            placeholder="Search by title, description, keywords, or student name..."
            onSearch={(val) => setSearch(val)}
          />
        </section>

        {/* Layout: Filters Left, Grid Right */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Left Filter Panel */}
          <Card className="flex flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Filters</h3>
              <button
                onClick={() => {
                  setSelectedBranch("All");
                  setSelectedSem("All");
                  setSelectedCategory("All");
                }}
                className="text-xs text-primary-600 font-semibold hover:underline"
              >
                Clear all
              </button>
            </div>

            {/* Branch Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Branch</label>
              <div className="flex flex-col gap-1 text-sm font-medium">
                {branches.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBranch(b)}
                    className={`text-left px-2.5 py-1.5 rounded-md transition-colors ${
                      selectedBranch === b
                        ? "bg-slate-100 dark:bg-slate-800 text-primary-600 dark:text-primary-400 font-semibold"
                        : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Category</label>
              <div className="flex flex-col gap-1 text-sm font-medium">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCategory(c)}
                    className={`text-left px-2.5 py-1.5 rounded-md transition-colors ${
                      selectedCategory === c
                        ? "bg-slate-100 dark:bg-slate-800 text-primary-600 dark:text-primary-400 font-semibold"
                        : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Semester Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Semester</label>
              <div className="flex flex-wrap gap-1.5">
                {semesters.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSem(s)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md border transition-all ${
                      selectedSem === s
                        ? "bg-primary-600 border-primary-600 text-white"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {s === "All" ? "All" : `Sem ${s}`}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Right Cards Grid */}
          <div className="lg:col-span-3">
            {filteredProjects.length === 0 ? (
              <Card className="py-16 text-center flex flex-col items-center gap-4">
                <span className="text-4xl">🔍</span>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">No results matching your query</h4>
                  <p className="text-sm text-slate-400 mt-1">Try clearing filters or search terms to broaden your search.</p>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProjects.map((proj) => (
                  <ProjectCard
                    key={proj.id}
                    id={proj.id}
                    title={proj.title}
                    description={proj.description}
                    category={proj.category}
                    branch={proj.branch}
                    technologies={proj.technologies}
                    author={proj.author}
                    downloadsCount={proj.downloads}
                    viewsCount={proj.views}
                    rating={proj.rating > 0 ? proj.rating : undefined}
                    onClick={() => navigate(`/projects/${proj.id}`)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
