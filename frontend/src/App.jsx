import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CpuScheduling from './modules/cpu/CpuScheduling';
import SyncLayout from './modules/sync/SyncLayout';
import DeadlockLayout from './modules/deadlock/DeadlockLayout';
import PageReplacement from './modules/memory/PageReplacement';
import DiskScheduling from './modules/disk/DiskScheduling';
import FileSystemAllocation from './modules/filesystem/FileSystemAllocation';

const Home = () => (
  <div className="p-12 max-w-4xl mx-auto">
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-12 rounded-2xl shadow-xl mb-12">
      <h1 className="text-5xl font-bold mb-6">OS Concept Simulator</h1>
      <p className="text-xl opacity-90 leading-relaxed">
        Interactive visualizations for core Operating System algorithms.
        Explore CPU scheduling, synchronization, deadlocks, memory management, and more.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
        <h3 className="text-xl font-bold mb-2 text-gray-800">Interactive Learning</h3>
        <p className="text-gray-600">Input your own data and see how algorithms process it in real-time.</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
        <h3 className="text-xl font-bold mb-2 text-gray-800">Visual Analytics</h3>
        <p className="text-gray-600">Gantt charts, graphs, and animations help you understand the internal mechanics.</p>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex bg-gray-50 min-h-screen font-sans text-gray-900">
        <Navbar />
        <main className="ml-64 flex-1 transition-all duration-300">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cpu" element={<CpuScheduling />} />
            <Route path="/sync/*" element={<SyncLayout />} />
            <Route path="/deadlock/*" element={<DeadlockLayout />} />
            <Route path="/memory" element={<PageReplacement />} />
            <Route path="/disk" element={<DiskScheduling />} />
            <Route path="/filesystem" element={<FileSystemAllocation />} />
            {/* Other routes will be added here */}
            <Route path="*" element={<div className="p-8">Module not implemented yet</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
