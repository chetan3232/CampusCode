import React, { useState } from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { useNavigate } from "react-router-dom";

export default function MyProjects() {
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState("");

  // Mock student projects list
  const [projects, setProjects] = useState([
    {
      id: "proj-1",
      title: "AI-Driven Traffic Management System",
      category: "Computer Vision",
      status: "APPROVED",
      downloads: 48,
      views: 310,
      rating: 4.5,
      updatedAt: "2026-06-28"
    },
    {
      id: "proj-2",
      title: "AgriBot: Soil Nutrient Analysis IoT",
      category: "Internet of Things",
      status: "PENDING",
      downloads: 0,
      views: 12,
      rating: 0,
      updatedAt: "2026-06-30"
    }
  ]);

  const handleDeleteClick = (id: string) => {
    setSelectedProjectId(id);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    setProjects(projects.filter(p => p.id !== selectedProjectId));
    setIsDeleteModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Submissions</h2>
            <p className="text-sm text-slate-500 mt-1">Manage and track your project submissions and their faculty approval status.</p>
          </div>
          <Button onClick={() => navigate("/projects/new")} variant="primary" className="font-bold text-xs">
            + New Project
          </Button>
        </div>

        {/* Projects List Card */}
        <Card className="p-0 overflow-hidden">
          {projects.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center gap-4">
              <span className="text-4xl">📂</span>
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">No projects found</h4>
                <p className="text-sm text-slate-400 mt-1">You haven't uploaded any projects yet. Start sharing your work!</p>
              </div>
              <Button onClick={() => navigate("/projects/new")} variant="primary" size="sm">
                Get Started
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Project</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Downloads</th>
                    <th className="px-6 py-4">Views</th>
                    <th className="px-6 py-4">Rating</th>
                    <th className="px-6 py-4">Last Updated</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                  {projects.map((proj) => (
                    <tr key={proj.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/10">
                      <td className="px-6 py-4.5">
                        <div className="font-bold text-slate-900 dark:text-white cursor-pointer hover:text-primary-600" onClick={() => navigate(`/projects/${proj.id}`)}>
                          {proj.title}
                        </div>
                        <span className="text-xs text-slate-400 font-normal">{proj.category}</span>
                      </td>
                      <td className="px-6 py-4.5">
                        <Badge status={proj.status} />
                      </td>
                      <td className="px-6 py-4.5 text-slate-600 dark:text-slate-300">{proj.downloads}</td>
                      <td className="px-6 py-4.5 text-slate-600 dark:text-slate-300">{proj.views}</td>
                      <td className="px-6 py-4.5 font-bold text-yellow-500">
                        {proj.rating > 0 ? `★ ${proj.rating.toFixed(1)}` : "—"}
                      </td>
                      <td className="px-6 py-4.5 text-slate-500 text-xs">{proj.updatedAt}</td>
                      <td className="px-6 py-4.5 text-right space-x-1.5 shrink-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(`/projects/${proj.id}`)}
                          className="px-2"
                        >
                          View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/projects/edit/${proj.id}`)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteClick(proj.id)}
                          className="bg-transparent hover:bg-red-50 text-red-600 border-transparent dark:hover:bg-red-950/20"
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          title="Delete Project"
          primaryActionLabel="Delete Submission"
          primaryActionVariant="danger"
          onPrimaryAction={handleConfirmDelete}
        >
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Are you sure you want to delete this project? This will permanently erase the repository files, description, comments, and reviews. This action cannot be undone.
          </p>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
