import { Handle, Position, type NodeProps } from 'reactflow';
import type { TaskNodeData } from '../../types/workflow';
import { ClipboardList, User } from 'lucide-react';

export const TaskNode = ({ data, selected }: NodeProps<TaskNodeData>) => {
    return (
        <div className={`w-64 shadow-md rounded-md bg-white border-2 ${selected ? 'border-blue-500' : 'border-gray-200'}`}>
            <Handle type="target" position={Position.Top} className="!w-4 !h-4 !bg-yellow-500 !border-2 !border-white" />

            <div className="flex items-center bg-yellow-50 p-2 rounded-t-md border-b border-gray-100">
                <div className="bg-yellow-500 p-1 rounded text-white mr-2">
                    <ClipboardList size={16} />
                </div>
                <div className="font-bold text-sm text-gray-700">Task</div>
            </div>

            <div className="p-3">
                <div className="text-sm font-medium">{data.title || 'New Task'}</div>
                {data.assignee && (
                    <div className="flex items-center text-xs text-gray-500 mt-2">
                        <User size={12} className="mr-1" />
                        {data.assignee}
                    </div>
                )}
                {data.dueDate && (
                    <div className="text-xs text-red-500 mt-1">Due: {data.dueDate}</div>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="!w-4 !h-4 !bg-yellow-500 !border-2 !border-white" />
        </div>
    );
};
