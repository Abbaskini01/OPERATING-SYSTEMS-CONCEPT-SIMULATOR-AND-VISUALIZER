import React, { useState, useEffect } from 'react';
import { runPageReplacement, comparePageReplacement } from '../../services/api';
import FrameVisualizer from './components/FrameVisualizer';
import FaultHeatmap from './components/FaultHeatmap';
import ComparisonChart from './components/ComparisonChart';
import { Play, Pause, SkipForward, RotateCcw, BarChart2, Layers } from 'lucide-react';

const PageReplacement = () => {
    const [frames, setFrames] = useState(3);
    const [refStringInput, setRefStringInput] = useState("7 0 1 2 0 3 0 4 2 3 0 3 2");
    const [algorithm, setAlgorithm] = useState("FIFO");

    const [simulation, setSimulation] = useState(null);
    const [comparison, setComparison] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showComparison, setShowComparison] = useState(false);

    const parseRefString = (str) => {
        return str.trim().split(/[\s,]+/).map(n => parseInt(n)).filter(n => !isNaN(n));
    };

    const handleRun = async () => {
        setLoading(true);
        try {
            const refs = parseRefString(refStringInput);
            const data = await runPageReplacement(algorithm, frames, refs);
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
            const refs = parseRefString(refStringInput);
            const data = await comparePageReplacement(["FIFO", "LRU", "OPT", "Clock"], frames, refs);
            setComparison(data.results);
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
            }, 1000);
        } else if (currentStep >= simulation?.steps.length - 1) {
            setIsPlaying(false);
        }
        return () => clearInterval(interval);
    }, [isPlaying, simulation, currentStep]);

    const step = simulation?.steps[currentStep];

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Page Replacement Algorithms</h1>
                <p className="text-gray-600 mt-2">Visualize memory management and page fault handling.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4">Configuration</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Reference String</label>
                                <textarea
                                    value={refStringInput}
                                    onChange={(e) => setRefStringInput(e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 h-24 font-mono text-sm"
                                    placeholder="e.g. 7 0 1 2 0 3 0 4 2 3 0 3 2"
                                />
                                <div className="flex gap-2 mt-2">
                                    <button onClick={() => setRefStringInput("7 0 1 2 0 3 0 4 2 3 0 3 2")} className="text-xs text-blue-600 hover:underline">Sample 1</button>
                                    <button onClick={() => setRefStringInput("1 2 3 2 1 5 1 2 3 4")} className="text-xs text-blue-600 hover:underline">Sample 2</button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Frames</label>
                                <input
                                    type="number"
                                    value={frames}
                                    onChange={(e) => setFrames(parseInt(e.target.value) || 3)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                                    min="1"
                                    max="10"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Algorithm</label>
                                <select
                                    value={algorithm}
                                    onChange={(e) => setAlgorithm(e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                                >
                                    <option value="FIFO">FIFO</option>
                                    <option value="LRU">LRU</option>
                                    <option value="OPT">Optimal (OPT)</option>
                                    <option value="Clock">Clock (Second Chance)</option>
                                </select>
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
                                    <Layers className="text-blue-600" /> {algorithm} Simulation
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

                            <div className="flex justify-center mb-8">
                                <FrameVisualizer
                                    frames={step.frames_state}
                                    currentReference={step.current_reference}
                                    fault={step.fault}
                                    pointerIndex={step.pointer_index}
                                />
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg mb-6 text-center text-gray-700 font-medium">
                                {step.description}
                            </div>

                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <div className="bg-red-50 p-4 rounded border border-red-100 text-center">
                                    <div className="text-2xl font-bold text-red-600">{simulation.total_faults}</div>
                                    <div className="text-xs text-red-800 uppercase font-bold">Total Faults</div>
                                </div>
                                <div className="bg-green-50 p-4 rounded border border-green-100 text-center">
                                    <div className="text-2xl font-bold text-green-600">{simulation.steps.length - simulation.total_faults}</div>
                                    <div className="text-xs text-green-800 uppercase font-bold">Total Hits</div>
                                </div>
                                <div className="bg-blue-50 p-4 rounded border border-blue-100 text-center">
                                    <div className="text-2xl font-bold text-blue-600">
                                        {((1 - (simulation.total_faults / simulation.steps.length)) * 100).toFixed(1)}%
                                    </div>
                                    <div className="text-xs text-blue-800 uppercase font-bold">Hit Ratio</div>
                                </div>
                            </div>

                            <FaultHeatmap timeline={simulation.fault_timeline} currentStep={currentStep} />
                        </div>
                    ) : (
                        <div className="bg-white p-12 rounded-lg shadow-md border border-gray-100 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                            <div className="bg-blue-50 p-4 rounded-full mb-4">
                                <Layers size={32} className="text-blue-500" />
                            </div>
                            <h3 className="text-xl font-medium text-gray-800 mb-2">Ready to Simulate</h3>
                            <p className="text-gray-500 max-w-md">
                                Enter a reference string and select an algorithm to visualize page replacement.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PageReplacement;
