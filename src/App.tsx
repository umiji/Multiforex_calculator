import { Layout } from './components/Layout';
import { ScenarioTabs } from './features/scenarios/components/ScenarioTabs';
import { ScenarioEditor } from './features/scenarios/components/ScenarioEditor';
import { RouteCard } from './features/routes/components/RouteCard';
import { useScenarioStore } from './stores/useScenarioStore';
import { Plus } from 'lucide-react';

function App() {
  const { scenarios, activeScenarioId, addRoute } = useScenarioStore();
  const activeScenario = scenarios.find(s => s.id === activeScenarioId) || scenarios[0];

  return (
    <Layout>
      <div className="mb-6">
        <ScenarioTabs />
      </div>

      {activeScenario ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <ScenarioEditor />

          <div className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800">Exchange Routes</h3>
              <button
                onClick={() => addRoute(activeScenario.id)}
                className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-sm hover:bg-indigo-700 transition-colors font-medium"
              >
                <Plus size={18} className="mr-2" />
                New Route
              </button>
            </div>

            <div className="space-y-6">
              {activeScenario.routes.map(route => (
                <RouteCard
                  key={route.id}
                  route={route}
                  scenarioId={activeScenario.id}
                  initialAmount={activeScenario.initialAmount}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-slate-400">No active scenario. Create one to get started.</p>
        </div>
      )}
    </Layout>
  )
}

export default App
