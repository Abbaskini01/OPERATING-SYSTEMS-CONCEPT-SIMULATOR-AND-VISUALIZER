import React, { useState, useEffect } from 'react';
import { analyzeRAG } from '../../services/api';
import { Play, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const RAGVisualizer = () => {
    const [nodes, setNodes] = useState([
        { id: 'P1', type: 'process' },
        { id: 'P2', type: 'process' },
        { id: 'R1', type: 'resource' },
        { id: 'R2', type: 'resource' },
    ]);
    const [edges, setEdges] = useState([
        { source: 'P1', target: 'R1' },
        { source: 'R1', target: 'P2' },
        { source: 'P2', target: 'R2' },
        { source: 'R2', target: 'P1' }, // Cycle
    ]);

    const [result, setResult] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const handleAnalyze = async () => {
        try {
            const data = await analyzeRAG(nodes, edges);
            setResult(data);
            setCurrentStep(0);
            setIsPlaying(true);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        let interval;
        if (isPlaying && result && currentStep < result.steps.length - 1) {
            interval = setInterval(() => {
                setCurrentStep(prev => prev + 1);
            }, 1000);
        } else if (currentStep >= result?.steps.length - 1) {
            setIsPlaying(false);
        }
        return () => clearInterval(interval);
    }, [isPlaying, result, currentStep]);

    // Simple force-directed layout simulation or fixed circular layout for simplicity
    const getNodePos = (id, total, index) => {
        const angle = (index / total) * 2 * Math.PI;
        const radius = 150;
        return {
            x: Math.cos(angle) * radius + 200,
            y: Math.sin(angle) * radius + 200
        };
    };

    const nodePositions = nodes.reduce((acc, node, i) => {
        acc[node.id] = getNodePos(node.id, nodes.length, i);
        return acc;
    }, {});

    const step = result?.steps[currentStep];

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Resource Allocation Graph (RAG)</h2>

                <div className="flex gap-4 mb-6">
                    <button onClick={handleAnalyze} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 flex items-center gap-2">
                        <Play size={18} /> Analyze for Cycles
                    </button>
                    <button onClick={() => { setResult(null); setIsPlaying(false); }} className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50">
                        Reset
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Graph Editor */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-700">Graph Editor</h3>

                        <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="text-sm font-medium mb-2">Nodes</h4>
                            <div className="flex flex-wrap gap-2 mb-2">
                                {nodes.map((n, i) => (
                                    <div key={i} className={`px-2 py-1 rounded text-sm flex items-center gap-1 ${n.type === 'process' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                                        {n.id}
                                        <button onClick={() => setNodes(nodes.filter((_, idx) => idx !== i))} className="hover:text-red-500"><Trash2 size={12} /></button>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <input id="newNodeId" placeholder="ID (e.g. P3)" className="border rounded px-2 py-1 w-24 text-sm" />
                                <select id="newNodeType" className="border rounded px-2 py-1 text-sm">
                                    <option value="process">Process</option>
                                    <option value="resource">Resource</option>
                                </select>
                                <button
                                    onClick={() => {
                                        const id = document.getElementById('newNodeId').value;
                                        const type = document.getElementById('newNodeType').value;
                                        if (id) setNodes([...nodes, { id, type }]);
                                    }}
                                    className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="text-sm font-medium mb-2">Edges</h4>
                            <div className="space-y-1 mb-2 max-h-32 overflow-y-auto">
                                {edges.map((e, i) => (
                                    <div key={i} className="flex justify-between items-center text-sm bg-white px-2 py-1 rounded border">
                                        <span>{e.source} → {e.target}</span>
                                        <button onClick={() => setEdges(edges.filter((_, idx) => idx !== i))} className="text-red-500"><Trash2 size={14} /></button>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <select id="edgeSource" className="border rounded px-2 py-1 text-sm w-24">
                                    {nodes.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
                                </select>
                                <span>→</span>
                                <select id="edgeTarget" className="border rounded px-2 py-1 text-sm w-24">
                                    {nodes.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
                                </select>
                                <button
                                    onClick={() => {
                                        const s = document.getElementById('edgeSource').value;
                                        const t = document.getElementById('edgeTarget').value;
                                        if (s && t) setEdges([...edges, { source: s, target: t }]);
                                    }}
                                    className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Visualization */}
                    <div className="border border-gray-200 rounded-xl bg-white h-[400px] relative overflow-hidden flex items-center justify-center">
                        <svg width="400" height="400" viewBox="0 0 400 400">
                            <defs>
                                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                                    <polygon points="0 0, 10 3.5, 0 7" fill="#9CA3AF" />
                                </marker>
                                <marker id="arrowhead-highlight" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                                    <polygon points="0 0, 10 3.5, 0 7" fill="#EF4444" />
                                </marker>
                            </defs>

                            {/* Edges */}
                            {edges.map((edge, i) => {
                                const start = nodePositions[edge.source];
                                const end = nodePositions[edge.target];
                                if (!start || !end) return null;

                                const isHighlighted = step?.highlighted_edges.some(e => e.source === edge.source && e.target === edge.target);

                                return (
                                    <line
                                        key={i}
                                        x1={start.x}
                                        y1={start.y}
                                        x2={end.x}
                                        y2={end.y}
                                        stroke={isHighlighted ? "#EF4444" : "#9CA3AF"}
                                        strokeWidth={isHighlighted ? 3 : 2}
                                        markerEnd={isHighlighted ? "url(#arrowhead-highlight)" : "url(#arrowhead)"}
                                    />
                                );
                            })}

                            {/* Nodes */}
                            {nodes.map((node) => {
                                const pos = nodePositions[node.id];
                                if (!pos) return null;

                                const isHighlighted = step?.highlighted_nodes.includes(node.id);
                                const isCycle = result?.cycle_nodes.includes(node.id);

                                return (
                                    <g key={node.id} transform={`translate(${pos.x}, ${pos.y})`}>
                                        {node.type === 'process' ? (
                                            <circle
                                                r="20"
                                                fill={isCycle ? "#FECACA" : isHighlighted ? "#BFDBFE" : "white"}
                                                stroke={isCycle ? "#EF4444" : "#3B82F6"}
                                                strokeWidth="2"
                                            />
                                        ) : (
                                            <rect
                                                x="-20" y="-20" width="40" height="40"
                                                fill={isCycle ? "#FECACA" : isHighlighted ? "#BBF7D0" : "white"}
                                                stroke={isCycle ? "#EF4444" : "#22C55E"}
                                                strokeWidth="2"
                                            />
                                        )}
                                        <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#374151">
                                            {node.id}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>

                        {result && (
                            <div className="absolute bottom-4 left-4 bg-white/90 p-2 rounded border text-sm max-w-xs">
                                {step?.description}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RAGVisualizer;
