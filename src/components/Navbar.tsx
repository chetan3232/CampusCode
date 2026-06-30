import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-lg leading-none italic">C</span>
            </div>
            <span className="font-bold text-xl text-[#111827] tracking-tight">CampusCode</span>
            <span className="hidden sm:inline-block px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase rounded border border-indigo-100 ml-2">Phase 1</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="text-slate-600 hover:text-indigo-600 font-medium text-sm transition-colors">Features</a>
            <a href="#users" className="text-slate-600 hover:text-indigo-600 font-medium text-sm transition-colors">For Who</a>
            <a href="#repository" className="text-slate-600 hover:text-indigo-600 font-medium text-sm transition-colors">Explore</a>
          </div>
          <div className="hidden md:flex space-x-4">
            <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-[#111827] dark:hover:text-white font-semibold text-sm transition-colors py-2">Log in</Link>
            <Link to="/register" className="bg-primary-600 text-white px-4 py-2 rounded-button text-sm font-semibold hover:bg-primary-700 transition shadow-sm">
              Get Started
            </Link>
          </div>
          <div className="md:hidden">
            <Menu className="w-6 h-6 text-slate-600" />
          </div>
        </div>
      </div>
    </nav>
  );
}
