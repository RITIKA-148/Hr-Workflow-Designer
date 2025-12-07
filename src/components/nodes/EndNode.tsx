import { Handle, Position, type NodeProps } from 'reactflow';
import type { EndNodeData } from '../../types/workflow';
import { Flag } from 'lucide-react';

export const EndNode = ({ data, selected }: NodeProps<EndNodeData>) => {
    return (
        <div className={`w-64 shadow-md rounded-md bg-white border-2 ${selected ? 'border-blue-500' : 'border-gray-200'}`}>
            <Handle type="target" position={Position.Top} className="!w-4 !h-4 !bg-red-500 !border-2 !border-white" />

            <div className="flex items-center bg-red-50 p-2 rounded-t-md border-b border-gray-100">
                <div className="bg-red-500 p-1 rounded text-white mr-2">
                    <Flag size={16} />
                </div>
                <div className="font-bold text-sm text-gray-700">End</div>
            </div>

            <div className="p-3">
                <div className="text-sm font-medium">{data.endMessage || 'Workflow Ends'}</div>
            </div>
        </div>
    );
};
