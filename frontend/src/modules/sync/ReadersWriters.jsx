import React, { useState, useEffect } from 'react';
import { solveReadersWriters } from '../../services/api';
import SemaphoreDisplay from './components/SemaphoreDisplay';
import LogPanel from './components/LogPanel';
import { Play, Pause, SkipForward, RotateCcw, BookOpen, PenTool, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ReadersWriters = () => {
    const [steps, setSteps] = useState(20);
    const [simulation, setSimulation] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSimulate = async () => {
        setLoading(true);
        try {
            const data = await solveReadersWriters(steps);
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

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <BookOpen className="text-purple-600" /> Readers-Writers Problem
                </h2>

                <div className="flex flex-wrap gap-4 items-end mb-6">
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
                        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50"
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

                        <SemaphoreDisplay semaphores={{
                            Mutex: currentState.mutex,
                            RW_Mutex: currentState.rw_mutex,
                            ReadCount: currentState.read_count
                        }} />

                        <div className="flex justify-around items-center bg-gray-50 p-12 rounded-xl border border-gray-200 relative min-h-[300px]">

                            {/* Readers Area */}
                            <div className="flex flex-col items-center w-1/3">
                                <h3 className="font-semibold text-gray-500 mb-4">Active Readers</h3>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    <AnimatePresence>
                                        {Array.from({ length: currentState.active_readers }).map((_, i) => (
                                            <motion.div
                                                key={`reader-${i}`}
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0, opacity: 0 }}
                                                className="bg-blue-100 p-2 rounded-full border border-blue-300"
                                            >
                                                <BookOpen size={24} className="text-blue-600" />
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                    {currentState.active_readers === 0 && <span className="text-gray-300 italic">None</span>}
                                </div>
                            </div>

                            {/* Shared Resource */}
                            <motion.div
                                animate={{
                                    scale: currentState.resource_state !== 'idle' ? 1.1 : 1,
                                    boxShadow: currentState.resource_state === 'writing' ? '0 0 20px rgba(239, 68, 68, 0.5)' :
                                        currentState.resource_state === 'reading' ? '0 0 20px rgba(59, 130, 246, 0.5)' : 'none'
                                }}
                                className={`flex flex-col items-center justify-center w-32 h-32 rounded-full border-4 z-10 bg-white ${currentState.resource_state === 'writing' ? 'border-red-500' :
                                        currentState.resource_state === 'reading' ? 'border-blue-500' : 'border-gray-300'
                                    }`}
                            >
                                <Database size={40} className={
                                    currentState.resource_state === 'writing' ? 'text-red-500' :
                                        currentState.resource_state === 'reading' ? 'text-blue-500' : 'text-gray-400'
                                } />
                                <span className="font-bold mt-1 uppercase text-xs">{currentState.resource_state}</span>
                            </motion.div>

                            {/* Writers Area */}
                            <div className="flex flex-col items-center w-1/3">
                                <h3 className="font-semibold text-gray-500 mb-4">Active Writer</h3>
                                <div className="flex justify-center h-12">
                                    <AnimatePresence>
                                        {currentState.active_writers > 0 ? (
                                            <motion.div
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0, opacity: 0 }}
                                                className="bg-red-100 p-2 rounded-full border border-red-300"
                                            >
                                                <PenTool size={24} className="text-red-600" />
                                            </motion.div>
                                        ) : (
                                            <span className="text-gray-300 italic self-center">None</span>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                        </div>

                        <LogPanel logs={simulation.steps} currentStep={currentStep} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReadersWriters;
