import React from 'react';

const MatrixInput = ({ label, matrix, setMatrix, rows, cols, readOnly = false }) => {
    const handleChange = (r, c, value) => {
        if (readOnly) return;
        const newMatrix = [...matrix];
        newMatrix[r] = [...newMatrix[r]];
        newMatrix[r][c] = parseInt(value) || 0;
        setMatrix(newMatrix);
    };

    return (
        <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">{label}</h4>
            <div className="overflow-x-auto">
                <div className="inline-block border border-gray-300 rounded-lg overflow-hidden">
                    {matrix.map((row, r) => (
                        <div key={r} className="flex border-b border-gray-200 last:border-b-0">
                            {row.map((val, c) => (
                                <input
                                    key={`${r}-${c}`}
                                    type="number"
                                    value={val}
                                    onChange={(e) => handleChange(r, c, e.target.value)}
                                    readOnly={readOnly}
                                    className={`w-12 h-10 text-center border-r border-gray-200 last:border-r-0 focus:outline-none focus:bg-blue-50 ${readOnly ? 'bg-gray-50 text-gray-500' : 'bg-white'
                                        }`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MatrixInput;
