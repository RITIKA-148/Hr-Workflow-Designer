import { useWorkflowStore } from '../../hooks/useWorkflowStore';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedNodeForm } from './AutomatedNodeForm';
import { EndNodeForm } from './EndNodeForm';
import { X } from 'lucide-react';

export const NodeConfigPanel = () => {
    const { selectedNode, updateNodeData, setSelectedNode } = useWorkflowStore();

    if (!selectedNode) {
        return (
            <aside className="w-80 bg-white border-l border-gray-200 p-4 h-full">
                <div className="text-center text-gray-500 mt-10">
                    Select a node to configure
                </div>
            </aside>
        );
    }

    const handleChange = (data: any) => {
        updateNodeData(selectedNode.id, data);
    };

    const renderForm = () => {
        switch (selectedNode.type) {
            case 'start':
                return <StartNodeForm data={selectedNode.data as any} onChange={handleChange} />;
            case 'task':
                return <TaskNodeForm data={selectedNode.data as any} onChange={handleChange} />;
            case 'approval':
                return <ApprovalNodeForm data={selectedNode.data as any} onChange={handleChange} />;
            case 'automated':
                return <AutomatedNodeForm data={selectedNode.data as any} onChange={handleChange} />;
            case 'end':
                return <EndNodeForm data={selectedNode.data as any} onChange={handleChange} />;
            default:
                return <div>Unknown node type</div>;
        }
    };

    return (
        <aside className="w-80 bg-white border-l border-gray-200 h-full flex flex-col">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <h2 className="font-bold text-gray-800">Configuration</h2>
                <button onClick={() => setSelectedNode(null)} className="text-gray-500 hover:text-gray-700">
                    <X size={20} />
                </button>
            </div>
            <div className="p-4 overflow-y-auto flex-grow">
                <div className="mb-4">
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                        Node ID
                    </label>
                    <div className="text-sm font-mono bg-gray-100 p-2 rounded text-gray-600 truncate">
                        {selectedNode.id}
                    </div>
                </div>
                {renderForm()}
            </div>
        </aside>
    );
};
