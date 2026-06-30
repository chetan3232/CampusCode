import { BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#f9fafb] text-slate-500 py-12 border-t border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-lg leading-none italic">C</span>
          </div>
          <span className="font-bold text-xl text-[#111827] tracking-tight">CampusCode</span>
        </div>
        <div className="text-sm">
          &copy; {new Date().getFullYear()} CampusCode. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
