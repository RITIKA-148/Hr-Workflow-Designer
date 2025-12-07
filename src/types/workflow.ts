import type { Node } from 'reactflow';

export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface BaseNodeData {
    label?: string;
    [key: string]: any;
}

export interface StartNodeData extends BaseNodeData {
    startTitle: string;
    metadata: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
    title: string;
    description?: string;
    assignee?: string;
    dueDate?: string;
    customFields?: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
    title: string;
    approverRole?: string;
    autoApproveThreshold?: number;
}

export interface AutomatedNodeData extends BaseNodeData {
    title: string;
    actionId?: string;
    actionParams?: Record<string, any>;
}

export interface EndNodeData extends BaseNodeData {
    endMessage?: string;
    showSummary?: boolean;
}

export type WorkflowNode = Node<
    StartNodeData | TaskNodeData | ApprovalNodeData | AutomatedNodeData | EndNodeData
>;

export interface AutomationAction {
    id: string;
    label: string;
    params: string[];
}

export interface SimulationStep {
    stepId: number;
    nodeId: string;
    nodeType: string;
    status: 'success' | 'failed' | 'pending';
    message: string;
    timestamp: string;
}

export interface WorkflowValidationResult {
    isValid: boolean;
    errors: string[];
}
