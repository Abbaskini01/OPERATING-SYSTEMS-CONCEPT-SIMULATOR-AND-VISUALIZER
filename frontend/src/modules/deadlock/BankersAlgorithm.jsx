import React, { useState } from 'react';
import { solveBanker } from '../../services/api';
import MatrixInput from './components/MatrixInput';
import { Play, RotateCcw, CheckCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const BankersAlgorithm = () => {
    const [numP, setNumP] = useState(5);
    const [numR, setNumR] = useState(3);

    const [allocation, setAllocation] = useState([
        [0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]
    ]);
    const [maxMatrix, setMaxMatrix] = useState([
        [7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]
    ]);
    const [available, setAvailable] = useState([3, 3, 2]);

    const [result, setResult] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);

    const handleSolve = async () => {
        try {
            const data = await solveBanker(allocation, maxMatrix, available);
            setResult(data);
            setCurrentStep(0);
        } catch (error) {
            console.error(error);
        }
    };

    const updateDimensions = (p, r) => {
        setNumP(p);
        setNumR(r);
        setAllocation(Array(p).fill().map(() => Array(r).fill(0)));
        setMaxMatrix(Array(p).fill().map(() => Array(r).fill(0)));
        setAvailable(Array(r).fill(0));
        setResult(null);
    };

    const step = result?.steps[currentStep];

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Banker's Algorithm</h2>

                <div className="flex gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Processes</label>
                        <input type="number" value={numP} onChange={(e) => updateDimensions(parseInt(e.target.value) || 1, numR)} className="border rounded px-2 py-1 w-20" min="1" max="10" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Resources</label>
                        <input type="number" value={numR} onChange={(e) => updateDimensions(numP, parseInt(e.target.value) || 1)} className="border rounded px-2 py-1 w-20" min="1" max="5" />
                    </div>
                    <button onClick={handleSolve} className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 self-end h-9">Calculate Safe Sequence</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <MatrixInput label="Allocation" matrix={allocation} setMatrix={setAllocation} rows={numP} cols={numR} />
                    <MatrixInput label="Max" matrix={maxMatrix} setMatrix={setMaxMatrix} rows={numP} cols={numR} />
                    <div>
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Available</h4>
                        <div className="flex border border-gray-300 rounded-lg overflow-hidden w-max">
                            {available.map((val, i) => (
                                <input
                                    key={i}
                                    type="number"
                                    value={val}
                                    onChange={(e) => {
                                        const newAvail = [...available];
                                        newAvail[i] = parseInt(e.target.value) || 0;
                                        setAvailable(newAvail);
                                    }}
                                    className="w-12 h-10 text-center border-r border-gray-200 last:border-r-0 focus:outline-none focus:bg-blue-50"
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {result && (
                    <div className="mt-8 border-t pt-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Simulation Step {currentStep + 1} / {result.steps.length}</h3>
                            <div className="flex gap-2">
                                <button onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} className="px-3 py-1 bg-gray-100 rounded">Prev</button>
                                <button onClick={() => setCurrentStep(Math.min(result.steps.length - 1, currentStep + 1))} className="px-3 py-1 bg-gray-100 rounded">Next</button>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg mb-4 font-mono text-sm">
                            {step.description}
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="font-semibold mb-2">Work (Available Resources)</h4>
                                <div className="flex gap-2">
                                    {step.work.map((w, i) => (
                                        <div key={i} className="w-10 h-10 bg-blue-100 flex items-center justify-center rounded font-bold text-blue-700">{w}</div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">Safe Sequence So Far</h4>
                                <div className="flex gap-2">
                                    {step.safe_sequence.map((p, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-10 h-10 bg-green-100 flex items-center justify-center rounded font-bold text-green-700"
                                        >
                                            P{p}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {currentStep === result.steps.length - 1 && (
                            <div className={`mt-6 p-4 rounded-lg flex items-center gap-3 ${result.is_safe ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                                {result.is_safe ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
                                <span className="font-bold text-lg">{result.is_safe ? "SAFE STATE" : "UNSAFE STATE - Deadlock Possible"}</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BankersAlgorithm;
