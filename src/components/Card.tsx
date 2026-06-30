import React from "react";

// 1. Generic Card
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, hoverable = false, className = "", ...props }) => {
  return (
    <div
      className={`bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-card p-5 shadow-sm transition-all duration-200 ${
        hoverable ? "hover:shadow-premium-hover hover:-translate-y-0.5 cursor-pointer" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// 2. Statistic Card
interface StatisticCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  change?: {
    value: string | number;
    isPositive: boolean;
  };
  subtext?: string;
}

export const StatisticCard: React.FC<StatisticCardProps> = ({ title, value, icon, change, subtext }) => {
  return (
    <Card className="flex flex-col justify-between">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</span>
        {icon && <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400">{icon}</div>}
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{value}</h3>
        <div className="flex items-center gap-2 mt-2">
          {change && (
            <span
              className={`text-xs font-semibold inline-flex items-center gap-0.5 ${
                change.isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
              }`}
            >
              {change.isPositive ? "↑" : "↓"} {change.value}
            </span>
          )}
          {subtext && <span className="text-xs text-slate-500 dark:text-slate-500">{subtext}</span>}
        </div>
      </div>
    </Card>
  );
};

// 3. Project Card
interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  author: string;
  branch: string;
  category: string;
  technologies: string[];
  downloadsCount: number;
  viewsCount: number;
  rating?: number;
  onClick?: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  author,
  branch,
  category,
  technologies,
  downloadsCount,
  viewsCount,
  rating,
  onClick
}) => {
  return (
    <Card hoverable onClick={onClick} className="flex flex-col justify-between h-full group">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs px-2.5 py-0.5 bg-primary-50 text-primary-600 dark:bg-primary-950/40 dark:text-primary-400 font-medium rounded-full">
            {category}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{branch}</span>
        </div>
        <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {title}
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100 dark:border-slate-800/80 mt-5 pt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium">By {author}</span>
        <div className="flex items-center gap-3 font-semibold">
          <span className="inline-flex items-center gap-1">
            👁️ {viewsCount}
          </span>
          <span className="inline-flex items-center gap-1">
            📥 {downloadsCount}
          </span>
          {rating !== undefined && (
            <span className="inline-flex items-center gap-0.5 text-yellow-500">
              ★ {rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};

// 4. Faculty Card
interface FacultyCardProps {
  name: string;
  employeeId: string;
  designation: string;
  department: string;
}

export const FacultyCard: React.FC<FacultyCardProps> = ({ name, employeeId, designation, department }) => {
  return (
    <Card className="flex items-center gap-4">
      <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">
        {name.charAt(0)}
      </div>
      <div>
        <h4 className="text-base font-bold text-slate-900 dark:text-white">{name}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">{designation} • {department}</p>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 uppercase font-semibold tracking-wider">EMP ID: {employeeId}</p>
      </div>
    </Card>
  );
};
