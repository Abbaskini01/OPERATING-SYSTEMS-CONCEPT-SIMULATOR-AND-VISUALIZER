import React from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import ProducerConsumer from './ProducerConsumer';
import ReadersWriters from './ReadersWriters';
import DiningPhilosophers from './DiningPhilosophers';

const SyncLayout = () => {
    const location = useLocation();

    const tabs = [
        { path: '/sync/producer-consumer', label: 'Producer Consumer' },
        { path: '/sync/readers-writers', label: 'Readers Writers' },
        { path: '/sync/dining-philosophers', label: 'Dining Philosophers' },
    ];

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Process Synchronization</h1>
                <p className="text-gray-600 mt-2">Visualize classic synchronization problems and concurrency control.</p>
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
                    <Route path="/" element={<Navigate to="producer-consumer" replace />} />
                    <Route path="producer-consumer" element={<ProducerConsumer />} />
                    <Route path="readers-writers" element={<ReadersWriters />} />
                    <Route path="dining-philosophers" element={<DiningPhilosophers />} />
                </Routes>
            </div>
        </div>
    );
};

export default SyncLayout;
