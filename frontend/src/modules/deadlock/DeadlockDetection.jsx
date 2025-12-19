import React, { useState } from 'react';
import { detectDeadlock } from '../../services/api';
import MatrixInput from './components/MatrixInput';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const DeadlockDetection = () => {
    const [numP, setNumP] = useState(5);
    const [numR, setNumR] = useState(3);

    const [allocation, setAllocation] = useState([
        [0, 1, 0], [2, 0, 0], [3, 0, 3], [2, 1, 1], [0, 0, 2]
    ]);
    const [requestMatrix, setRequestMatrix] = useState([
        [0, 0, 0], [2, 0, 2], [0, 0, 0], [1, 0, 0], [0, 0, 2]
    ]);
    const [available, setAvailable] = useState([0, 0, 0]);

    const [result, setResult] = useState(null);

    const handleDetect = async () => {
        try {
            const data = await detectDeadlock(allocation, requestMatrix, available);
            setResult(data);
        } catch (error) {
            console.error(error);
        }
    };

    const updateDimensions = (p, r) => {
        setNumP(p);
        setNumR(r);
        setAllocation(Array(p).fill().map(() => Array(r).fill(0)));
        setRequestMatrix(Array(p).fill().map(() => Array(r).fill(0)));
        setAvailable(Array(r).fill(0));
        setResult(null);
    };

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Deadlock Detection</h2>

                <div className="flex gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Processes</label>
                        <input type="number" value={numP} onChange={(e) => updateDimensions(parseInt(e.target.value) || 1, numR)} className="border rounded px-2 py-1 w-20" min="1" max="10" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Resources</label>
                        <input type="number" value={numR} onChange={(e) => updateDimensions(numP, parseInt(e.target.value) || 1)} className="border rounded px-2 py-1 w-20" min="1" max="5" />
                    </div>
                    <button onClick={handleDetect} className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 self-end h-9">Detect Deadlock</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <MatrixInput label="Allocation" matrix={allocation} setMatrix={setAllocation} rows={numP} cols={numR} />
                    <MatrixInput label="Request" matrix={requestMatrix} setMatrix={setRequestMatrix} rows={numP} cols={numR} />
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
                        <div className={`p-6 rounded-lg flex flex-col items-center gap-4 ${result.is_deadlocked ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
                            {result.is_deadlocked ? (
                                <>
                                    <AlertTriangle size={48} className="text-red-600" />
                                    <div className="text-center">
                                        <h3 className="text-2xl font-bold text-red-800 mb-2">Deadlock Detected!</h3>
                                        <p className="text-red-700">The following processes are deadlocked:</p>
                                        <div className="flex gap-2 justify-center mt-3">
                                            {result.deadlocked_processes.map(p => (
                                                <span key={p} className="bg-red-200 text-red-800 px-3 py-1 rounded-full font-bold">P{p}</span>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <CheckCircle size={48} className="text-green-600" />
                                    <div className="text-center">
                                        <h3 className="text-2xl font-bold text-green-800">No Deadlock Detected</h3>
                                        <p className="text-green-700">The system is currently in a safe state.</p>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="mt-6">
                            <h4 className="font-semibold mb-2 text-gray-700">Detection Log</h4>
                            <div className="bg-gray-900 text-gray-300 p-4 rounded-lg font-mono text-sm h-48 overflow-y-auto">
                                {result.steps.map((step, i) => (
                                    <div key={i} className="mb-1">
                                        <span className="text-gray-500 mr-2">[{i}]</span>
                                        {step.description}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DeadlockDetection;
