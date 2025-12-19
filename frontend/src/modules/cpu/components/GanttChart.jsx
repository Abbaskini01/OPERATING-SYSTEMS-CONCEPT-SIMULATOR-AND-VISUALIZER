import React from 'react';
import { motion } from 'framer-motion';

const GanttChart = ({ ganttChart }) => {
    if (!ganttChart || ganttChart.length === 0) return null;

    const totalDuration = ganttChart[ganttChart.length - 1].end;

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mt-6 overflow-x-auto">
            <h3 className="text-lg font-semibold mb-4">Gantt Chart</h3>
            <div className="flex h-16 w-full relative min-w-[600px] bg-gray-100 rounded overflow-hidden">
                {ganttChart.map((slice, index) => {
                    const width = ((slice.end - slice.start) / totalDuration) * 100;
                    return (
                        <motion.div
                            key={index}
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: `${width}%`, opacity: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="h-full border-r border-white flex items-center justify-center text-white font-bold relative group"
                            style={{
                                backgroundColor: getColor(slice.process_id),
                            }}
                        >
                            <span className="z-10 text-sm shadow-sm">{slice.process_id}</span>

                            {/* Tooltip */}
                            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                                Time: {slice.start} - {slice.end}
                            </div>

                            {/* Time markers */}
                            <div className="absolute bottom-0 left-0 text-gray-600 text-[10px] transform translate-y-full pt-1">
                                {slice.start}
                            </div>
                            {index === ganttChart.length - 1 && (
                                <div className="absolute bottom-0 right-0 text-gray-600 text-[10px] transform translate-y-full pt-1">
                                    {slice.end}
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>
            <div className="h-6"></div> {/* Spacer for time labels */}
        </div>
    );
};

// Helper to generate consistent colors
const getColor = (id) => {
    const colors = [
        '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
        '#EC4899', '#6366F1', '#14B8A6', '#F97316', '#06B6D4'
    ];
    const num = parseInt(id.replace(/\D/g, '')) || 0;
    return colors[num % colors.length];
};

export default GanttChart;
