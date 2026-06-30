import React from "react";

interface BadgeProps {
  status: "APPROVED" | "PENDING" | "REJECTED" | "ARCHIVED" | "DRAFT" | string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, className = "" }) => {
  const normalizedStatus = status.toUpperCase();

  const styles: Record<string, string> = {
    APPROVED: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400 border border-green-200/50 dark:border-green-800/30",
    PENDING: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/30",
    REVIEWING: "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400 border border-sky-200/50 dark:border-sky-800/30",
    REJECTED: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400 border border-red-200/50 dark:border-red-800/30",
    ARCHIVED: "bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-400 border border-slate-200 dark:border-slate-800/30",
    DRAFT: "bg-slate-100 text-slate-600 dark:bg-slate-800/60 dark:text-slate-400 border border-slate-200 dark:border-slate-800/30",
  };

  const defaultStyle = "bg-primary-50 text-primary-600 dark:bg-primary-950/30 dark:text-primary-400 border border-primary-200/20";
  const selectedStyle = styles[normalizedStatus] || defaultStyle;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider select-none ${selectedStyle} ${className}`}
    >
      {status.toLowerCase()}
    </span>
  );
};
