import { Search, LayoutDashboard, FolderTree, ShieldCheck, FileText, BarChart3, FileBarChart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="flex flex-col h-screen bg-[#f9fafb] text-[#111827] font-sans overflow-hidden">
      <header className="h-16 bg-white border-b border-[#e5e7eb] flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none italic">C</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">CampusCode</h1>
          </Link>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase rounded border border-indigo-100 ml-2">Phase 2 Active</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative">
            <input type="text" placeholder="Search projects, tech, or students..." className="w-80 h-9 bg-[#f3f4f6] border-none rounded-full px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-500 font-bold text-xs">
              CP
            </div>
            <div className="text-xs font-semibold">Chetan P. · Admin</div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-60 bg-white border-r border-[#e5e7eb] flex flex-col p-4 gap-1 overflow-y-auto">
          <div className="px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Menu</div>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 bg-indigo-50 text-indigo-700 rounded-lg font-medium text-sm">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium text-sm transition-colors">
            <FolderTree className="w-4 h-4" />
            Project Repository
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium text-sm transition-colors">
            <ShieldCheck className="w-4 h-4" />
            Faculty Reviews
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium text-sm transition-colors">
            <FileText className="w-4 h-4" />
            Documentation AI
          </a>
          <div className="px-4 py-2 mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Insights</div>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium text-sm transition-colors">
            <BarChart3 className="w-4 h-4" />
            Analytics
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium text-sm transition-colors">
            <FileBarChart className="w-4 h-4" />
            Reports (NAAC)
          </a>
          <div className="mt-auto p-4 bg-slate-50 rounded-xl">
            <p className="text-[11px] text-slate-500 leading-relaxed italic text-center">"Every college project preserved, discoverable, and reusable."</p>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-y-auto flex flex-col gap-8">
          <section className="flex justify-between items-end shrink-0">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight mb-2">Platform Overview</h2>
              <p className="text-slate-500 text-sm">Centralized repository for Computer Engineering Department</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold shadow-sm hover:bg-indigo-700 transition">
                New Submission
              </button>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
            <div className="bg-white p-5 rounded-2xl border border-[#e5e7eb] shadow-sm">
              <p className="text-slate-400 text-xs font-medium mb-1 uppercase tracking-wider">Target Projects</p>
              <h3 className="text-2xl font-bold">500+</h3>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-indigo-600 h-full w-2/5"></div>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-[#e5e7eb] shadow-sm">
              <p className="text-slate-400 text-xs font-medium mb-1 uppercase tracking-wider">Faculty Adoption</p>
              <h3 className="text-2xl font-bold">95%</h3>
              <p className="text-green-600 text-[10px] font-bold mt-1 tracking-tight">↑ 12% vs last month</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-[#e5e7eb] shadow-sm">
              <p className="text-slate-400 text-xs font-medium mb-1 uppercase tracking-wider">Student Reach</p>
              <h3 className="text-2xl font-bold">1,024</h3>
              <p className="text-indigo-600 text-[10px] font-bold mt-1 tracking-tight">Registered Users</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-[#e5e7eb] shadow-sm">
              <p className="text-slate-400 text-xs font-medium mb-1 uppercase tracking-wider">Storage Used</p>
              <h3 className="text-2xl font-bold">42.8 GB</h3>
              <p className="text-slate-400 text-[10px] font-bold mt-1 tracking-tight">Cloudinary / Local</p>
            </div>
          </section>

          <section className="flex-1 min-h-0 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Recent Repository Submissions</h3>
              <div className="text-indigo-600 text-xs font-bold cursor-pointer hover:underline">View All Projects</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col hover:shadow-md transition">
                <div className="flex justify-between mb-3">
                  <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded uppercase">Approved</span>
                  <span className="text-slate-400 text-[10px]">2h ago</span>
                </div>
                <h4 className="font-bold text-base mb-1">AI-Driven Traffic Management</h4>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2">Smart traffic light optimization using computer vision and real-time edge processing.</p>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex gap-1">
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600">React</span>
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600">Python</span>
                  </div>
                  <div className="text-[10px] text-slate-600 font-semibold">SEM 7</div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col hover:shadow-md transition">
                <div className="flex justify-between mb-3">
                  <span className="px-2 py-1 bg-yellow-50 text-yellow-700 text-[10px] font-bold rounded uppercase">Pending Review</span>
                  <span className="text-slate-400 text-[10px]">5h ago</span>
                </div>
                <h4 className="font-bold text-base mb-1">AgriBot: Soil Nutrient Analysis</h4>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2">IoT based hardware project to measure pH, NPK levels and suggest suitable crops.</p>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex gap-1">
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600">Node.js</span>
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600">C++</span>
                  </div>
                  <div className="text-[10px] text-slate-600 font-semibold">SEM 5</div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col hover:shadow-md transition">
                <div className="flex justify-between mb-3">
                  <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded uppercase">Approved</span>
                  <span className="text-slate-400 text-[10px]">1d ago</span>
                </div>
                <h4 className="font-bold text-base mb-1">SecureDoc: Blockchain Storage</h4>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2">Decentralized application for verified educational certificates using Ethereum network.</p>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex gap-1">
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600">Solidity</span>
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600">IPFS</span>
                  </div>
                  <div className="text-[10px] text-slate-600 font-semibold">SEM 8</div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
