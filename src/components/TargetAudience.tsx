export default function TargetAudience() {
  return (
    <div id="users" className="py-24 bg-[#f9fafb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-[#111827] sm:text-4xl tracking-tight">Built for the Entire Campus</h2>
          <p className="mt-4 text-lg text-slate-500">A unified experience tailored for every role.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e5e7eb]">
            <h3 className="text-xl font-bold text-[#111827] mb-4">Students</h3>
            <ul className="text-slate-500 space-y-3 text-left text-sm">
              <li className="flex items-center gap-2">✓ Upload & manage projects</li>
              <li className="flex items-center gap-2">✓ Build professional portfolios</li>
              <li className="flex items-center gap-2">✓ Explore senior projects</li>
              <li className="flex items-center gap-2">✓ Download resources</li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e5e7eb] border-t-4 border-t-indigo-600">
            <h3 className="text-xl font-bold text-[#111827] mb-4">Faculty</h3>
            <ul className="text-slate-500 space-y-3 text-left text-sm">
              <li className="flex items-center gap-2">✓ Streamlined evaluations</li>
              <li className="flex items-center gap-2">✓ Approve submissions</li>
              <li className="flex items-center gap-2">✓ Track student progress</li>
              <li className="flex items-center gap-2">✓ Prevent duplicate ideas</li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#e5e7eb]">
            <h3 className="text-xl font-bold text-[#111827] mb-4">Administrators</h3>
            <ul className="text-slate-500 space-y-3 text-left text-sm">
              <li className="flex items-center gap-2">✓ System-wide analytics</li>
              <li className="flex items-center gap-2">✓ User & role management</li>
              <li className="flex items-center gap-2">✓ Generate NAAC/NBA reports</li>
              <li className="flex items-center gap-2">✓ Monitor college innovation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
