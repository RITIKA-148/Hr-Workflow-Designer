import { Handle, Position, type NodeProps } from 'reactflow';
import type { AutomatedNodeData } from '../../types/workflow';
import { Zap } from 'lucide-react';

export const AutomatedNode = ({ data, selected }: NodeProps<AutomatedNodeData>) => {
    return (
        <div className={`w-64 shadow-md rounded-md bg-white border-2 ${selected ? 'border-blue-500' : 'border-gray-200'}`}>
            <Handle type="target" position={Position.Top} className="!w-4 !h-4 !bg-green-500 !border-2 !border-white" />

            <div className="flex items-center bg-green-50 p-2 rounded-t-md border-b border-gray-100">
                <div className="bg-green-500 p-1 rounded text-white mr-2">
                    <Zap size={16} />
                </div>
                <div className="font-bold text-sm text-gray-700">Automation</div>
            </div>

            <div className="p-3">
                <div className="text-sm font-medium">{data.title || 'Automated Action'}</div>
                <div className="text-xs text-gray-500 mt-1">
                    Action: {data.actionId || 'None'}
                </div>
            </div>

            <Handle type="source" position={Position.Bottom} className="!w-4 !h-4 !bg-green-500 !border-2 !border-white" />
        </div>
    );
};
