import { useState } from 'react';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';
import { mockApi } from '../../api/mockApi';
import { validateWorkflow } from '../../utils/validation';
import type { SimulationStep } from '../../types/workflow';
import { PlayCircle, AlertTriangle, CheckCircle, XCircle, Loader } from 'lucide-react';

export const SimulationPanel = () => {
    const { nodes, edges } = useWorkflowStore();
    const [logs, setLogs] = useState<SimulationStep[]>([]);
    const [isRunning, setIsRunning] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const runSimulation = async () => {
        setErrors([]);
        setLogs([]);

        // Validate first
        const validation = validateWorkflow(nodes, edges);
        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        setIsRunning(true);
        try {
            const steps = await mockApi.simulateWorkflow(nodes, edges);
            setLogs(steps);
        } catch (error) {
            setErrors(['Simulation failed due to an API error.']);
        } finally {
            setIsRunning(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-50 flex items-center"
            >
                <PlayCircle className="mr-2" />
                Simulate Workflow
            </button>
        );
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg h-80 flex flex-col z-50 transition-transform transform translate-y-0">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                <h3 className="font-bold text-gray-800 flex items-center">
                    <PlayCircle className="mr-2 text-blue-600" />
                    Workflow Simulation
                </h3>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={runSimulation}
                        disabled={isRunning}
                        className={`px-4 py-2 rounded text-white text-sm font-medium ${isRunning ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {isRunning ? (
                            <span className="flex items-center">
                                <Loader className="animate-spin mr-2" size={16} /> Running...
                            </span>
                        ) : (
                            'Run Simulation'
                        )}
                    </button>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-gray-500 hover:text-gray-700 p-2"
                    >
                        Close
                    </button>
                </div>
            </div>

            <div className="flex-grow overflow-auto p-4 flex gap-4">
                {/* Validation Errors */}
                {errors.length > 0 && (
                    <div className="w-1/3 bg-red-50 border border-red-200 rounded p-4">
                        <h4 className="text-red-800 font-bold mb-2 flex items-center">
                            <AlertTriangle size={16} className="mr-2" /> Validation Errors
                        </h4>
                        <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                            {errors.map((err, idx) => (
                                <li key={idx}>{err}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Execution Logs */}
                <div className={`flex-grow ${errors.length > 0 ? 'w-2/3' : 'w-full'}`}>
                    {logs.length === 0 && !isRunning && errors.length === 0 ? (
                        <div className="text-center text-gray-500 mt-10">
                            Click "Run Simulation" to test your workflow.
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {logs.map((step) => (
                                <div
                                    key={step.stepId}
                                    className={`p-3 rounded border flex items-center ${step.status === 'success'
                                        ? 'bg-green-50 border-green-200'
                                        : 'bg-red-50 border-red-200'
                                        }`}
                                >
                                    <div className="mr-3">
                                        {step.status === 'success' ? (
                                            <CheckCircle className="text-green-500" size={20} />
                                        ) : (
                                            <XCircle className="text-red-500" size={20} />
                                        )}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-gray-900">
                                            Step {step.stepId}: {step.nodeType} Node
                                        </div>
                                        <div className="text-xs text-gray-600">{step.message}</div>
                                        <div className="text-xs text-gray-400 mt-1">{step.timestamp}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
