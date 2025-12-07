import { useEffect, useState } from 'react';
import type { AutomatedNodeData, AutomationAction } from '../../types/workflow';
import { mockApi } from '../../api/mockApi';

interface AutomatedNodeFormProps {
    data: AutomatedNodeData;
    onChange: (data: Partial<AutomatedNodeData>) => void;
}

export const AutomatedNodeForm = ({ data, onChange }: AutomatedNodeFormProps) => {
    const [automations, setAutomations] = useState<AutomationAction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        mockApi.getAutomations().then((actions) => {
            setAutomations(actions);
            setLoading(false);
        });
    }, []);

    const selectedAction = automations.find((a) => a.id === data.actionId);

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                    type="text"
                    value={data.title || ''}
                    onChange={(e) => onChange({ title: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Action</label>
                {loading ? (
                    <div className="text-sm text-gray-500">Loading actions...</div>
                ) : (
                    <select
                        value={data.actionId || ''}
                        onChange={(e) => onChange({ actionId: e.target.value, actionParams: {} })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                    >
                        <option value="">Select Action</option>
                        {automations.map((action) => (
                            <option key={action.id} value={action.id}>
                                {action.label}
                            </option>
                        ))}
                    </select>
                )}
            </div>

            {selectedAction && (
                <div className="border-t pt-4 mt-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Action Parameters</h4>
                    {selectedAction.params.map((param) => (
                        <div key={param} className="mb-2">
                            <label className="block text-xs font-medium text-gray-500 capitalize">{param}</label>
                            <input
                                type="text"
                                value={data.actionParams?.[param] || ''}
                                onChange={(e) =>
                                    onChange({
                                        actionParams: { ...data.actionParams, [param]: e.target.value },
                                    })
                                }
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs border p-2"
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
