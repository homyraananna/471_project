import { useState } from 'react';
import Supervisor from './components/Supervisor';
import StudentView from './components/StudentView';
import AdminView from './components/AdminView';
import Messaging from './components/Messaging';

function App() {
  const [currentView, setCurrentView] = useState('supervisor');
  
  // New State: Track who we want to message
  const [chatTarget, setChatTarget] = useState<{id: string, name: string} | null>(null);

  // Helper to switch to messaging view with a specific target
  const handleStartChat = (supervisor: {id: string, name: string}) => {
    setChatTarget(supervisor);
    setCurrentView('messaging');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black">
      
      {/* NAVIGATION BAR */} 
      <nav className="bg-white border-b border-blue-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-black tracking-tight">
              APCMS Dashboard
            </h1>
            <span className="text-xs text-slate-500">Group 04 - Homyra Ananna</span>
          </div>

          <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setCurrentView('supervisor')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${
                currentView === 'supervisor' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-black'
              }`}
            >
              Faculty
            </button>
            
            <button 
              onClick={() => setCurrentView('student')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${
                currentView === 'student' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-black'
              }`}
            >
              Student
            </button>
            
            <button 
              onClick={() => setCurrentView('admin')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${
                currentView === 'admin' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-black'
              }`}
            >
              Admin
            </button>

            <button 
              onClick={() => { setCurrentView('messaging'); setChatTarget(null); }}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${
                currentView === 'messaging' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-black'
              }`}
            >
              Messages
            </button>
          </div>
        </div>
      </nav>

      {/* PAGE CONTENT  */}
      <div className="max-w-6xl mx-auto pt-6 px-6">
        {currentView === 'supervisor' && <Supervisor />}
        
        {/* Pass the chat handler to StudentView */}
        {currentView === 'student' && <StudentView onChatStart={handleStartChat} />}
        
        {currentView === 'admin' && <AdminView />}
        
        {/* Pass the selected target to Messaging */}
        {currentView === 'messaging' && <Messaging target={chatTarget} />}  
      </div>
    </div>
  );
}

export default App;