import React from 'react';

const SeekStats = ({ totalSeek, avgSeek, currentSeek, steps }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded border border-blue-100">
                <div className="text-sm text-blue-800 font-semibold mb-1">Current Seek Distance</div>
                <div className="text-2xl font-bold text-blue-600">{currentSeek}</div>
            </div>
            <div className="bg-purple-50 p-4 rounded border border-purple-100">
                <div className="text-sm text-purple-800 font-semibold mb-1">Total Seek Distance</div>
                <div className="text-2xl font-bold text-purple-600">{totalSeek}</div>
            </div>
            <div className="bg-green-50 p-4 rounded border border-green-100">
                <div className="text-sm text-green-800 font-semibold mb-1">Avg Seek / Request</div>
                <div className="text-2xl font-bold text-green-600">{avgSeek.toFixed(2)}</div>
            </div>
        </div>
    );
};

export default SeekStats;
