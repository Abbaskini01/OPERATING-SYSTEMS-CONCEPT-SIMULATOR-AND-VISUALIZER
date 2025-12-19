import React, { useEffect, useRef } from 'react';

const LogPanel = ({ logs, currentStep }) => {
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs, currentStep]);

    return (
        <div className="bg-gray-900 text-green-400 p-4 rounded-lg shadow-md h-64 overflow-y-auto font-mono text-sm" ref={scrollRef}>
            <div className="mb-2 text-gray-500 border-b border-gray-700 pb-1">System Log</div>
            {logs.map((log, index) => (
                <div
                    key={index}
                    className={`py-1 ${index === currentStep ? 'bg-gray-800 text-white font-bold px-2 -mx-2 rounded' : 'opacity-80'}`}
                >
                    <span className="text-gray-500 mr-2">[{index}]</span>
                    {log.description}
                </div>
            ))}
            {logs.length === 0 && <div className="text-gray-600 italic">Ready to start simulation...</div>}
        </div>
    );
};

export default LogPanel;
