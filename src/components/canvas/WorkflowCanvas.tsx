import { useCallback, useRef } from 'react';
import type { DragEvent } from 'react';
import ReactFlow, {
    Background,
    Controls,
    ReactFlowProvider,
    type Node,
    type NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useWorkflowStore } from '../../hooks/useWorkflowStore';
import { StartNode } from '../nodes/StartNode';
import { TaskNode } from '../nodes/TaskNode';
import { ApprovalNode } from '../nodes/ApprovalNode';
import { AutomatedNode } from '../nodes/AutomatedNode';
import { EndNode } from '../nodes/EndNode';
import type { NodeType } from '../../types/workflow';

const nodeTypes: NodeTypes = {
    start: StartNode,
    task: TaskNode,
    approval: ApprovalNode,
    automated: AutomatedNode,
    end: EndNode,
};

const WorkflowCanvasContent = () => {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        addNode,
        setSelectedNode,
    } = useWorkflowStore();

    const onDragOver = useCallback((event: DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: DragEvent) => {
            event.preventDefault();

            const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
            const type = event.dataTransfer.getData('application/reactflow') as NodeType;

            if (typeof type === 'undefined' || !type || !reactFlowBounds) {
                return;
            }

            // Calculate position relative to the canvas
            // Note: We need to project this to the flow coordinate system if we had zoom/pan
            // For simplicity in this prototype, we'll just use client coordinates offset
            // In a real app, use useReactFlow().project()
            const position = {
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
            };

            const initialData: Record<string, any> = { label: `${type} node` };

            switch (type) {
                case 'start':
                    initialData.startTitle = 'Start Workflow';
                    initialData.metadata = {};
                    break;
                case 'task':
                    initialData.title = 'New Task';
                    initialData.assignee = 'Unassigned';
                    break;
                case 'approval':
                    initialData.title = 'Approval Required';
                    initialData.approverRole = 'Manager';
                    break;
                case 'automated':
                    initialData.title = 'Automated Action';
                    initialData.actionId = 'send_email';
                    break;
                case 'end':
                    initialData.endMessage = 'Workflow Completed';
                    break;
            }

            const newNode: Node = {
                id: `${type}-${Date.now()}`,
                type,
                position,
                data: initialData,
            };

            addNode(newNode);
        },
        [addNode]
    );

    const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
        setSelectedNode(node);
    }, [setSelectedNode]);

    const onPaneClick = useCallback(() => {
        setSelectedNode(null);
    }, [setSelectedNode]);

    return (
        <div className="flex-grow h-full" ref={reactFlowWrapper}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                nodeTypes={nodeTypes}
                onDragOver={onDragOver}
                onDrop={onDrop}
                fitView
            >
                <Background />
                <Controls />
            </ReactFlow>
        </div>
    );
};

export const WorkflowCanvas = () => {
    return (
        <ReactFlowProvider>
            <WorkflowCanvasContent />
        </ReactFlowProvider>
    );
};
