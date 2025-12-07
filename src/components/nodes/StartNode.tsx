import { Handle, Position, type NodeProps } from 'reactflow';
import type { StartNodeData } from '../../types/workflow';
import { Play } from 'lucide-react';

export const StartNode = ({ data, selected }: NodeProps<StartNodeData>) => {
    return (
        <div className={`w-64 shadow-md rounded-md bg-white border-2 ${selected ? 'border-blue-500' : 'border-gray-200'}`}>
            <div className="flex items-center bg-blue-50 p-2 rounded-t-md border-b border-gray-100">
                <div className="bg-blue-500 p-1 rounded text-white mr-2">
                    <Play size={16} />
                </div>
                <div className="font-bold text-sm text-gray-700">Start</div>
            </div>
            <div className="p-3">
                <div className="text-sm font-medium">{data.startTitle || 'Start Workflow'}</div>
                <div className="text-xs text-gray-500 mt-1">
                    {Object.keys(data.metadata || {}).length} metadata fields
                </div>
            </div>
            <Handle type="source" position={Position.Bottom} className="!w-4 !h-4 !bg-blue-500 !border-2 !border-white" />
        </div>
    );
};
