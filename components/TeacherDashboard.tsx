
import React from 'react';

interface TeacherDashboardProps {
  log: string[];
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ log }) => {
  return (
    <div className="mt-8 p-4 bg-gray-700/80 text-white rounded-lg shadow-inner">
      <h3 className="text-xl font-bold text-center mb-4 border-b-2 border-gray-500 pb-2">Teacher Dashboard: Activity Log</h3>
      <div className="h-48 overflow-y-auto font-mono text-sm pr-2">
        {log.length === 0 ? (
            <p className="text-gray-400">No activity yet.</p>
        ) : (
            log.map((entry, index) => <p key={index}>{entry}</p>)
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;
