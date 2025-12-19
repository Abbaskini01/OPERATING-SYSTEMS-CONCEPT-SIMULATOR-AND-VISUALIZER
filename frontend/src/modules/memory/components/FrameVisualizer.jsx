import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FrameVisualizer = ({ frames, currentReference, fault, pointerIndex }) => {
    return (
        <div className="flex flex-col items-center">
            <div className="mb-4 flex items-center gap-2">
                <span className="text-gray-600 font-medium">Current Page Request:</span>
                <div className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold text-white shadow-md ${fault ? 'bg-red-500' : 'bg-green-500'}`}>
                    {currentReference}
                </div>
                <span className={`text-sm font-bold ${fault ? 'text-red-600' : 'text-green-600'}`}>
                    {fault ? 'MISS' : 'HIT'}
                </span>
            </div>

            <div className="flex gap-4">
                {frames.map((page, index) => (
                    <div key={index} className="relative">
                        <div className="w-16 h-20 border-2 border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 overflow-hidden relative">
                            <AnimatePresence mode='wait'>
                                {page !== null && (
                                    <motion.div
                                        key={page} // Key change triggers animation
                                        initial={{ y: -20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: 20, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-2xl font-bold text-gray-800"
                                    >
                                        {page}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="text-center text-xs text-gray-500 mt-1">Frame {index}</div>

                        {/* Clock Pointer Indicator */}
                        {pointerIndex === index && (
                            <motion.div
                                layoutId="clock-pointer"
                                className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-blue-600"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 5v14M5 12l7-7 7 7" />
                                </svg>
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FrameVisualizer;
