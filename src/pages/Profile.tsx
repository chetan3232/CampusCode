import React from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Card, ProjectCard } from "../components/Card";
import { Button } from "../components/Button";

export default function Profile() {
  // Student mock profile details
  const profile = {
    name: "Chetan Patel",
    email: "gamerchetan323@gmail.com",
    role: "Student",
    enrollmentNo: "190010116001",
    branch: "Computer Engineering",
    semester: "Semester 5",
    bio: "Passionate full-stack developer focusing on web application architectures, React ecosystems, and database designs.",
    skills: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/chetan3232",
    linkedinUrl: "https://linkedin.com/in/chetan-patel",
    portfolioUrl: "https://chetanpatel.dev"
  };

  const userProjects = [
    {
      id: "proj-1",
      title: "AI-Driven Traffic Management System",
      description: "Smart traffic light optimization using computer vision and real-time edge processing.",
      category: "Computer Vision",
      branch: "Computer Engineering",
      technologies: ["React", "Python", "OpenCV"],
      author: "Chetan Patel",
      downloads: 48,
      views: 310,
      rating: 4.5
    }
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        {/* Profile Card Summary */}
        <Card className="p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="h-24 w-24 rounded-full bg-primary-100 dark:bg-primary-950 flex items-center justify-center font-bold text-4xl text-primary-700 dark:text-primary-400 shrink-0">
            {profile.name.charAt(0)}
          </div>
          <div className="flex-1 text-center sm:text-left overflow-hidden">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{profile.name}</h2>
            <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mt-1">{profile.branch} • {profile.semester}</p>
            <p className="text-xs text-slate-400 mt-1">Enrollment: {profile.enrollmentNo}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-3.5 leading-relaxed max-w-xl">{profile.bio}</p>
          </div>
          <Button variant="outline" className="font-bold text-xs shrink-0 self-center sm:self-start">
            Edit Profile
          </Button>
        </Card>

        {/* Details: Skills & Links Left, Projects Right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="flex flex-col gap-6">
            {/* Contact & Links */}
            <Card className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Contact & Links</h3>
              <div className="flex flex-col gap-2.5 text-sm font-semibold">
                <p className="text-xs text-slate-400 font-semibold mb-1">EMAIL</p>
                <p className="text-slate-800 dark:text-slate-200 break-all">{profile.email}</p>
                
                <p className="text-xs text-slate-400 font-semibold mt-3 mb-1 font-sans">EXTERNAL PROFILES</p>
                {profile.githubUrl && (
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">
                    GitHub Profile ↗
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">
                    LinkedIn Profile ↗
                  </a>
                )}
                {profile.portfolioUrl && (
                  <a href={profile.portfolioUrl} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">
                    Personal Portfolio ↗
                  </a>
                )}
              </div>
            </Card>

            {/* Skills */}
            <Card className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Core Skills</h3>
              <div className="flex flex-wrap gap-1.5">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-md border border-slate-200/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          {/* User Projects list */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Uploaded Projects ({userProjects.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userProjects.map((proj) => (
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
                  rating={proj.rating}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
