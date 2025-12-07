import type { AutomationAction, SimulationStep, WorkflowNode } from '../types/workflow';
import type { Edge } from 'reactflow';

const MOCK_AUTOMATIONS: AutomationAction[] = [
    { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
    { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
    { id: 'slack_notify', label: 'Slack Notification', params: ['channel', 'message'] },
    { id: 'update_db', label: 'Update Database', params: ['table', 'recordId', 'data'] },
];

export const mockApi = {
    getAutomations: async (): Promise<AutomationAction[]> => {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        return MOCK_AUTOMATIONS;
    },

    simulateWorkflow: async (nodes: WorkflowNode[], edges: Edge[]): Promise<SimulationStep[]> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const steps: SimulationStep[] = [];
        let currentStepId = 1;

        // Simple simulation logic: find start node, then traverse
        const startNode = nodes.find((n) => n.type === 'start');

        if (!startNode) {
            return [{
                stepId: 0,
                nodeId: 'error',
                nodeType: 'system',
                status: 'failed',
                message: 'No Start Node found',
                timestamp: new Date().toISOString(),
            }];
        }

        // BFS/Traversal simulation
        const queue = [startNode];
        const visited = new Set<string>();

        while (queue.length > 0) {
            const currentNode = queue.shift()!;

            if (visited.has(currentNode.id)) continue;
            visited.add(currentNode.id);

            steps.push({
                stepId: currentStepId++,
                nodeId: currentNode.id,
                nodeType: currentNode.type || 'unknown',
                status: 'success',
                message: `Executed ${currentNode.type} node: ${currentNode.data.label || currentNode.id}`,
                timestamp: new Date().toISOString(),
            });

            // Find connected nodes
            const connectedEdges = edges.filter((e) => e.source === currentNode.id);
            for (const edge of connectedEdges) {
                const targetNode = nodes.find((n) => n.id === edge.target);
                if (targetNode) {
                    queue.push(targetNode);
                }
            }
        }

        return steps;
    }
};
