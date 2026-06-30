import React, { useState } from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Input, TextArea, Select } from "../components/Input";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Alert } from "../components/Alert";
import { useNavigate } from "react-router-dom";

export default function NewProjectWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [branch, setBranch] = useState("Computer Engineering");
  const [semester, setSemester] = useState("5");
  const [version, setVersion] = useState("1.0.0");
  const [description, setDescription] = useState("");
  const [abstract, setAbstract] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string }[]>([]);
  const [teamMembers, setTeamMembers] = useState<{ name: string; role: string }[]>([]);

  // Temp member inputs
  const [tempName, setTempName] = useState("");
  const [tempRole, setTempRole] = useState("Developer");

  // Mock list of technologies
  const techOptions = ["React", "TypeScript", "Node.js", "Express", "Python", "Solidity", "TensorFlow", "PostgreSQL", "Tailwind CSS"];

  const handleNext = () => {
    setError("");
    if (step === 1 && !title) {
      setError("Project title is required.");
      return;
    }
    if (step === 2 && !description) {
      setError("Project description is required.");
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setError("");
    setStep(step - 1);
  };

  const handleTechToggle = (tech: string) => {
    if (selectedTechs.includes(tech)) {
      setSelectedTechs(selectedTechs.filter(t => t !== tech));
    } else {
      setSelectedTechs([...selectedTechs, tech]);
    }
  };

  const handleAddMember = () => {
    if (!tempName) return;
    setTeamMembers([...teamMembers, { name: tempName, role: tempRole }]);
    setTempName("");
  };

  const handleFileUploadMock = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const fileSize = (file.size / (1024 * 1024)).toFixed(2) + " MB";
      setUploadedFiles([...uploadedFiles, { name: file.name, size: fileSize }]);
    }
  };

  const handleSubmit = () => {
    setError("");
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/my-projects");
    }, 1500);
  };

  const stepTitles = ["Basic Info", "Description", "Technologies", "Upload Files", "Team Members", "Review"];

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Submit New Project</h2>
          <p className="text-sm text-slate-500 mt-1">Preserve your project in the college repository by completing these steps.</p>
        </div>

        {/* Steps Progress Indicator */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 pt-2">
          {stepTitles.map((titleText, idx) => {
            const currentIdx = idx + 1;
            const isCompleted = step > currentIdx;
            const isActive = step === currentIdx;
            return (
              <React.Fragment key={titleText}>
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <div
                    className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs select-none transition-all ${
                      isCompleted
                        ? "bg-green-600 text-white"
                        : isActive
                        ? "bg-primary-600 text-white ring-4 ring-primary-100 dark:ring-primary-950/50"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {isCompleted ? "✓" : currentIdx}
                  </div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider ${
                      isActive ? "text-primary-600 dark:text-primary-400 font-bold" : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {titleText}
                  </span>
                </div>
                {idx < stepTitles.length - 1 && (
                  <div className={`h-0.5 flex-1 transition-all mx-2 ${step > currentIdx + 0.5 ? "bg-green-600" : "bg-slate-100 dark:bg-slate-800"}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {error && <Alert type="error" message={error} className="mb-2" onClose={() => setError("")} />}

        {/* Step Form Body */}
        <Card className="p-6 sm:p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-5">
              <Input
                id="proj-title"
                label="Project Title *"
                placeholder="e.g. AI-Powered Smart Assistant"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <Select
                  id="proj-branch"
                  label="Branch"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  options={[
                    { value: "Computer Engineering", label: "Computer Engineering" },
                    { value: "Information Technology", label: "Information Technology" },
                    { value: "Electronics", label: "Electronics" }
                  ]}
                />
                <Select
                  id="proj-sem"
                  label="Semester"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  options={[
                    { value: "1", label: "Semester 1" },
                    { value: "2", label: "Semester 2" },
                    { value: "3", label: "Semester 3" },
                    { value: "4", label: "Semester 4" },
                    { value: "5", label: "Semester 5" },
                    { value: "6", label: "Semester 6" },
                    { value: "7", label: "Semester 7" },
                    { value: "8", label: "Semester 8" }
                  ]}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  id="proj-category"
                  label="Category"
                  placeholder="e.g. Machine Learning, Web App"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
                <Input
                  id="proj-ver"
                  label="Version"
                  placeholder="e.g. 1.0.0"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 2: Description */}
          {step === 2 && (
            <div className="space-y-5">
              <TextArea
                id="proj-desc"
                label="Detailed Description *"
                placeholder="Write a clear, brief summary of your project..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
              <TextArea
                id="proj-abstract"
                label="Abstract (Optional)"
                placeholder="Include key highlights, methods, and outcomes..."
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  id="proj-github"
                  label="GitHub Code Repository Link"
                  placeholder="https://github.com/..."
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                />
                <Input
                  id="proj-demo"
                  label="Live Demonstration Link"
                  placeholder="https://demo-app.com"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 3: Technologies */}
          {step === 3 && (
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                Select Technologies Applied (Select all that apply)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {techOptions.map((tech) => {
                  const isChecked = selectedTechs.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => handleTechToggle(tech)}
                      className={`text-left p-3 rounded-lg border text-sm font-semibold transition-all select-none cursor-pointer flex items-center justify-between ${
                        isChecked
                          ? "bg-primary-50 border-primary-300 text-primary-700 dark:bg-primary-950/20 dark:border-primary-800 dark:text-primary-400 font-bold"
                          : "bg-white border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
                      }`}
                    >
                      <span>{tech}</span>
                      {isChecked && <span>✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: File Upload */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  Attach Project Files (ZIP Code, PDF Reports, PPT Slides)
                </label>
                <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-lg p-8 text-center bg-slate-50/50 dark:bg-slate-900/10 hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-all cursor-pointer relative">
                  <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileUploadMock}
                  />
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl">📤</span>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Click or drag files here to upload</p>
                    <p className="text-xs text-slate-400">Supported files: ZIP source, PDF documents, PPT presentations (Max 100MB)</p>
                  </div>
                </div>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">Uploaded Files List:</p>
                  {uploadedFiles.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <span>📄</span>
                        <span className="font-semibold truncate max-w-xs">{file.name}</span>
                      </div>
                      <span className="text-xs text-slate-400">{file.size}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 5: Team Members */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="flex items-end gap-3 flex-wrap sm:flex-nowrap">
                <div className="flex-1 min-w-[200px]">
                  <Input
                    id="team-name"
                    label="Team Student Name"
                    placeholder="Enter partner name"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                  />
                </div>
                <div className="w-full sm:w-48">
                  <Select
                    id="team-role"
                    label="Project Role"
                    value={tempRole}
                    onChange={(e) => setTempRole(e.target.value)}
                    options={[
                      { value: "Developer", label: "Developer" },
                      { value: "UI Designer", label: "UI Designer" },
                      { value: "QA Tester", label: "QA Tester" },
                      { value: "Project Manager", label: "Project Manager" }
                    ]}
                  />
                </div>
                <Button onClick={handleAddMember} variant="secondary" className="h-10">
                  Add Member
                </Button>
              </div>

              {teamMembers.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">Project Team Members:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {teamMembers.map((m, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg text-sm">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{m.name}</p>
                          <p className="text-xs text-slate-500">{m.role}</p>
                        </div>
                        <button
                          onClick={() => setTeamMembers(teamMembers.filter((_, i) => i !== idx))}
                          className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded-md cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 6: Review */}
          {step === 6 && (
            <div className="space-y-6 text-sm">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Project Metadata</h4>
                <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-lg">
                  <p><span className="font-semibold text-slate-500">Title:</span> {title}</p>
                  <p><span className="font-semibold text-slate-500">Category:</span> {category}</p>
                  <p><span className="font-semibold text-slate-500">Branch:</span> {branch}</p>
                  <p><span className="font-semibold text-slate-500">Semester:</span> Sem {semester}</p>
                  <p><span className="font-semibold text-slate-500">Version:</span> {version}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description & Links</h4>
                <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg space-y-2">
                  <p><span className="font-semibold text-slate-500">Summary:</span> {description}</p>
                  {githubUrl && <p><span className="font-semibold text-slate-500">GitHub:</span> {githubUrl}</p>}
                  {demoUrl && <p><span className="font-semibold text-slate-500">Demo:</span> {demoUrl}</p>}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Technologies & Files</h4>
                <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-lg">
                  <div>
                    <span className="font-semibold text-slate-500">Technologies:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedTechs.map(t => (
                        <span key={t} className="text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200/50">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-500">Files:</span>
                    <p className="mt-1 font-medium">{uploadedFiles.length} file(s) attached</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Wizard Actions */}
          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 mt-8 pt-5">
            <Button
              variant="secondary"
              onClick={handleBack}
              disabled={step === 1 || isSubmitting}
            >
              Back
            </Button>
            {step < 6 ? (
              <Button onClick={handleNext} variant="primary">
                Next Step
              </Button>
            ) : (
              <Button onClick={handleSubmit} variant="primary" isLoading={isSubmitting}>
                Submit Project
              </Button>
            )}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
