import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { Sidebar } from './components/canvas/Sidebar';
import { NodeConfigPanel } from './components/forms/NodeConfigPanel';
import { SimulationPanel } from './components/simulate/SimulationPanel';

function App() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800 flex items-center">
            <span className="bg-blue-600 text-white p-1 rounded mr-2 text-sm">HR</span>
            Workflow Designer
          </h1>
          <div className="text-sm text-gray-500">
            Drag nodes to build your process
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-grow overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Canvas Area */}
        <main className="flex-grow relative">
          <WorkflowCanvas />

          {/* Simulation Panel (Fixed at bottom) */}
          <SimulationPanel />
        </main>

        {/* Configuration Panel */}
        <NodeConfigPanel />
      </div>
    </div>
  );
}

export default App;
