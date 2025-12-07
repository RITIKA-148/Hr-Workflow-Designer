import type {
    Connection,
    Edge,
    EdgeChange,
    NodeChange,
    OnNodesChange,
    OnEdgesChange,
    OnConnect,
} from 'reactflow';
import { create } from 'zustand';
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
} from 'reactflow';
import type { WorkflowNode } from '../types/workflow';

interface WorkflowState {
    nodes: WorkflowNode[];
    edges: Edge[];
    selectedNode: WorkflowNode | null;

    onNodesChange: OnNodesChange;
    onEdgesChange: OnEdgesChange;
    onConnect: OnConnect;

    addNode: (node: WorkflowNode) => void;
    updateNodeData: (nodeId: string, data: any) => void;
    setSelectedNode: (node: WorkflowNode | null) => void;
    deleteNode: (nodeId: string) => void;

    // For simulation/validation later
    setNodes: (nodes: WorkflowNode[]) => void;
    setEdges: (edges: Edge[]) => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
    nodes: [],
    edges: [],
    selectedNode: null,

    onNodesChange: (changes: NodeChange[]) => {
        set({
            nodes: applyNodeChanges(changes, get().nodes) as WorkflowNode[],
        });
    },

    onEdgesChange: (changes: EdgeChange[]) => {
        set({
            edges: applyEdgeChanges(changes, get().edges),
        });
    },

    onConnect: (connection: Connection) => {
        set({
            edges: addEdge(connection, get().edges),
        });
    },

    addNode: (node: WorkflowNode) => {
        set({
            nodes: [...get().nodes, node],
        });
    },

    updateNodeData: (nodeId: string, data: any) => {
        set({
            nodes: get().nodes.map((node) => {
                if (node.id === nodeId) {
                    return { ...node, data: { ...node.data, ...data } };
                }
                return node;
            }),
            // Also update selectedNode if it's the one being modified
            selectedNode: get().selectedNode?.id === nodeId && get().selectedNode
                ? { ...get().selectedNode!, data: { ...get().selectedNode!.data, ...data } } as WorkflowNode
                : get().selectedNode,
        });
    },

    setSelectedNode: (node: WorkflowNode | null) => {
        set({ selectedNode: node });
    },

    deleteNode: (nodeId: string) => {
        set({
            nodes: get().nodes.filter((n) => n.id !== nodeId),
            edges: get().edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
            selectedNode: get().selectedNode?.id === nodeId ? null : get().selectedNode,
        });
    },

    setNodes: (nodes) => set({ nodes }),
    setEdges: (edges) => set({ edges }),
}));
