import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Card } from "../components/Card";
import { Input, TextArea } from "../components/Input";
import { Button } from "../components/Button";
import { Alert } from "../components/Alert";

export default function ReviewProject() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [rating, setRating] = useState("4");
  const [innovation, setInnovation] = useState("4");
  const [coding, setCoding] = useState("4");
  const [documentation, setDocumentation] = useState("4");
  const [ui, setUi] = useState("4");
  const [remarks, setRemarks] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mock project info
  const projectInfo = {
    id: projectId,
    title: "AgriBot: Soil Nutrient Analysis IoT",
    student: "Priya Sharma",
    branch: "Computer Engineering",
    semester: "Semester 5",
    description: "IoT based hardware sensor system to measure pH, NPK levels and suggest suitable crops.",
    githubUrl: "https://github.com/priya/AgriBot"
  };

  const handleReviewSubmit = (status: "APPROVED" | "REJECTED") => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(`Project evaluation has been submitted! Decided: ${status}`);
      setTimeout(() => {
        navigate("/faculty/dashboard");
      }, 1500);
    }, 1200);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Review Submission</h2>
          <p className="text-sm text-slate-500 mt-1">Reviewing: <span className="font-semibold text-slate-700 dark:text-slate-200">{projectInfo.title}</span></p>
        </div>

        {success && <Alert type="success" message={success} className="mb-2" />}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Project Details Panel */}
          <Card className="md:col-span-1 flex flex-col gap-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Project Information</h3>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Student Author</p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{projectInfo.student}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Department</p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{projectInfo.branch} • {projectInfo.semester}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Summary</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1">{projectInfo.description}</p>
            </div>
            {projectInfo.githubUrl && (
              <a
                href={projectInfo.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-primary-600 hover:underline mt-2"
              >
                Code Repository (GitHub) ↗
              </a>
            )}
          </Card>

          {/* Evaluation Form Panel */}
          <Card className="md:col-span-2 p-6 flex flex-col gap-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Evaluation Matrix (1-5 Scale)</h3>
            
            <div className="space-y-4 text-xs font-semibold">
              <div className="flex items-center justify-between gap-4">
                <label className="text-slate-600 dark:text-slate-300">Overall Rating Score</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  className="w-48 cursor-pointer accent-primary-600"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                />
                <span className="w-12 text-right font-bold text-sm text-primary-600">{rating} / 5</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="text-slate-600 dark:text-slate-300">Innovation Quotient</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  className="w-48 cursor-pointer accent-primary-600"
                  value={innovation}
                  onChange={(e) => setInnovation(e.target.value)}
                />
                <span className="w-12 text-right font-bold text-sm text-primary-600">{innovation} / 5</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="text-slate-600 dark:text-slate-300">Code Quality & Standard</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  className="w-48 cursor-pointer accent-primary-600"
                  value={coding}
                  onChange={(e) => setCoding(e.target.value)}
                />
                <span className="w-12 text-right font-bold text-sm text-primary-600">{coding} / 5</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="text-slate-600 dark:text-slate-300">Documentation Quality</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  className="w-48 cursor-pointer accent-primary-600"
                  value={documentation}
                  onChange={(e) => setDocumentation(e.target.value)}
                />
                <span className="w-12 text-right font-bold text-sm text-primary-600">{documentation} / 5</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="text-slate-600 dark:text-slate-300">User Interface & Design</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  className="w-48 cursor-pointer accent-primary-600"
                  value={ui}
                  onChange={(e) => setUi(e.target.value)}
                />
                <span className="w-12 text-right font-bold text-sm text-primary-600">{ui} / 5</span>
              </div>
            </div>

            <TextArea
              id="rev-remarks"
              label="Evaluation Remarks / Suggestions"
              placeholder="Provide constructive feedback for the student..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />

            <div className="flex gap-3 justify-end border-t border-slate-100 dark:border-slate-800/80 pt-4 mt-2">
              <Button
                variant="danger"
                onClick={() => handleReviewSubmit("REJECTED")}
                isLoading={isLoading}
              >
                Reject Submission
              </Button>
              <Button
                variant="primary"
                onClick={() => handleReviewSubmit("APPROVED")}
                isLoading={isLoading}
              >
                Approve & Publish
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
