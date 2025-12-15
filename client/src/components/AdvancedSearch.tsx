import { useState, useEffect } from 'react';

// Helper function to get status colors
const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'active':
    case 'in-progress':
      return 'bg-green-100 text-green-800';
    case 'complete':
    case 'completed':
      return 'bg-blue-100 text-blue-800';
    case 'proposal':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function AdvancedSearch() {
  const [projects, setProjects] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch Data from Backend
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchQuery) params.append('title', searchQuery);
        if (statusFilter) params.append('status', statusFilter);
        
        // FIX: Added absolute URL
        const res = await fetch(`http://localhost:1532/api/projects/search?${params.toString()}`);
        let data = await res.json();

        // Client-side filter for Department
        if (departmentFilter) {
            data = data.filter((p: any) => p.department === departmentFilter);
        }

        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
        fetchProjects();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, statusFilter, departmentFilter]);

  const departments = ['CSE', 'CS', 'Data Science', 'EEE'];
  const statuses = ['proposal', 'in-progress', 'completed', 'under review'];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden mb-6">
          <div className="p-6 border-b border-slate-200">
            <h1 className="text-2xl font-bold text-slate-800">Project Search</h1>
            <p className="text-slate-500">Find and filter student projects</p>
          </div>
          
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project title..."
              className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-md bg-white"
            >
              <option value="">All Statuses</option>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-md bg-white"
            >
              <option value="">All Departments</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-slate-100 border-b border-slate-200 font-bold text-slate-600 text-sm">
            <div className="col-span-4">Project Title</div>
            <div className="col-span-3">Supervisor</div>
            <div className="col-span-2">Dept</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1">Grade</div>
          </div>

          <div className="divide-y divide-slate-100">
            {loading ? (
               <div className="p-8 text-center text-slate-500">Loading...</div>
            ) : projects.length === 0 ? (
              <div className="p-8 text-center text-slate-500">No projects found.</div>
            ) : (
              projects.map((project) => (
                <div key={project._id} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-slate-50">
                  <div className="col-span-4 font-medium text-slate-800">{project.title}</div>
                  <div className="col-span-3 text-slate-600">{project.supervisorName || "Unassigned"}</div>
                  <div className="col-span-2 text-slate-600">{project.department || "CSE"}</div>
                  <div className="col-span-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="col-span-1 font-mono text-slate-700">{project.grade || "-"}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}