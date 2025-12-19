import React, { useState } from 'react';
import ProcessInput from './components/ProcessInput';
import GanttChart from './components/GanttChart';
import StatsTable from './components/StatsTable';
import { solveCpuScheduling } from '../../services/api';
import { Play, RotateCcw } from 'lucide-react';

const CpuScheduling = () => {
    const [processes, setProcesses] = useState([
        { id: 'P1', arrival_time: 0, burst_time: 4, priority: 1 },
        { id: 'P2', arrival_time: 1, burst_time: 3, priority: 2 },
        { id: 'P3', arrival_time: 2, burst_time: 1, priority: 3 },
    ]);
    const [algorithm, setAlgorithm] = useState('fcfs');
    const [quantum, setQuantum] = useState(2);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSolve = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await solveCpuScheduling(algorithm, processes, quantum);
            setResult(data);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || 'An error occurred while simulating.');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setError(null);
    };

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">CPU Scheduling Simulator</h1>
                <p className="text-gray-600 mt-2">Visualize how different CPU scheduling algorithms handle process execution.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4">Configuration</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Algorithm</label>
                                <select
                                    value={algorithm}
                                    onChange={(e) => setAlgorithm(e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="fcfs">First Come First Serve (FCFS)</option>
                                    <option value="sjf">Shortest Job First (SJF)</option>
                                    <option value="srtf">Shortest Remaining Time First (SRTF)</option>
                                    <option value="rr">Round Robin (RR)</option>
                                    <option value="priority">Priority Scheduling</option>
                                </select>
                            </div>

                            {algorithm === 'rr' && (
                                <div className="animate-fade-in">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Time Quantum</label>
                                    <input
                                        type="number"
                                        value={quantum}
                                        onChange={(e) => setQuantum(parseInt(e.target.value) || 1)}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        min="1"
                                    />
                                </div>
                            )}

                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={handleSolve}
                                    disabled={loading}
                                    className="flex-1 bg-blue-600 text-white py-2.5 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50 transition-colors font-medium shadow-sm"
                                >
                                    {loading ? 'Simulating...' : <><Play size={18} /> Simulate</>}
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="px-4 py-2.5 border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700 transition-colors"
                                    title="Reset Results"
                                >
                                    <RotateCcw size={18} />
                                </button>
                            </div>

                            {error && (
                                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md border border-red-100 mt-2">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>

                    <ProcessInput processes={processes} setProcesses={setProcesses} />
                </div>

                <div className="lg:col-span-8">
                    {result ? (
                        <div className="animate-fade-in space-y-6">
                            <GanttChart ganttChart={result.gantt_chart} />
                            <StatsTable
                                results={result.processes}
                                avgWaiting={result.avg_waiting_time}
                                avgTurnaround={result.avg_turnaround_time}
                            />
                        </div>
                    ) : (
                        <div className="bg-white p-12 rounded-lg shadow-md border border-gray-100 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                            <div className="bg-blue-50 p-4 rounded-full mb-4">
                                <Play size={32} className="text-blue-500" />
                            </div>
                            <h3 className="text-xl font-medium text-gray-800 mb-2">Ready to Simulate</h3>
                            <p className="text-gray-500 max-w-md">
                                Configure your processes and algorithm on the left, then click "Simulate" to see the Gantt chart and detailed statistics.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CpuScheduling;
