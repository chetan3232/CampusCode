import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input, TextArea } from "../components/Input";
import { Alert } from "../components/Alert";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  // Like & Bookmark states
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likesCount, setLikesCount] = useState(24);

  // Comments state
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState([
    {
      id: "c1",
      user: "Amit Patel",
      role: "Student",
      content: "This is a great implementation! Did you run it on Raspberry Pi?",
      time: "2 hours ago"
    },
    {
      id: "c2",
      user: "Dr. Sanjay Mehta",
      role: "Faculty Guide",
      content: "Excellent work on code structure. Please ensure the documentation includes the data flow diagrams.",
      time: "1 day ago"
    }
  ]);

  // Project Details mock
  const project = {
    title: "AI-Driven Traffic Management System",
    description: "Computer vision solution to dynamically optimize traffic lights and flow. Uses camera sensors, custom CNN models for vehicle detection, and real-time edge processing algorithms.",
    abstract: "Modern urban traffic grids face significant bottlenecks. Traditional fixed-cycle timer lights are highly inefficient. This project designs a self-configuring traffic control node using OpenCV and deep learning. Tested on local simulation grids, vehicle delay rates dropped by 34%.",
    category: "Computer Vision",
    status: "APPROVED",
    branch: "Computer Engineering",
    semester: "Semester 7",
    version: "1.0.0",
    license: "MIT",
    githubUrl: "https://github.com/chetan3232/AI-Traffic",
    demoUrl: "https://ai-traffic-demo.com",
    owner: "Rahul Mehta",
    guide: "Dr. Sanjay Mehta",
    views: 310,
    downloads: 48,
    rating: 4.5,
    technologies: ["React", "Python", "OpenCV", "TensorFlow", "FastAPI"],
    files: [
      { id: "f1", name: "Source_Code_Archive.zip", size: "24.2 MB", type: "ZIP" },
      { id: "f2", name: "Final_Project_Report.pdf", size: "3.8 MB", type: "PDF" },
      { id: "f3", name: "System_Architecture_Slides.pptx", size: "8.1 MB", type: "PPT" }
    ],
    reviews: [
      {
        id: "r1",
        faculty: "Dr. Sanjay Mehta",
        rating: 5,
        innovation: 5,
        coding: 4,
        documentation: 5,
        ui: 4,
        remarks: "Highly innovative concept. Coding standards are well maintained with modular classes."
      }
    ]
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment) return;

    setComments([
      ...comments,
      {
        id: Date.now().toString(),
        user: "Chetan Patel",
        role: "Student",
        content: newComment,
        time: "Just now"
      }
    ]);
    setNewComment("");
  };

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1);
      setIsLiked(false);
    } else {
      setLikesCount(likesCount + 1);
      setIsLiked(true);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        {/* Header Section */}
        <section className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Badge status={project.status} />
              <span className="text-xs text-slate-500 font-semibold">{project.branch} • {project.semester}</span>
              <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-semibold rounded">
                v{project.version}
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3 leading-tight">{project.title}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Submitted by <span className="font-semibold text-slate-700 dark:text-slate-200">{project.owner}</span> • Guide: <span className="font-semibold text-slate-700 dark:text-slate-200">{project.guide}</span></p>
          </div>

          <div className="flex gap-2 shrink-0">
            <Button
              variant="outline"
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-2.5 ${isBookmarked ? "text-yellow-500 bg-yellow-50/50" : ""}`}
            >
              {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
            </Button>
            <Button
              variant="outline"
              onClick={handleLike}
              className={`p-2.5 ${isLiked ? "text-red-500 bg-red-50/50" : ""}`}
            >
              ♥ {likesCount} Likes
            </Button>
          </div>
        </section>

        {/* Left tabs and right widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main Tabs Details */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Tab navigation */}
            <div className="flex border-b border-slate-100 dark:border-slate-850 gap-6">
              {["overview", "files", "reviews", "comments"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 text-sm font-bold capitalize border-b-2 cursor-pointer transition-all ${
                    activeTab === tab
                      ? "border-primary-600 text-primary-600 dark:text-primary-400"
                      : "border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content Box */}
            <Card className="p-6">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">Description</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{project.description}</p>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">Abstract</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic bg-slate-50 dark:bg-slate-900/30 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                      "{project.abstract}"
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map(t => (
                        <span key={t} className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "files" && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">Download Project Files</h4>
                  <div className="flex flex-col gap-3">
                    {project.files.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">📄</span>
                          <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{file.name}</p>
                            <p className="text-xs text-slate-400 font-medium">{file.type} • {file.size}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="font-bold text-xs">
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="space-y-6">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">Faculty Evaluation</h4>
                  {project.reviews.map((rev) => (
                    <div key={rev.id} className="space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
                        <div>
                          <p className="font-bold text-sm text-slate-800 dark:text-slate-200">{rev.faculty}</p>
                          <p className="text-xs text-slate-400">Head Evaluator</p>
                        </div>
                        <span className="text-yellow-500 font-bold text-lg">★ {rev.rating.toFixed(1)} / 5.0</span>
                      </div>
                      
                      {/* Metric Scores */}
                      <div className="grid grid-cols-2 gap-4 text-xs font-semibold bg-slate-50 dark:bg-slate-900 p-4 rounded-lg">
                        <p className="flex justify-between"><span className="text-slate-400">Innovation:</span> <span>{rev.innovation} / 5</span></p>
                        <p className="flex justify-between"><span className="text-slate-400">Coding:</span> <span>{rev.coding} / 5</span></p>
                        <p className="flex justify-between"><span className="text-slate-400">Documentation:</span> <span>{rev.documentation} / 5</span></p>
                        <p className="flex justify-between"><span className="text-slate-400">User Interface:</span> <span>{rev.ui} / 5</span></p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-400 mb-1">Remarks:</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/30 p-3 rounded border border-slate-100 dark:border-slate-800/40">
                          {rev.remarks}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "comments" && (
                <div className="space-y-6">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">Discussion Panel</h4>
                  
                  {/* Post comment form */}
                  <form onSubmit={handlePostComment} className="flex gap-3 items-start">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        className="w-full bg-white dark:bg-slate-990 border border-slate-200 dark:border-slate-800 text-sm focus-ring rounded-input px-3.5 py-2.5 transition-all outline-hidden text-slate-950 dark:text-slate-100"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                      />
                    </div>
                    <Button type="submit" variant="primary">
                      Comment
                    </Button>
                  </form>

                  {/* Comments list */}
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/80 space-y-4">
                    {comments.map((comm) => (
                      <div key={comm.id} className="pt-4 flex gap-3 text-sm leading-normal">
                        <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-xs text-slate-600 shrink-0">
                          {comm.user.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <span>{comm.user}</span>
                            <span className="text-[9px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded font-semibold uppercase">{comm.role}</span>
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">{comm.time}</p>
                          <p className="text-slate-600 dark:text-slate-300 mt-2">{comm.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Right Statistics Widgets */}
          <div className="flex flex-col gap-6">
            <Card className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Repository Details</h4>
              <div className="space-y-3.5 text-sm font-semibold">
                <div className="flex justify-between"><span className="text-slate-400">Total Views:</span> <span>{project.views}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Downloads:</span> <span>{project.downloads}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Rating:</span> <span className="text-yellow-500">★ {project.rating.toFixed(1)}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">License:</span> <span>{project.license}</span></div>
              </div>
            </Card>

            <Card className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Links</h4>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-lg text-sm font-bold text-slate-800 dark:text-slate-200 transition-colors"
                >
                  <span>Code Repository (GitHub)</span>
                  <span>↗</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 bg-primary-50 hover:bg-primary-100 text-primary-700 dark:bg-primary-950/20 dark:hover:bg-primary-900/10 rounded-lg text-sm font-bold transition-colors"
                >
                  <span>Live Application Demo</span>
                  <span>↗</span>
                </a>
              )}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
