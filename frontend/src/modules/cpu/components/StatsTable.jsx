import React from 'react';

const StatsTable = ({ results, avgWaiting, avgTurnaround }) => {
    if (!results || results.length === 0) return null;

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mt-6">
            <h3 className="text-lg font-semibold mb-4">Results</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b bg-gray-50">
                            <th className="py-3 px-4">Process ID</th>
                            <th className="py-3 px-4">Arrival Time</th>
                            <th className="py-3 px-4">Burst Time</th>
                            <th className="py-3 px-4">Priority</th>
                            <th className="py-3 px-4">Completion Time</th>
                            <th className="py-3 px-4">Turnaround Time</th>
                            <th className="py-3 px-4">Waiting Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.map((p) => (
                            <tr key={p.id} className="border-b hover:bg-gray-50 transition-colors">
                                <td className="py-3 px-4 font-medium">{p.id}</td>
                                <td className="py-3 px-4">{p.arrival_time}</td>
                                <td className="py-3 px-4">{p.burst_time}</td>
                                <td className="py-3 px-4">{p.priority}</td>
                                <td className="py-3 px-4">{p.completion_time}</td>
                                <td className="py-3 px-4">{p.turnaround_time}</td>
                                <td className="py-3 px-4">{p.waiting_time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-100">
                    <div className="text-sm text-gray-600 mb-1">Average Waiting Time</div>
                    <div className="text-3xl font-bold text-blue-600">{avgWaiting.toFixed(2)}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center border border-green-100">
                    <div className="text-sm text-gray-600 mb-1">Average Turnaround Time</div>
                    <div className="text-3xl font-bold text-green-600">{avgTurnaround.toFixed(2)}</div>
                </div>
            </div>
        </div>
    );
};

export default StatsTable;
