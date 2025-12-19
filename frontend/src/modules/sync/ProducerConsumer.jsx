import React, { useState, useEffect } from 'react';
import { solveProducerConsumer } from '../../services/api';
import SemaphoreDisplay from './components/SemaphoreDisplay';
import LogPanel from './components/LogPanel';
import { Play, Pause, SkipForward, RotateCcw, Package, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const ProducerConsumer = () => {
    const [bufferSize, setBufferSize] = useState(5);
    const [steps, setSteps] = useState(20);
    const [simulation, setSimulation] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSimulate = async () => {
        setLoading(true);
        try {
            const data = await solveProducerConsumer(bufferSize, steps);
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
                    <Package className="text-blue-600" /> Producer-Consumer Problem
                </h2>

                <div className="flex flex-wrap gap-4 items-end mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Buffer Size</label>
                        <input
                            type="number"
                            value={bufferSize}
                            onChange={(e) => setBufferSize(parseInt(e.target.value) || 1)}
                            className="border rounded px-3 py-2 w-24"
                            min="1"
                            max="10"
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
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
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
                            Empty: currentState.empty,
                            Full: currentState.full
                        }} />

                        <div className="flex justify-between items-center bg-gray-50 p-8 rounded-xl border border-gray-200 relative overflow-hidden">
                            {/* Producer */}
                            <motion.div
                                animate={{ scale: currentState.producer_state === 'producing' ? 1.1 : 1 }}
                                className={`flex flex-col items-center p-4 rounded-lg transition-colors ${currentState.producer_state === 'producing' ? 'bg-green-100 border-green-500 border-2' : 'bg-white border'
                                    }`}
                            >
                                <Package size={48} className={currentState.producer_state === 'producing' ? 'text-green-600' : 'text-gray-400'} />
                                <span className="font-bold mt-2">Producer</span>
                                <span className="text-xs uppercase mt-1">{currentState.producer_state}</span>
                            </motion.div>

                            {/* Buffer */}
                            <div className="flex gap-2 p-4 bg-gray-200 rounded-lg shadow-inner">
                                {currentState.buffer.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ scale: 0.8, opacity: 0.5 }}
                                        animate={{ scale: item ? 1 : 0.9, opacity: item ? 1 : 0.5 }}
                                        className={`w-12 h-12 flex items-center justify-center rounded font-bold text-white shadow-sm ${item ? 'bg-blue-500' : 'bg-gray-300'
                                            }`}
                                    >
                                        {item || ''}
                                    </motion.div>
                                ))}
                            </div>

                            {/* Consumer */}
                            <motion.div
                                animate={{ scale: currentState.consumer_state === 'consuming' ? 1.1 : 1 }}
                                className={`flex flex-col items-center p-4 rounded-lg transition-colors ${currentState.consumer_state === 'consuming' ? 'bg-orange-100 border-orange-500 border-2' : 'bg-white border'
                                    }`}
                            >
                                <ShoppingCart size={48} className={currentState.consumer_state === 'consuming' ? 'text-orange-600' : 'text-gray-400'} />
                                <span className="font-bold mt-2">Consumer</span>
                                <span className="text-xs uppercase mt-1">{currentState.consumer_state}</span>
                            </motion.div>
                        </div>

                        <LogPanel logs={simulation.steps} currentStep={currentStep} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProducerConsumer;
