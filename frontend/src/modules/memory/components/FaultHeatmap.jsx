import React from 'react';

const FaultHeatmap = ({ timeline, currentStep }) => {
    return (
        <div className="mt-8">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Fault Timeline</h4>
            <div className="flex flex-wrap gap-1">
                {timeline.map((isFault, index) => (
                    <div
                        key={index}
                        className={`w-6 h-8 rounded-sm flex items-center justify-center text-[10px] transition-all duration-300 ${index === currentStep
                                ? 'ring-2 ring-blue-500 transform scale-110 z-10'
                                : 'opacity-80'
                            } ${isFault ? 'bg-red-400 text-white' : 'bg-green-400 text-white'
                            }`}
                        title={`Step ${index + 1}: ${isFault ? 'Fault' : 'Hit'}`}
                    >
                        {index + 1}
                    </div>
                ))}
            </div>
            <div className="flex gap-4 mt-2 text-xs text-gray-500">
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-400 rounded-sm"></div> Page Fault</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-400 rounded-sm"></div> Page Hit</div>
            </div>
        </div>
    );
};

export default FaultHeatmap;
