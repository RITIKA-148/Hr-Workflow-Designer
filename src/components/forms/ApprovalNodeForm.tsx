import type { ApprovalNodeData } from '../../types/workflow';

interface ApprovalNodeFormProps {
    data: ApprovalNodeData;
    onChange: (data: Partial<ApprovalNodeData>) => void;
}

export const ApprovalNodeForm = ({ data, onChange }: ApprovalNodeFormProps) => {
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
                <label className="block text-sm font-medium text-gray-700">Approver Role</label>
                <select
                    value={data.approverRole || ''}
                    onChange={(e) => onChange({ approverRole: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                >
                    <option value="">Select Role</option>
                    <option value="manager">Manager</option>
                    <option value="hr">HR</option>
                    <option value="finance">Finance</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Auto-Approve Threshold ($)</label>
                <input
                    type="number"
                    value={data.autoApproveThreshold || ''}
                    onChange={(e) => onChange({ autoApproveThreshold: Number(e.target.value) })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                />
            </div>
        </div>
    );
};
