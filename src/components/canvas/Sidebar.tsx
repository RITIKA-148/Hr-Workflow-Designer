import type { DragEvent } from 'react';
import type { NodeType } from '../../types/workflow';
import { Play, ClipboardList, CheckCircle, Zap, Flag } from 'lucide-react';

export const Sidebar = () => {
    const onDragStart = (event: DragEvent, nodeType: NodeType) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-4 h-full">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Nodes</h2>
            <div className="text-xs text-gray-500 mb-4">Drag nodes to the canvas</div>

            <div
                className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded cursor-grab hover:shadow-md transition-shadow"
                onDragStart={(event) => onDragStart(event, 'start')}
                draggable
            >
                <Play size={16} className="text-blue-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Start Node</span>
            </div>

            <div
                className="flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded cursor-grab hover:shadow-md transition-shadow"
                onDragStart={(event) => onDragStart(event, 'task')}
                draggable
            >
                <ClipboardList size={16} className="text-yellow-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Task Node</span>
            </div>

            <div
                className="flex items-center p-3 bg-purple-50 border border-purple-200 rounded cursor-grab hover:shadow-md transition-shadow"
                onDragStart={(event) => onDragStart(event, 'approval')}
                draggable
            >
                <CheckCircle size={16} className="text-purple-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Approval Node</span>
            </div>

            <div
                className="flex items-center p-3 bg-green-50 border border-green-200 rounded cursor-grab hover:shadow-md transition-shadow"
                onDragStart={(event) => onDragStart(event, 'automated')}
                draggable
            >
                <Zap size={16} className="text-green-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Automated Step</span>
            </div>

            <div
                className="flex items-center p-3 bg-red-50 border border-red-200 rounded cursor-grab hover:shadow-md transition-shadow"
                onDragStart={(event) => onDragStart(event, 'end')}
                draggable
            >
                <Flag size={16} className="text-red-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">End Node</span>
            </div>
        </aside>
    );
};
