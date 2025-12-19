import React, { useState, useEffect } from 'react';
import { runFileAllocation } from '../../services/api';
import DiskMapVisualizer from './components/DiskMapVisualizer';
import FragmentationPanel from './components/FragmentationPanel';
import { Play, Plus, Trash2, HardDrive, FileText, Settings } from 'lucide-react';

const FileSystemAllocation = () => {
    const [diskSize, setDiskSize] = useState(512);
    const [blockSize, setBlockSize] = useState(32);
    const [algorithm, setAlgorithm] = useState("contiguous");
    const [policy, setPolicy] = useState("firstFit");

    const [files, setFiles] = useState([
        { name: "A.txt", size_kb: 100 },
        { name: "B.img", size_kb: 200 },
        { name: "C.doc", size_kb: 50 }
    ]);
    const [newFileName, setNewFileName] = useState("");
    const [newFileSize, setNewFileSize] = useState("");

    const [simulation, setSimulation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const handleAddFile = () => {
        if (newFileName && newFileSize) {
            setFiles([...files, { name: newFileName, size_kb: parseInt(newFileSize) }]);
            setNewFileName("");
            setNewFileSize("");
        }
    };

    const handleRemoveFile = (index) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    const handleRun = async () => {
        setLoading(true);
        try {
            const options = { allocationPolicy: policy };
            const data = await runFileAllocation(algorithm, diskSize, blockSize, files, options);
            setSimulation(data);
            setCurrentStep(data.steps.length - 1); // Jump to end for now, or 0 for playback
            setIsPlaying(false);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">File Allocation Methods</h1>
                <p className="text-gray-600 mt-2">Simulate Contiguous, Linked, and Indexed allocation strategies.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-6">
                    {/* Configuration Panel */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Settings size={18} /> Disk Config
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Disk Size (KB)</label>
                                <input type="number" value={diskSize} onChange={(e) => setDiskSize(parseInt(e.target.value))} className="w-full border rounded px-3 py-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Block Size (KB)</label>
                                <input type="number" value={blockSize} onChange={(e) => setBlockSize(parseInt(e.target.value))} className="w-full border rounded px-3 py-2" />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Algorithm</label>
                            <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} className="w-full border rounded px-3 py-2">
                                <option value="contiguous">Contiguous Allocation</option>
                                <option value="linked">Linked Allocation</option>
                                <option value="indexed">Indexed Allocation</option>
                            </select>
                        </div>

                        {algorithm === "contiguous" && (
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Policy</label>
                                <select value={policy} onChange={(e) => setPolicy(e.target.value)} className="w-full border rounded px-3 py-2">
                                    <option value="firstFit">First Fit</option>
                                    <option value="bestFit">Best Fit</option>
                                    <option value="worstFit">Worst Fit</option>
                                </select>
                            </div>
                        )}
                    </div>

                    {/* File List */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <FileText size={18} /> File Queue
                        </h3>

                        <div className="flex gap-2 mb-4">
                            <input
                                placeholder="Name (e.g. D.txt)"
                                value={newFileName}
                                onChange={(e) => setNewFileName(e.target.value)}
                                className="flex-1 border rounded px-2 py-1 text-sm"
                            />
                            <input
                                type="number"
                                placeholder="Size (KB)"
                                value={newFileSize}
                                onChange={(e) => setNewFileSize(e.target.value)}
                                className="w-20 border rounded px-2 py-1 text-sm"
                            />
                            <button onClick={handleAddFile} className="bg-blue-600 text-white p-1 rounded hover:bg-blue-700">
                                <Plus size={18} />
                            </button>
                        </div>

                        <div className="space-y-2 max-h-60 overflow-y-auto">
                            {files.map((file, i) => (
                                <div key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded border border-gray-200 text-sm">
                                    <span className="font-medium">{file.name}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-gray-500">{file.size_kb} KB</span>
                                        <button onClick={() => handleRemoveFile(i)} className="text-red-500 hover:text-red-700">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {files.length === 0 && <div className="text-gray-400 text-center text-sm py-2">No files added</div>}
                        </div>

                        <button
                            onClick={handleRun}
                            disabled={loading || files.length === 0}
                            className="w-full mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2"
                        >
                            <Play size={16} /> Allocate Files
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-8">
                    {simulation ? (
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 min-h-[500px]">
                            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                <HardDrive className="text-blue-600" /> Allocation Result
                            </h3>

                            <FragmentationPanel stats={simulation.fragmentation} />

                            {simulation.failed_files.length > 0 && (
                                <div className="mb-6 bg-red-50 border border-red-200 p-4 rounded text-red-800">
                                    <h4 className="font-bold flex items-center gap-2 mb-1">
                                        <Trash2 size={16} /> Allocation Failed for:
                                    </h4>
                                    <ul className="list-disc list-inside">
                                        {simulation.failed_files.map(f => <li key={f}>{f}</li>)}
                                    </ul>
                                    <p className="text-sm mt-2">Try compacting or changing the allocation policy.</p>
                                </div>
                            )}

                            <DiskMapVisualizer diskState={simulation.final_disk_state} algorithm={algorithm} />

                            <div className="mt-6">
                                <h4 className="text-sm font-semibold text-gray-700 mb-2">Allocation Log</h4>
                                <div className="bg-gray-900 text-gray-300 p-4 rounded-lg font-mono text-sm h-48 overflow-y-auto">
                                    {simulation.steps.map((step, i) => (
                                        <div key={i} className="mb-1">
                                            <span className="text-gray-500 mr-2">[{i}]</span>
                                            {step.description}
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
                            <h3 className="text-xl font-medium text-gray-800 mb-2">Ready to Allocate</h3>
                            <p className="text-gray-500 max-w-md">
                                Configure disk parameters and add files to simulate allocation.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FileSystemAllocation;
