import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Layers, Lock, HardDrive, FileText, Disc, Home } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const links = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/cpu', label: 'CPU Scheduling', icon: Cpu },
        { path: '/sync', label: 'Synchronization', icon: Layers },
        { path: '/deadlock', label: 'Deadlock', icon: Lock },
        { path: '/memory', label: 'Page Replacement', icon: FileText },
        { path: '/disk', label: 'Disk Scheduling', icon: Disc },
        { path: '/filesystem', label: 'File System', icon: HardDrive },
    ];

    return (
        <nav className="bg-gray-900 text-white w-64 min-h-screen fixed left-0 top-0 p-4 border-r border-gray-800">
            <div className="text-2xl font-bold mb-8 flex items-center gap-2 px-2 text-blue-400">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-sm">OS</div>
                Simulator
            </div>
            <div className="space-y-1">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <Icon size={20} />
                            <span className="font-medium">{link.label}</span>
                        </Link>
                    );
                })}
            </div>

            <div className="absolute bottom-8 left-0 w-full px-6">
                <div className="text-xs text-gray-500 text-center">
                    OS Concept Simulator v1.0
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
