import { FolderTree, Search, Users, ShieldCheck, FileText, GraduationCap } from 'lucide-react';

const features = [
  {
    name: 'Digital Repository',
    description: 'Store and organize all college projects in one secure, centralized location accessible to everyone.',
    icon: FolderTree,
  },
  {
    name: 'Smart Search',
    description: 'Quickly find projects by student name, technology stack, branch, or semester.',
    icon: Search,
  },
  {
    name: 'Team Collaboration',
    description: 'Coordinate with team members, share resources, and build better projects together.',
    icon: Users,
  },
  {
    name: 'Faculty Review',
    description: 'Streamlined evaluation process for faculty to review, approve, and grade submissions.',
    icon: ShieldCheck,
  },
  {
    name: 'Student Portfolios',
    description: 'Automatically build professional portfolios showcasing your academic work to recruiters.',
    icon: FileText,
  },
  {
    name: 'Knowledge Transfer',
    description: 'Enable junior students to learn from and build upon the work of previous batches.',
    icon: GraduationCap,
  },
];

export default function Features() {
  return (
    <div id="features" className="py-24 bg-white border-t border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-[#111827] sm:text-4xl tracking-tight">Platform Features</h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Everything you need to manage the complete lifecycle of academic projects.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div key={feature.name} className="p-6 bg-white border border-[#e5e7eb] rounded-2xl shadow-sm hover:shadow-md transition duration-300">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-5">
                <feature.icon className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="text-base font-bold text-[#111827] mb-2">{feature.name}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
