import type { EndNodeData } from '../../types/workflow';

interface EndNodeFormProps {
    data: EndNodeData;
    onChange: (data: Partial<EndNodeData>) => void;
}

export const EndNodeForm = ({ data, onChange }: EndNodeFormProps) => {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">End Message</label>
                <textarea
                    value={data.endMessage || ''}
                    onChange={(e) => onChange({ endMessage: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>
            <div className="flex items-center">
                <input
                    type="checkbox"
                    checked={data.showSummary || false}
                    onChange={(e) => onChange({ showSummary: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-900">Show Summary</label>
            </div>
        </div>
    );
};
