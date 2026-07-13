import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const solveCpuScheduling = async (algorithm, processes, quantum) => {
    const response = await api.post('/cpu/solve', {
        algorithm,
        processes,
        quantum,
    });
    return response.data;
};

export const solveProducerConsumer = async (bufferSize, steps) => {
    const response = await api.post('/sync/producer-consumer', { buffer_size: bufferSize, steps });
    return response.data;
};

export const solveReadersWriters = async (steps) => {
    const response = await api.post('/sync/readers-writers', { steps });
    return response.data;
};

export const solveDiningPhilosophers = async (philosophers, steps) => {
    const response = await api.post('/sync/dining-philosophers', { philosophers, steps });
    return response.data;
};

export const solveBanker = async (allocation, maxMatrix, available) => {
    const response = await api.post('/deadlock/banker', {
        allocation,
        max_matrix: maxMatrix,
        available
    });
    return response.data;
};

export const detectDeadlock = async (allocation, requestMatrix, available) => {
    const response = await api.post('/deadlock/detection', {
        allocation,
        request_matrix: requestMatrix,
        available
    });
    return response.data;
};

export const analyzeRAG = async (nodes, edges) => {
    const response = await api.post('/deadlock/rag', { nodes, edges });
    return response.data;
};

export const runPageReplacement = async (algorithm, frames, referenceString) => {
    const response = await api.post('/memory/page-replacement/run', {
        algorithm,
        frames,
        reference_string: referenceString
    });
    return response.data;
};

export const comparePageReplacement = async (algorithms, frames, referenceString) => {
    const response = await api.post('/memory/page-replacement/compare', {
        algorithms,
        frames,
        reference_string: referenceString
    });
    return response.data;
};

export const runDiskScheduling = async (algorithm, headStart, requests, maxCylinder, direction) => {
    const response = await api.post('/disk/schedule/run', {
        algorithm,
        head_start: headStart,
        requests,
        max_cylinder: maxCylinder,
        direction
    });
    return response.data;
};

export const compareDiskScheduling = async (algorithms, headStart, requests, maxCylinder, direction) => {
    const response = await api.post('/disk/schedule/compare', {
        algorithms,
        head_start: headStart,
        requests,
        max_cylinder: maxCylinder,
        direction
    });
    return response.data;
};

export const runFileAllocation = async (algorithm, diskSize, blockSize, files, options) => {
    const response = await api.post('/filesystem/allocate/run', {
        algorithm,
        disk_size_kb: diskSize,
        block_size_kb: blockSize,
        files,
        options
    });
    return response.data;
};
