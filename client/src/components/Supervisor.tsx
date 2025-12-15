import { useState } from 'react';

const Supervisor = () => {
  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [status, setStatus] = useState('Available');
  const [capacity, setCapacity] = useState(5);
  const [slots, setSlots] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // New Slot Inputs
  const [newDate, setNewDate] = useState('Monday');
  const [newStart, setNewStart] = useState('');
  const [newEnd, setNewEnd] = useState('');

  const addSlot = (e: any) => {
    e.preventDefault();
    if(!newStart || !newEnd) return alert("Please set start and end time");
    setSlots([...slots, { date: newDate, startTime: newStart, endTime: newEnd }]);
    setNewStart(''); setNewEnd('');
  };

  const saveChanges = async () => {
    if (!userId.trim()) return alert("⚠️ Please enter a User ID.");
    
    setLoading(true);
    const payload = {
        id: userId,
        name: userName || "Unknown Faculty",
        availabilityStatus: status,
        supervisionCapacity: capacity,
        timeSlots: slots
        
    };

    try {
        const res = await fetch('http://localhost:1532/api/faculty/availability', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok) alert(" Saved.");
        else alert(" Error: " + data.message);
    } catch (err) {
        alert(" Connection Error");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white p-8 font-sans flex justify-center items-start">
        <div className="w-full max-w-2xl">
            {/* header */}
            <h1 className="text-2xl font-bold text-black mb-6 border-b border-blue-200 pb-4">
                Supervisor View </h1>

            <div className="space-y-8">
                
                {/* Identity */}
                <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-3">Supervisor ID</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <input 
                            type="text" 
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="ID (e.g. 23101532)"
                            className="w-full p-3 bg-white border border-blue-200 rounded text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                        <input 
                            type="text" 
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            placeholder="Name"
                            className="w-full p-3 bg-white border border-blue-200 rounded text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>

                {/* Status & Capacity */}
                <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-3">Availability</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <select 
                            value={status} 
                            onChange={(e) => setStatus(e.target.value)} 
                            className="w-full p-3 bg-white border border-blue-200 rounded text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-100"
                        >
                            <option>Available</option><option>Busy</option><option>Full</option>
                        </select>
                        <input 
                            type="number" 
                            value={capacity} 
                            onChange={(e) => setCapacity(parseInt(e.target.value))} 
                            className="w-full p-3 bg-white border border-blue-200 rounded text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>

                {/* Slots */}
                <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-3">Office Hours</h3>
                    <div className="flex gap-2 mb-4">
                        <select 
                            value={newDate} 
                            onChange={(e) => setNewDate(e.target.value)} 
                            className="p-2 border border-blue-200 rounded text-sm text-black bg-white"
                        >
                            {['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday'].map(d=><option key={d}>{d}</option>)}
                        </select>
                        <input 
                            type="time" 
                            value={newStart} 
                            onChange={(e) => setNewStart(e.target.value)} 
                            className="p-2 border border-blue-200 rounded text-sm text-black"
                        />
                        <span className="self-center text-slate-400">-</span>
                        <input 
                            type="time" 
                            value={newEnd} 
                            onChange={(e) => setNewEnd(e.target.value)} 
                            className="p-2 border border-blue-200 rounded text-sm text-black"
                        />
                        <button 
                            onClick={addSlot} 
                            className="px-4 py-2 bg-slate-800 text-white rounded text-sm font-bold hover:bg-black transition"
                        >
                            Add
                        </button>
                    </div>

                    <div className="space-y-2">
                        {slots.map((s, i) => (
                            <div key={i} className="flex justify-between items-center p-3 border border-blue-100 rounded bg-slate-50">
                                <span className="text-sm text-black font-medium">{s.date}: {s.startTime} - {s.endTime}</span>
                                <button 
                                    onClick={()=>setSlots(slots.filter((_,idx)=>idx!==i))} 
                                    className="text-xs text-red-500 font-bold hover:underline"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit */}
                <button 
                    onClick={saveChanges} 
                    disabled={loading} 
                    className={`w-full py-4 rounded-lg font-bold text-white shadow-sm transition ${
                        loading ? 'bg-slate-400' : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                    {loading ? 'Saving...' : 'Publish Availability'}
                </button>
            </div>
        </div>
    </div>
  );
};
export default Supervisor;