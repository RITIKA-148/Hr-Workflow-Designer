# HR Workflow Designer

A React-based visual workflow designer for HR processes, built with React Flow and Zustand.

## Features

- **Visual Workflow Builder**: Drag and drop nodes to create workflows.
- **Custom Nodes**:
  - **Start Node**: Define entry points and metadata.
  - **Task Node**: Assign tasks with due dates.
  - **Approval Node**: Set up approval steps with roles.
  - **Automated Step**: Configure automated actions (Email, Slack, etc.).
  - **End Node**: Define workflow termination.
- **Configuration Panel**: Edit node properties in real-time.
- **Simulation**: Validate and simulate workflow execution with a mock API.
- **Validation**: Ensures workflow integrity (Start/End nodes, connectivity).

## Tech Stack

- **React**: UI Library
- **TypeScript**: Type safety
- **React Flow**: Canvas and node management
- **Zustand**: State management
- **Tailwind CSS**: Styling
- **Vite**: Build tool

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Project Structure

- `src/components/canvas`: React Flow canvas and Sidebar.
- `src/components/nodes`: Custom node components.
- `src/components/forms`: Node configuration forms.
- `src/components/simulate`: Simulation UI.
- `src/hooks`: Zustand store (`useWorkflowStore`).
- `src/types`: TypeScript definitions.
- `src/api`: Mock API for simulation.
