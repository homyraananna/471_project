import React, { useState, useEffect } from 'react';

// Helper function to get status colors (Since backend just sends text)
const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'active':
    case 'in-progress':
      return 'bg-green-400 text-green-900';
    case 'complete':
    case 'completed':
      return 'bg-blue-300 text-blue-900';
    case 'on hold':
    case 'proposal':
      return 'bg-yellow-300 text-yellow-900';
    default:
      return 'bg-gray-200 text-gray-800';
  }
};

export default function ProjectSearch() {
  const [projects, setProjects] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. Fetch Data from Backend
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        // Build the query string for the backend
        const params = new URLSearchParams();
        if (searchQuery) params.append('title', searchQuery); // Mapping search to Title
        if (statusFilter) params.append('status', statusFilter);
        
        // Call the API
        const res = await fetch(`/api/projects/search?${params.toString()}`);
        let data = await res.json();

        // (Optional) Client-side filter for Department if backend doesn't support it yet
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

    // Debounce the search (wait 500ms after typing stops)
    const timeoutId = setTimeout(() => {
        fetchProjects();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, statusFilter, departmentFilter]);

  // Extract unique values for dropdowns
  // Note: In a real app, you might fetch these lists from the backend too
  const departments = ['CSE', 'CS', 'Data Science', 'Cybersecurity', 'FinTech', 'EEE'];
  const statuses = ['proposal', 'in-progress', 'completed', 'under review'];

  return (
    <div className="min-h-screen bg-blue-200 p-0">
      <div className="max-w-full">
        {/* Header */}
        <div className="bg-blue-100 px-8 py-6 border-b border-blue-300">
          <h1 className="text-4xl font-black text-black mb-1">
            Project Search
          </h1>
          <p className="text-xl text-gray-700">
            Find and filter projects easily
          </p>
        </div>

        {/* Search and Filters Section */}
        <div className="bg-blue-200 px-8 py-6">
          {/* Search Bar */}
          <div className="mb-6">
            <label className="block text-lg font-normal text-black mb-2">
              Search Projects
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project title..."
              className="w-full px-4 py-3 text-base rounded border border-gray-300 focus:outline-none focus:border-blue-400"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-lg font-normal text-black mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-3 text-base rounded border border-gray-300 focus:outline-none focus:border-blue-400 bg-white"
              >
                <option value="">All Statuses</option>
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-lg font-normal text-black mb-2">
                Department
              </label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full px-4 py-3 text-base rounded border border-gray-300 focus:outline-none focus:border-blue-400 bg-white"
              >
                <option value="">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-blue-200 px-8 pb-8">
          <div className="bg-white rounded overflow-hidden border border-gray-300">
            {/* Table Header */}
            <div className="bg-gray-300 px-4 py-3 border-b border-gray-400">
              <div className="grid grid-cols-12 gap-4 text-base font-normal text-black">
                <div className="col-span-3">Project Title</div>
                <div className="col-span-3">Supervisor</div>
                <div className="col-span-2">Department</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2 text-center">Grade</div>
              </div>
            </div>

            {/* Table Body */}
            <div className="bg-blue-100 min-h-[200px]">
              {loading ? (
                 <div className="px-4 py-8 text-center text-gray-600 text-base">
                    Loading projects...
                 </div>
              ) : projects.length === 0 ? (
                <div className="px-4 py-8 text-center text-gray-600 text-base">
                  No projects found matching your criteria.
                </div>
              ) : (
                projects.map((project, index) => (
                  <div
                    key={project._id}
                    className={`px-4 py-4 ${index !== projects.length - 1 ? 'border-b border-blue-200' : ''}`}
                  >
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-3 text-base text-black font-medium">
                        {project.title}
                      </div>
                      <div className="col-span-3 text-base text-black">
                        {project.supervisorName || "Unassigned"}
                      </div>
                      <div className="col-span-2 text-base text-black">
                        {project.department || "CSE"} {/* Default if empty */}
                      </div>
                      <div className="col-span-2">
                        <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="col-span-2 text-center text-base font-normal text-black">
                        {project.grade > 0 ? project.grade : "N/A"}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}