import React, { useState, useEffect } from 'react';
import { solveDiningPhilosophers } from '../../services/api';
import LogPanel from './components/LogPanel';
import { Play, Pause, SkipForward, RotateCcw, Utensils } from 'lucide-react';
import { motion } from 'framer-motion';

const DiningPhilosophers = () => {
    const [philosophersCount, setPhilosophersCount] = useState(5);
    const [steps, setSteps] = useState(20);
    const [simulation, setSimulation] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSimulate = async () => {
        setLoading(true);
        try {
            const data = await solveDiningPhilosophers(philosophersCount, steps);
            setSimulation(data);
            setCurrentStep(0);
            setIsPlaying(false);
        } catch (error) {
            console.error("Simulation failed", error);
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

    const currentState = simulation?.steps[currentStep]?.state;

    // Calculate positions for circular table
    const getPosition = (index, total) => {
        const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
        const radius = 120; // px
        return {
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
        };
    };

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Utensils className="text-orange-600" /> Dining Philosophers Problem
                </h2>

                <div className="flex flex-wrap gap-4 items-end mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Philosophers</label>
                        <input
                            type="number"
                            value={philosophersCount}
                            onChange={(e) => setPhilosophersCount(parseInt(e.target.value) || 5)}
                            className="border rounded px-3 py-2 w-24"
                            min="3"
                            max="7"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Steps</label>
                        <input
                            type="number"
                            value={steps}
                            onChange={(e) => setSteps(parseInt(e.target.value) || 1)}
                            className="border rounded px-3 py-2 w-24"
                            min="5"
                            max="50"
                        />
                    </div>
                    <button
                        onClick={handleSimulate}
                        disabled={loading}
                        className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 disabled:opacity-50"
                    >
                        {loading ? 'Loading...' : 'Start Simulation'}
                    </button>
                </div>

                {simulation && currentState && (
                    <div className="space-y-6">
                        <div className="flex gap-2 mb-4">
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
                            >
                                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                                {isPlaying ? 'Pause' : 'Play'}
                            </button>
                            <button
                                onClick={() => setCurrentStep(prev => Math.min(prev + 1, simulation.steps.length - 1))}
                                className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
                                disabled={isPlaying || currentStep >= simulation.steps.length - 1}
                            >
                                <SkipForward size={18} /> Step
                            </button>
                            <button
                                onClick={() => { setIsPlaying(false); setCurrentStep(0); }}
                                className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
                            >
                                <RotateCcw size={18} /> Reset
                            </button>
                        </div>

                        <div className="flex justify-center items-center bg-gray-50 p-12 rounded-xl border border-gray-200 min-h-[400px]">
                            <div className="relative w-[300px] h-[300px] flex items-center justify-center">
                                {/* Table */}
                                <div className="absolute w-40 h-40 rounded-full bg-amber-100 border-4 border-amber-200 shadow-inner z-0"></div>

                                {/* Philosophers */}
                                {currentState.philosophers.map((p, i) => {
                                    const pos = getPosition(i, philosophersCount);
                                    const statusColors = {
                                        thinking: 'bg-gray-200 border-gray-400 text-gray-600',
                                        hungry: 'bg-red-100 border-red-500 text-red-600',
                                        eating: 'bg-green-100 border-green-500 text-green-600',
                                    };

                                    return (
                                        <motion.div
                                            key={p.id}
                                            animate={{
                                                scale: p.status === 'eating' ? 1.1 : 1,
                                                x: pos.x,
                                                y: pos.y
                                            }}
                                            className={`absolute w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center shadow-md z-10 ${statusColors[p.status]}`}
                                        >
                                            <span className="font-bold text-lg">P{p.id}</span>
                                            <span className="text-[10px] uppercase font-semibold">{p.status}</span>
                                        </motion.div>
                                    );
                                })}

                                {/* Forks (Simplified visualization - just showing availability near philosophers) */}
                                {/* In a more complex view, we'd place forks between philosophers */}
                            </div>
                        </div>

                        <LogPanel logs={simulation.steps} currentStep={currentStep} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default DiningPhilosophers;
