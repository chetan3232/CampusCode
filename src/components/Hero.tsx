import { ArrowRight, Search, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="pt-32 pb-20 bg-[#f9fafb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-[#111827] tracking-tight mb-6">
          The Centralized Ecosystem for <br className="hidden md:block" />
          <span className="text-indigo-600">College Projects</span>
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto mb-10 leading-relaxed">
          Preserve, discover, collaborate, and reuse. CampusCode brings students, faculty, and administrators together to build a permanent digital repository of innovation.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/register" className="flex items-center justify-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-button font-semibold hover:bg-primary-700 transition text-sm shadow-sm">
            <Upload className="w-5 h-5" />
            Upload Project
          </Link>
          <Link to="/explore" className="flex items-center justify-center gap-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 px-8 py-3 rounded-button font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition text-sm shadow-sm">
            <Search className="w-5 h-5" />
            Explore Repository
          </Link>
        </div>
      </div>
    </div>
  );
}
