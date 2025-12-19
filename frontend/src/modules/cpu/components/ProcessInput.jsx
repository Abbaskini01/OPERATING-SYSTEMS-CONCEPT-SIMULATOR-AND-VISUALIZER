import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const ProcessInput = ({ processes, setProcesses }) => {
    const [newProcess, setNewProcess] = useState({
        id: `P${processes.length + 1}`,
        arrival_time: 0,
        burst_time: 1,
        priority: 0,
    });

    const addProcess = () => {
        setProcesses([...processes, newProcess]);
        setNewProcess({
            id: `P${processes.length + 2}`,
            arrival_time: 0,
            burst_time: 1,
            priority: 0,
        });
    };

    const removeProcess = (index) => {
        const updated = processes.filter((_, i) => i !== index);
        setProcesses(updated);
    };

    const updateProcess = (index, field, value) => {
        const updated = [...processes];
        updated[index] = { ...updated[index], [field]: parseInt(value) || 0 };
        setProcesses(updated);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Process Input</h3>
            <div className="space-y-4">
                <div className="grid grid-cols-5 gap-4 font-medium text-gray-600 text-sm">
                    <div>ID</div>
                    <div>Arrival</div>
                    <div>Burst</div>
                    <div>Priority</div>
                    <div></div>
                </div>

                {processes.map((p, index) => (
                    <div key={index} className="grid grid-cols-5 gap-4 items-center">
                        <input
                            type="text"
                            value={p.id}
                            onChange={(e) => {
                                const updated = [...processes];
                                updated[index].id = e.target.value;
                                setProcesses(updated);
                            }}
                            className="border rounded px-2 py-1 w-full"
                        />
                        <input
                            type="number"
                            value={p.arrival_time}
                            onChange={(e) => updateProcess(index, 'arrival_time', e.target.value)}
                            className="border rounded px-2 py-1 w-full"
                        />
                        <input
                            type="number"
                            value={p.burst_time}
                            onChange={(e) => updateProcess(index, 'burst_time', e.target.value)}
                            className="border rounded px-2 py-1 w-full"
                        />
                        <input
                            type="number"
                            value={p.priority}
                            onChange={(e) => updateProcess(index, 'priority', e.target.value)}
                            className="border rounded px-2 py-1 w-full"
                        />
                        <button
                            onClick={() => removeProcess(index)}
                            className="text-red-500 hover:text-red-700 flex justify-center"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}

                <div className="grid grid-cols-5 gap-4 items-center bg-gray-50 p-2 rounded">
                    <input
                        type="text"
                        value={newProcess.id}
                        onChange={(e) => setNewProcess({ ...newProcess, id: e.target.value })}
                        className="border rounded px-2 py-1 w-full"
                        placeholder="ID"
                    />
                    <input
                        type="number"
                        value={newProcess.arrival_time}
                        onChange={(e) => setNewProcess({ ...newProcess, arrival_time: parseInt(e.target.value) || 0 })}
                        className="border rounded px-2 py-1 w-full"
                        placeholder="AT"
                    />
                    <input
                        type="number"
                        value={newProcess.burst_time}
                        onChange={(e) => setNewProcess({ ...newProcess, burst_time: parseInt(e.target.value) || 0 })}
                        className="border rounded px-2 py-1 w-full"
                        placeholder="BT"
                    />
                    <input
                        type="number"
                        value={newProcess.priority}
                        onChange={(e) => setNewProcess({ ...newProcess, priority: parseInt(e.target.value) || 0 })}
                        className="border rounded px-2 py-1 w-full"
                        placeholder="Prio"
                    />
                    <button
                        onClick={addProcess}
                        className="flex items-center justify-center text-blue-600 hover:text-blue-800"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProcessInput;
