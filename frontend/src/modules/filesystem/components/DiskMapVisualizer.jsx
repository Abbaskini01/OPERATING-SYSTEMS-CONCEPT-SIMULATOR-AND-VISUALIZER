import React from 'react';
import { motion } from 'framer-motion';

const DiskMapVisualizer = ({ diskState, algorithm }) => {
    if (!diskState) return null;

    const { blocks, total_blocks } = diskState;

    // Generate colors for files
    const fileColors = {};
    const colors = ['bg-blue-400', 'bg-green-400', 'bg-purple-400', 'bg-yellow-400', 'bg-pink-400', 'bg-indigo-400', 'bg-red-400'];
    let colorIdx = 0;

    blocks.forEach(block => {
        if (block.owner && !fileColors[block.owner]) {
            fileColors[block.owner] = colors[colorIdx % colors.length];
            colorIdx++;
        }
    });

    return (
        <div className="mt-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Disk Map ({total_blocks} Blocks)</h4>
            <div className="grid grid-cols-8 md:grid-cols-12 lg:grid-cols-16 gap-1 border p-2 rounded bg-gray-50">
                {blocks.map((block) => {
                    const isAllocated = !!block.owner;
                    const isIndex = block.is_index_block;
                    const colorClass = isAllocated ? fileColors[block.owner] : 'bg-gray-200';

                    return (
                        <motion.div
                            key={block.block_id}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={`aspect-square rounded-sm flex items-center justify-center text-[10px] relative group ${colorClass} ${isIndex ? 'border-2 border-black' : ''}`}
                        >
                            <span className="text-white/80 font-mono">{block.block_id}</span>

                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 hidden group-hover:block bg-black text-white text-xs p-1 rounded z-10 whitespace-nowrap">
                                Block {block.block_id}
                                {isAllocated && <><br />Owner: {block.owner}</>}
                                {isIndex && <><br />Index Block</>}
                                {block.next_block !== null && <><br />Next: {block.next_block}</>}
                            </div>

                            {/* Linked Pointer Arrow (Simplified) */}
                            {algorithm === 'linked' && block.next_block !== null && (
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    {/* Drawing arrows between grid items is complex in pure CSS/HTML without SVG overlay. 
                      For this visualizer, we'll just show a small indicator or rely on the tooltip. 
                      A full SVG overlay would be better for a production app. */}
                                    <span className="text-white font-bold">→</span>
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-4">
                {Object.entries(fileColors).map(([file, color]) => (
                    <div key={file} className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded ${color}`}></div>
                        <span className="text-sm text-gray-600">{file}</span>
                    </div>
                ))}
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gray-200"></div>
                    <span className="text-sm text-gray-600">Free</span>
                </div>
                {algorithm === 'indexed' && (
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-black bg-gray-100"></div>
                        <span className="text-sm text-gray-600">Index Block</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DiskMapVisualizer;
