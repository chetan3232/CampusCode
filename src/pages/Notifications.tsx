import React, { useState } from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Card } from "../components/Card";
import { Badge } from "../components/Badge";

export default function Notifications() {
  const [activeTab, setActiveTab] = useState("all");

  const [notifications, setNotifications] = useState([
    {
      id: "n1",
      title: "Project Approved",
      message: 'Your project "AI-Traffic" has been reviewed and approved by guide Dr. Sanjay Mehta.',
      type: "REVIEW",
      isRead: false,
      time: "2 hours ago"
    },
    {
      id: "n2",
      title: "New Comment",
      message: 'Amit Patel left a comment: "Awesome hardware model, does it support wireless telemetry?"',
      type: "COMMENT",
      isRead: false,
      time: "5 hours ago"
    },
    {
      id: "n3",
      title: "System Update",
      message: "Please complete your profile details and enrollment mapping before the next review cycle.",
      type: "SYSTEM",
      isRead: true,
      time: "1 day ago"
    }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const toggleReadStatus = (id: string) => {
    setNotifications(
      notifications.map(n => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === "unread") return !n.isRead;
    if (activeTab === "read") return n.isRead;
    return true;
  });

  const getEmojiForType = (type: string) => {
    if (type === "REVIEW") return "📂";
    if (type === "COMMENT") return "💬";
    return "⚙️";
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Notification Center</h2>
            <p className="text-sm text-slate-500 mt-1">Stay updated with reviews, project updates, and discussion activities.</p>
          </div>
          <button
            onClick={markAllRead}
            className="text-xs font-bold text-primary-600 hover:underline cursor-pointer align-self-start"
          >
            Mark all as read
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-100 dark:border-slate-850 gap-6">
          {["all", "unread", "read"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2.5 text-sm font-bold capitalize border-b-2 cursor-pointer transition-all ${
                activeTab === tab
                  ? "border-primary-600 text-primary-600 dark:text-primary-400"
                  : "border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Notifications list */}
        <Card className="p-0 overflow-hidden">
          {filteredNotifications.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <span className="text-3xl block mb-2">🔔</span>
              No notifications to display.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-5 flex gap-4 text-sm leading-normal items-start transition-colors ${
                    !notif.isRead ? "bg-primary-50/20 dark:bg-primary-950/5" : ""
                  }`}
                >
                  <span className="text-xl leading-none mt-0.5 shrink-0">
                    {getEmojiForType(notif.type)}
                  </span>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={`font-bold text-slate-900 dark:text-white ${!notif.isRead ? "text-primary-800 dark:text-primary-400" : ""}`}>
                        {notif.title}
                      </h4>
                      <span className="text-[10px] text-slate-400">{notif.time}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">{notif.message}</p>
                  </div>

                  <button
                    onClick={() => toggleReadStatus(notif.id)}
                    className="text-xs text-slate-400 hover:text-primary-600 font-medium px-2 py-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded transition-colors shrink-0 cursor-pointer"
                  >
                    {notif.isRead ? "Mark Unread" : "Mark Read"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
