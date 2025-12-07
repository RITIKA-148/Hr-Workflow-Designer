import type { Edge } from 'reactflow';
import type { WorkflowNode, WorkflowValidationResult } from '../types/workflow';

export const validateWorkflow = (nodes: WorkflowNode[], edges: Edge[]): WorkflowValidationResult => {
    const errors: string[] = [];

    // 1. Check for Start Node
    const startNodes = nodes.filter((n) => n.type === 'start');
    if (startNodes.length === 0) {
        errors.push('Workflow must have at least one Start Node.');
    } else if (startNodes.length > 1) {
        errors.push('Workflow can only have one Start Node.');
    }

    // 2. Check for End Node
    const endNodes = nodes.filter((n) => n.type === 'end');
    if (endNodes.length === 0) {
        errors.push('Workflow must have at least one End Node.');
    }

    // 3. Check for disconnected nodes
    nodes.forEach((node) => {
        const isConnected = edges.some((e) => e.source === node.id || e.target === node.id);
        if (!isConnected && nodes.length > 1) {
            errors.push(`Node "${node.data.label || node.id}" is disconnected.`);
        }
    });

    return {
        isValid: errors.length === 0,
        errors,
    };
};
