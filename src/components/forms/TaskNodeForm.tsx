import type { TaskNodeData } from '../../types/workflow';

interface TaskNodeFormProps {
    data: TaskNodeData;
    onChange: (data: Partial<TaskNodeData>) => void;
}

export const TaskNodeForm = ({ data, onChange }: TaskNodeFormProps) => {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Task Title</label>
                <input
                    type="text"
                    value={data.title || ''}
                    onChange={(e) => onChange({ title: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                    value={data.description || ''}
                    onChange={(e) => onChange({ description: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Assignee</label>
                <input
                    type="text"
                    value={data.assignee || ''}
                    onChange={(e) => onChange({ assignee: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Due Date</label>
                <input
                    type="date"
                    value={data.dueDate || ''}
                    onChange={(e) => onChange({ dueDate: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>
        </div>
    );
};
