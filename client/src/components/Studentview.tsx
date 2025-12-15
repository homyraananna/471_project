import { useEffect, useState } from 'react';

// Accept the prop from App.tsx
interface StudentViewProps {
  onChatStart: (supervisor: { id: string, name: string }) => void;
}

const StudentView = ({ onChatStart }: StudentViewProps) => {
  const [supervisors, setSupervisors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:1532/api/faculty/all')
      .then(res => res.json())
      .then(data => {
        setSupervisors(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center text-slate-500">Loading Directory...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Faculty Directory</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supervisors.map((fac, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition relative">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{fac.name}</h3>
                            <p className="text-sm text-slate-500">ID: {fac.id}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                            fac.availabilityStatus === 'Available' ? 'bg-green-100 text-green-800' : 
                            fac.availabilityStatus === 'Busy' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                            {fac.availabilityStatus}
                        </span>
                    </div>

                    <div className="mt-4 mb-6">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-2">Office Hours</p>
                        <div className="flex flex-wrap gap-2">
                            {fac.timeSlots && fac.timeSlots.length > 0 ? (
                                fac.timeSlots.map((s: any, i: number) => (
                                    <span key={i} className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700">
                                        {s.date}: {s.startTime}-{s.endTime}
                                    </span>
                                ))
                            ) : (
                                <span className="text-sm text-slate-400 italic">No slots listed</span>
                            )}
                        </div>
                    </div>

                    {/* --- NEW MESSAGE BUTTON --- */}
                    <button 
                      onClick={() => onChatStart({ id: fac.id, name: fac.name })}
                      className="w-full mt-2 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded flex items-center justify-center gap-2 transition"
                    >
                      <span>💬</span> Send Message
                    </button>

                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
export default StudentView;