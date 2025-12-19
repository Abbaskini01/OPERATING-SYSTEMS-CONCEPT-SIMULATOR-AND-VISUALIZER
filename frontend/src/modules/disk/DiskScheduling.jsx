import React, { useState, useEffect } from 'react';
import { runDiskScheduling, compareDiskScheduling } from '../../services/api';
import HeadVisualizer from './components/HeadVisualizer';
import SeekStats from './components/SeekStats';
import ComparisonChart from './components/ComparisonChart';
import { Play, Pause, SkipForward, RotateCcw, BarChart2, HardDrive } from 'lucide-react';

const DiskScheduling = () => {
    const [headStart, setHeadStart] = useState(50);
    const [requestsInput, setRequestsInput] = useState("95 180 34 119 11 123 62 64");
    const [maxCylinder, setMaxCylinder] = useState(199);
    const [algorithm, setAlgorithm] = useState("FCFS");
    const [direction, setDirection] = useState("right");

    const [simulation, setSimulation] = useState(null);
    const [comparison, setComparison] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showComparison, setShowComparison] = useState(false);

    const parseRequests = (str) => {
        return str.trim().split(/[\s,]+/).map(n => parseInt(n)).filter(n => !isNaN(n));
    };

    const handleRun = async () => {
        setLoading(true);
        try {
            const reqs = parseRequests(requestsInput);
            const data = await runDiskScheduling(algorithm, headStart, reqs, maxCylinder, direction);
            setSimulation(data);
            setCurrentStep(0);
            setIsPlaying(false);
            setShowComparison(false);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCompare = async () => {
        setLoading(true);
        try {
            const reqs = parseRequests(requestsInput);
            const data = await compareDiskScheduling(["FCFS", "SSTF", "SCAN", "C-SCAN"], headStart, reqs, maxCylinder, direction);
            setComparison(data);
            setShowComparison(true);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let interval;
        if (isPlaying && simulation && currentStep < simulation.steps.length - 1) {
            interval = setInterval(() => {
                setCurrentStep(prev => prev + 1);
            }, 800); // Slightly faster for disk
        } else if (currentStep >= simulation?.steps.length - 1) {
            setIsPlaying(false);
        }
        return () => clearInterval(interval);
    }, [isPlaying, simulation, currentStep]);

    const step = simulation?.steps[currentStep];

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Disk Scheduling Algorithms</h1>
                <p className="text-gray-600 mt-2">Visualize disk head movement and seek time optimization.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4">Configuration</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Request Queue</label>
                                <textarea
                                    value={requestsInput}
                                    onChange={(e) => setRequestsInput(e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 h-24 font-mono text-sm"
                                    placeholder="e.g. 95 180 34 119 11 123 62 64"
                                />
                                <div className="flex gap-2 mt-2">
                                    <button onClick={() => { setRequestsInput("95 180 34 119 11 123 62 64"); setHeadStart(50); }} className="text-xs text-blue-600 hover:underline">Sample 1</button>
                                    <button onClick={() => { setRequestsInput("10 20 30 40 60 70"); setHeadStart(50); }} className="text-xs text-blue-600 hover:underline">Sample 2</button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Head Start</label>
                                    <input
                                        type="number"
                                        value={headStart}
                                        onChange={(e) => setHeadStart(parseInt(e.target.value) || 0)}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Max Cylinder</label>
                                    <input
                                        type="number"
                                        value={maxCylinder}
                                        onChange={(e) => setMaxCylinder(parseInt(e.target.value) || 199)}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Algorithm</label>
                                    <select
                                        value={algorithm}
                                        onChange={(e) => setAlgorithm(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                                    >
                                        <option value="FCFS">FCFS</option>
                                        <option value="SSTF">SSTF</option>
                                        <option value="SCAN">SCAN</option>
                                        <option value="C-SCAN">C-SCAN</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Direction</label>
                                    <select
                                        value={direction}
                                        onChange={(e) => setDirection(e.target.value)}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                                    >
                                        <option value="right">Right (Increasing)</option>
                                        <option value="left">Left (Decreasing)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    onClick={handleRun}
                                    disabled={loading}
                                    className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
                                >
                                    <Play size={16} /> Simulate
                                </button>
                                <button
                                    onClick={handleCompare}
                                    disabled={loading}
                                    className="flex-1 bg-purple-600 text-white py-2 rounded hover:bg-purple-700 flex items-center justify-center gap-2"
                                >
                                    <BarChart2 size={16} /> Compare
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8">
                    {showComparison && comparison ? (
                        <ComparisonChart results={comparison} />
                    ) : simulation && step ? (
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 min-h-[500px]">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                    <HardDrive className="text-blue-600" /> {algorithm} Simulation
                                </h3>
                                <div className="flex gap-2">
                                    <button onClick={() => setIsPlaying(!isPlaying)} className="p-2 bg-gray-100 rounded hover:bg-gray-200">
                                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                                    </button>
                                    <button onClick={() => setCurrentStep(Math.min(simulation.steps.length - 1, currentStep + 1))} className="p-2 bg-gray-100 rounded hover:bg-gray-200">
                                        <SkipForward size={20} />
                                    </button>
                                    <button onClick={() => { setIsPlaying(false); setCurrentStep(0); }} className="p-2 bg-gray-100 rounded hover:bg-gray-200">
                                        <RotateCcw size={20} />
                                    </button>
                                </div>
                            </div>

                            <HeadVisualizer
                                headPosition={step.head_position_after}
                                maxCylinder={maxCylinder}
                                requests={parseRequests(requestsInput)}
                                servicedRequest={step.serviced_request}
                                lastMovement={step.movement_distance}
                            />

                            <div className="bg-gray-50 p-4 rounded-lg mb-6 text-center text-gray-700 font-medium">
                                {step.description}
                            </div>

                            <SeekStats
                                totalSeek={simulation.total_seek_distance}
                                avgSeek={simulation.average_seek_per_request}
                                currentSeek={step.cumulative_seek}
                                steps={simulation.steps}
                            />

                            <div className="mt-6">
                                <h4 className="text-sm font-semibold text-gray-700 mb-2">Service Order</h4>
                                <div className="flex flex-wrap gap-2">
                                    {simulation.service_order.map((req, i) => (
                                        <div key={i} className={`px-3 py-1 rounded-full text-sm font-medium ${step.serviced_request === req && simulation.steps.findIndex(s => s.serviced_request === req) <= currentStep
                                                ? 'bg-green-100 text-green-800 ring-2 ring-green-500'
                                                : simulation.steps.findIndex(s => s.serviced_request === req) <= currentStep
                                                    ? 'bg-gray-200 text-gray-700'
                                                    : 'bg-gray-100 text-gray-400'
                                            }`}>
                                            {req}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white p-12 rounded-lg shadow-md border border-gray-100 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                            <div className="bg-blue-50 p-4 rounded-full mb-4">
                                <HardDrive size={32} className="text-blue-500" />
                            </div>
                            <h3 className="text-xl font-medium text-gray-800 mb-2">Ready to Simulate</h3>
                            <p className="text-gray-500 max-w-md">
                                Enter disk requests and select an algorithm to visualize head movement.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DiskScheduling;
