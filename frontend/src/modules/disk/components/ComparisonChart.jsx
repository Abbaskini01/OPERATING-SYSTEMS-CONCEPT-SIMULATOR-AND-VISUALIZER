import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ComparisonChart = ({ results }) => {
    if (!results || results.length === 0) return null;

    return (
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md border border-gray-100 h-80">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Algorithm Comparison</h4>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={results}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="algorithm" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total_seek" fill="#3B82F6" name="Total Seek Distance" />
                    <Bar dataKey="avg_seek" fill="#10B981" name="Avg Seek Time" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ComparisonChart;
