import React from 'react';

const SemaphoreDisplay = ({ semaphores }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {Object.entries(semaphores).map(([name, value]) => (
                <div key={name} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col items-center">
                    <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">{name}</div>
                    <div className="text-2xl font-bold text-blue-600">{value}</div>
                </div>
            ))}
        </div>
    );
};

export default SemaphoreDisplay;
