import React from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import BankersAlgorithm from './BankersAlgorithm';
import DeadlockDetection from './DeadlockDetection';
import RAGVisualizer from './RAGVisualizer';

const DeadlockLayout = () => {
    const location = useLocation();

    const tabs = [
        { path: '/deadlock/banker', label: "Banker's Algorithm" },
        { path: '/deadlock/detection', label: 'Deadlock Detection' },
        { path: '/deadlock/rag', label: 'RAG Visualizer' },
    ];

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Deadlock Handling</h1>
                <p className="text-gray-600 mt-2">Simulate deadlock avoidance, detection, and graph analysis.</p>
            </div>

            <div className="flex border-b border-gray-200 mb-6">
                {tabs.map((tab) => (
                    <Link
                        key={tab.path}
                        to={tab.path}
                        className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${location.pathname === tab.path
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        {tab.label}
                    </Link>
                ))}
            </div>

            <div className="animate-fade-in">
                <Routes>
                    <Route path="/" element={<Navigate to="banker" replace />} />
                    <Route path="banker" element={<BankersAlgorithm />} />
                    <Route path="detection" element={<DeadlockDetection />} />
                    <Route path="rag" element={<RAGVisualizer />} />
                </Routes>
            </div>
        </div>
    );
};

export default DeadlockLayout;
