import React from 'react';

const FragmentationPanel = ({ stats }) => {
    if (!stats) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-orange-50 p-4 rounded border border-orange-100">
                <div className="text-sm text-orange-800 font-semibold mb-1">External Fragmentation</div>
                <div className="text-2xl font-bold text-orange-600">{stats.external_fragmentation_kb} KB</div>
                <div className="text-xs text-orange-700 mt-1">Total Free Space</div>
            </div>
            <div className="bg-teal-50 p-4 rounded border border-teal-100">
                <div className="text-sm text-teal-800 font-semibold mb-1">Internal Fragmentation</div>
                <div className="text-2xl font-bold text-teal-600">{stats.internal_fragmentation_kb} KB</div>
                <div className="text-xs text-teal-700 mt-1">Wasted in last blocks</div>
            </div>
            <div className="bg-indigo-50 p-4 rounded border border-indigo-100">
                <div className="text-sm text-indigo-800 font-semibold mb-1">Max Contiguous Free</div>
                <div className="text-2xl font-bold text-indigo-600">{stats.largest_contiguous_free_blocks} Blocks</div>
                <div className="text-xs text-indigo-700 mt-1">Largest hole available</div>
            </div>
        </div>
    );
};

export default FragmentationPanel;
