import React from 'react';
import { motion } from 'framer-motion';

const HeadVisualizer = ({ headPosition, maxCylinder, requests, servicedRequest, lastMovement }) => {
    // Calculate percentage position
    const getPos = (val) => (val / maxCylinder) * 100;

    return (
        <div className="relative h-32 w-full bg-gray-100 rounded-lg border border-gray-300 mt-8 mb-4">
            {/* Cylinder Axis */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-400 transform -translate-y-1/2"></div>

            {/* Ticks (simplified) */}
            {[0, 25, 50, 75, 100].map(pct => (
                <div key={pct} className="absolute top-1/2 h-4 w-0.5 bg-gray-400 transform -translate-y-1/2" style={{ left: `${pct}%` }}>
                    <span className="absolute top-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-500">{Math.round((pct / 100) * maxCylinder)}</span>
                </div>
            ))}

            {/* Requests Markers */}
            {requests.map((req, i) => (
                <div
                    key={i}
                    className="absolute top-1/2 w-2 h-2 bg-blue-300 rounded-full transform -translate-y-1/2 -translate-x-1/2"
                    style={{ left: `${getPos(req)}%` }}
                ></div>
            ))}

            {/* Disk Head */}
            <motion.div
                className="absolute top-1/2 w-6 h-10 bg-blue-600 rounded shadow-lg border-2 border-white z-10 flex items-center justify-center transform -translate-y-1/2 -translate-x-1/2"
                animate={{ left: `${getPos(headPosition)}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
                <div className="w-1 h-6 bg-white/30 rounded-full"></div>
            </motion.div>

            {/* Current Position Label */}
            <motion.div
                className="absolute top-0 transform -translate-x-1/2 -translate-y-full mb-2 bg-gray-800 text-white text-xs px-2 py-1 rounded"
                animate={{ left: `${getPos(headPosition)}%` }}
            >
                {headPosition}
            </motion.div>

            {/* Serviced Indicator */}
            {servicedRequest !== null && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute top-1/2 w-8 h-8 border-4 border-green-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 pointer-events-none"
                    style={{ left: `${getPos(servicedRequest)}%` }}
                />
            )}
        </div>
    );
};

export default HeadVisualizer;
