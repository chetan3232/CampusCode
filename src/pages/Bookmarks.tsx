import React from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ProjectCard } from "../components/Card";
import { useNavigate } from "react-router-dom";

export default function Bookmarks() {
  const navigate = useNavigate();
  // Mock saved bookmarks
  const bookmarkedProjects = [
    {
      id: "proj-3",
      title: "SecureDoc: Blockchain Certification",
      description: "Decentralized application for verified educational certificates using Ethereum network and IPFS.",
      category: "Blockchain",
      branch: "Information Technology",
      technologies: ["Solidity", "React", "IPFS"],
      author: "Amit Patel",
      downloads: 104,
      views: 520,
      rating: 4.8
    }
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Bookmarked Projects</h2>
          <p className="text-sm text-slate-500 mt-1">Access your saved references and projects for study and collaboration.</p>
        </div>

        {bookmarkedProjects.length === 0 ? (
          <div className="text-center py-16 flex flex-col items-center gap-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-card">
            <span className="text-4xl">★</span>
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">No bookmarked projects</h4>
              <p className="text-sm text-slate-400 mt-1">Explore the repository and bookmark projects to save them here.</p>
            </div>
            <button
              onClick={() => navigate("/explore")}
              className="px-4 py-2 bg-primary-600 text-white font-semibold rounded-button text-sm cursor-pointer"
            >
              Explore Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedProjects.map((proj) => (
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
                onClick={() => navigate(`/projects/${proj.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
