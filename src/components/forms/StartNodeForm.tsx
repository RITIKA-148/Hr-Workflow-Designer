import type { StartNodeData } from '../../types/workflow';

interface StartNodeFormProps {
    data: StartNodeData;
    onChange: (data: Partial<StartNodeData>) => void;
}

export const StartNodeForm = ({ data, onChange }: StartNodeFormProps) => {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Start Title</label>
                <input
                    type="text"
                    value={data.startTitle || ''}
                    onChange={(e) => onChange({ startTitle: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>
            {/* Metadata fields could be added here dynamically */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Metadata (JSON)</label>
                <textarea
                    value={JSON.stringify(data.metadata || {}, null, 2)}
                    onChange={(e) => {
                        try {
                            onChange({ metadata: JSON.parse(e.target.value) });
                        } catch (err) {
                            // Ignore invalid JSON while typing
                        }
                    }}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2 h-24 font-mono"
                />
            </div>
        </div>
    );
};
